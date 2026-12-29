const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { DatabaseSync } = require('node:sqlite')

const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const dataDir = process.env.DATA_DIR || path.join(rootDir, 'data')
const apiToken = process.env.SONGS_API_TOKEN || ''

fs.mkdirSync(dataDir, { recursive: true })
const db = new DatabaseSync(path.join(dataDir, 'preludio.sqlite'))

db.exec(`
  CREATE TABLE IF NOT EXISTS rounds(
    id TEXT PRIMARY KEY,
    stamp INTEGER,
    body TEXT
  );
  CREATE INDEX IF NOT EXISTS recent ON rounds(stamp DESC);
  CREATE TABLE IF NOT EXISTS custom_songs(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    level INTEGER NOT NULL,
    body TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  );
`)

// Reserve IDs 0..99 for built-in scales and repertoire; custom songs start at 100.
const seqRow = db.prepare("SELECT seq FROM sqlite_sequence WHERE name='custom_songs'").get()
if (!seqRow) {
  db.exec("INSERT INTO sqlite_sequence(name, seq) VALUES('custom_songs', 99)")
} else if (seqRow.seq < 99) {
  db.exec("UPDATE sqlite_sequence SET seq = 99 WHERE name='custom_songs'")
}

const insertRound = db.prepare('INSERT OR IGNORE INTO rounds VALUES(?,?,?)')
const selectAllSongs = db.prepare('SELECT id, slug, level, body, updated_at FROM custom_songs ORDER BY level ASC, id ASC')
const selectSongBySlug = db.prepare('SELECT id FROM custom_songs WHERE slug = ?')
const insertSong = db.prepare('INSERT INTO custom_songs(slug, level, body, updated_at) VALUES(?,?,?,?)')
const updateSong = db.prepare('UPDATE custom_songs SET level = ?, body = ?, updated_at = ? WHERE slug = ?')
const deleteSongBySlug = db.prepare('DELETE FROM custom_songs WHERE slug = ?')
const deleteSongById = db.prepare('DELETE FROM custom_songs WHERE id = ?')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mid': 'audio/midi',
  '.musicxml': 'application/vnd.recordare.musicxml+xml',
  '.svg': 'image/svg+xml'
}

const VALID_KEYS = new Set(['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'])
const VALID_PEDAL_MODES = new Set(['dry', 'syncopated', 'selective'])
const VALID_PEDAL_RULES = new Set(['dry', 'per-bar', 'per-half-bar', 'bass-arpeggio'])
const VALID_INTENSITY = new Set(['soft', 'balanced', 'energetic'])

const integer = (n, max) => Number.isInteger(n) && n >= 0 && n <= max

function validRound(r) {
  return (
    r &&
    (r.part === undefined || ['direita', 'esquerda', 'juntas'].includes(r.part)) &&
    typeof r.id === 'string' &&
    /^[a-z0-9-]{8,80}$/i.test(r.id) &&
    integer(r.date, Date.now() + 86400000) &&
    (r.index === -1 || integer(r.index, 10000)) &&
    integer(r.errors, 100000) &&
    integer(r.tempo, 250) &&
    typeof r.timed === 'boolean' &&
    (r.deviation === null || (Number.isFinite(r.deviation) && r.deviation >= 0)) &&
    (r.practice === undefined || r.practice === true) &&
    (r.goal === undefined || integer(r.goal, 250)) &&
    (r.pedalStats === undefined ||
      (Array.isArray(r.pedalStats) &&
        r.pedalStats.length <= 512 &&
        r.pedalStats.every(s => Array.isArray(s) && s.length === 9 && s.every(n => integer(n, 100000))))) &&
    (r.bars === undefined ||
      (Array.isArray(r.bars) &&
        r.bars.length <= 512 &&
        r.bars.every(b => Array.isArray(b) && b.length === 5 && b.every(n => integer(n, 100000000))))) &&
    Array.isArray(r.events) &&
    r.events.length <= 15000 &&
    r.events.every(e => Array.isArray(e) && e.length === 3 && e.every(n => integer(n, 127)))
  )
}

function clampPitch61(n) {
  let p = Math.round(n)
  while (p < 36) p += 12
  while (p > 96) p -= 12
  return p
}

// Normalize [rh, lh] so every attack fits 61-key MIDI 36..96, <= 4 simultaneous notes/hand, span <= 12.
function normalizeTracks(rawTracks, opts = {}) {
  if (!Array.isArray(rawTracks) || rawTracks.length !== 2) throw new Error('tracks must be [rh, lh]')
  const maxBeats = opts.maxBars && opts.meter ? opts.maxBars * opts.meter : Infinity
  const transpose = Number.isInteger(opts.transpose) ? opts.transpose : 0

  const cleaned = rawTracks.map((track, handIdx) => {
    if (!Array.isArray(track)) throw new Error('Each track must be an array of [t, note, len]')
    const byTime = new Map()
    for (const ev of track) {
      if (!Array.isArray(ev) || ev.length < 3) continue
      const t = Math.round(Number(ev[0]) * 8) / 8
      if (!Number.isFinite(t) || t < 0 || t >= maxBeats) continue
      const n = clampPitch61(Number(ev[1]) + transpose)
      const len = Math.max(0.25, Math.min(8, Math.round(Number(ev[2]) * 8) / 8 || 0.5))
      if (!byTime.has(t)) byTime.set(t, new Map())
      const chord = byTime.get(t)
      if (!chord.has(n) || chord.get(n) < len) chord.set(n, len)
    }
    const out = []
    for (const t of [...byTime.keys()].sort((a, b) => a - b)) {
      const entries = [...byTime.get(t).entries()].sort((a, b) => a[0] - b[0])
      // Keep top notes for RH and bottom notes for LH if a chord exceeds 1 octave or 4 notes.
      let picked = handIdx === 0 ? entries.slice().reverse() : entries.slice()
      const kept = []
      for (const item of picked) {
        if (kept.length >= 4) break
        const pitches = kept.map(x => x[0]).concat(item[0])
        if (Math.max(...pitches) - Math.min(...pitches) <= 12) kept.push(item)
      }
      kept.sort((a, b) => a[0] - b[0])
      for (const [n, len] of kept) out.push([t, n, len])
    }
    return out
  })

  if (!cleaned[0].length && !cleaned[1].length) throw new Error('No playable notes found in tracks')
  // Shift start time so piece starts cleanly at measure 1 if there are leading empty bars.
  const firstT = Math.min(
    cleaned[0][0]?.[0] ?? Infinity,
    cleaned[1][0]?.[0] ?? Infinity
  )
  const barSize = opts.meter || 4
  const trimBars = Math.floor(firstT / barSize) * barSize
  if (trimBars > 0 && Number.isFinite(trimBars)) {
    for (const tr of cleaned) {
      for (const ev of tr) ev[0] = Math.round((ev[0] - trimBars) * 8) / 8
    }
  }
  return cleaned
}

function parseMidiToTracks(buf, opts = {}) {
  if (buf.length < 14 || buf.slice(0, 4).toString('ascii') !== 'MThd') {
    throw new Error('Invalid MIDI header')
  }
  const ppq = buf.readUInt16BE(12)
  let p = 14
  const tracks = []
  while (p < buf.length - 8) {
    const end = Math.min(buf.length, p + 8 + buf.readUInt32BE(p + 4))
    p += 8
    let t = 0, status = 0, events = [], open = {}, program = -1, name = ''
    const variable = () => {
      let v = 0, a
      do { if (p >= end) return v; a = buf[p++]; v = v * 128 + (a & 127) } while (a & 128)
      return v
    }
    while (p < end) {
      t += variable()
      if (p >= end) break
      if (buf[p] >= 128) status = buf[p++]
      if (status === 255) {
        const type = buf[p++]
        const len = variable()
        if (type === 0x03) name = buf.slice(p, p + len).toString('utf8').replace(/[^\x20-\x7E]/g, '').trim()
        p += len
        continue
      }
      if (status >= 240) { p += variable(); continue }
      const hi = status >> 4
      if (hi === 12) { program = buf[p++]; continue }
      if (hi === 13) { p++; continue }
      const n = buf[p++], v = buf[p++]
      if ((status & 15) === 9) continue
      if (hi === 9 && v) {
        const ev = [t / ppq, n, 0.5]
        events.push(ev)
        open[n] = ev
      } else if ([8, 9].includes(hi) && open[n]) {
        open[n][2] = Math.max(0.25, t / ppq - open[n][0])
        delete open[n]
      }
    }
    if (events.length) {
      const avg = events.reduce((s, e) => s + e[1], 0) / events.length
      tracks.push({ events, avg, program, name })
    }
  }
  if (!tracks.length) throw new Error('MIDI contains no melodic tracks')

  let rh, lh
  if (Array.isArray(opts.trackIndices) && opts.trackIndices.length === 2) {
    rh = tracks[opts.trackIndices[0]]?.events || []
    lh = tracks[opts.trackIndices[1]]?.events || []
  } else if (Number.isInteger(opts.trackIndex)) {
    const split = Number.isInteger(opts.splitPitch) ? opts.splitPitch : 60
    const src = tracks[opts.trackIndex]?.events || []
    rh = src.filter(e => e[1] >= split)
    lh = src.filter(e => e[1] < split)
  } else if (tracks.length === 2) {
    const ordered = opts.reverseTracks ? [tracks[1], tracks[0]] : tracks[0].avg >= tracks[1].avg ? [tracks[0], tracks[1]] : [tracks[1], tracks[0]]
    rh = ordered[0].events
    lh = ordered[1].events
  } else {
    const pianoTracks = tracks.filter(tr => tr.program <= 7 || /piano/i.test(tr.name))
    const pool = pianoTracks.length ? pianoTracks : tracks
    if (pool.length >= 2) {
      const sorted = pool.slice().sort((a, b) => b.events.length - a.events.length).slice(0, 2)
      sorted.sort((a, b) => b.avg - a.avg)
      rh = sorted[0].events
      lh = sorted[1].events
    } else {
      const split = Number.isInteger(opts.splitPitch) ? opts.splitPitch : 60
      rh = pool[0].events.filter(e => e[1] >= split)
      lh = pool[0].events.filter(e => e[1] < split)
    }
  }
  return normalizeTracks([rh, lh], opts)
}

function str(v, max = 400) {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function localizedField(v, fallback = '', max = 200) {
  if (typeof v === 'string') return { pt: str(v, max) || fallback, en: str(v, max) || fallback }
  const pt = str(v?.pt, max) || str(v?.en, max) || fallback
  const en = str(v?.en, max) || pt
  return { pt, en }
}

function validateAndNormalizeSong(payload) {
  if (!payload || typeof payload !== 'object') throw new Error('Invalid JSON payload')
  const slug = str(payload.slug, 80).toLowerCase()
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('slug must be kebab-case (e.g. "coldplay-fix-you")')
  }
  const level = Number(payload.level)
  if (!Number.isInteger(level) || level < 1 || level > 5) {
    throw new Error('level must be an integer between 1 and 5')
  }
  const name = localizedField(payload.name, '', 120)
  if (!name.pt) throw new Error('name.pt or name.en is required')
  const genre = localizedField(payload.genre, 'Personal', 80)
  const subtitle = localizedField(payload.subtitle, 'Personal arrangement', 120)
  const teacher = localizedField(payload.teacher, 'Personal library', 120)

  const tempo = Number(payload.tempo || 90)
  if (!Number.isFinite(tempo) || tempo < 20 || tempo > 260) {
    throw new Error('tempo must be between 20 and 260 BPM')
  }
  const meter = Number(payload.meter || 4)
  if (!Number.isInteger(meter) || meter < 2 || meter > 6) {
    throw new Error('meter must be an integer between 2 and 6')
  }
  const keySignature = VALID_KEYS.has(payload.keySignature) ? payload.keySignature : 'C'
  const preferFlats = Boolean(payload.preferFlats)

  const pedalMode = VALID_PEDAL_MODES.has(payload.pedal?.mode) ? payload.pedal.mode : 'dry'
  const pedalRule = VALID_PEDAL_RULES.has(payload.pedal?.rule)
    ? payload.pedal.rule
    : pedalMode === 'dry' ? 'dry' : 'per-bar'
  const pedal = {
    mode: pedalMode,
    rule: pedalRule,
    pt: str(payload.pedal?.pt, 600) || (pedalMode === 'dry' ? 'Toca sem pedal para manter a clareza.' : 'Troca o pedal em cada mudança harmónica.'),
    en: str(payload.pedal?.en, 600) || (pedalMode === 'dry' ? 'Play dry (no pedal) for clarity.' : 'Change the pedal cleanly on each harmony change.')
  }

  const prof = payload.profile || {}
  const intensity = VALID_INTENSITY.has(prof.intensity) ? prof.intensity : 'balanced'
  const dyn = str(prof.dyn, 20) || 'mp–mf'
  const youtubeUrl = str(prof.youtubeUrl, 300)
  if (youtubeUrl && !/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(youtubeUrl)) {
    throw new Error('profile.youtubeUrl must be an https:// YouTube URL')
  }
  const sourceUrl = str(payload.sourceUrl, 300) || youtubeUrl
  if (sourceUrl && !/^https:\/\//.test(sourceUrl)) {
    throw new Error('sourceUrl must start with https://')
  }

  const normLangProfile = (src, fallback) => ({
    touch: str(src?.touch, 120) || fallback.touch,
    art: str(src?.art, 160) || fallback.art,
    bal: str(src?.bal, 280) || fallback.bal,
    tip: str(src?.tip, 600) || fallback.tip,
    steps: Array.isArray(src?.steps) && src.steps.length
      ? src.steps.slice(0, 5).map(s => str(s, 260)).filter(Boolean)
      : fallback.steps
  })

  const ptProf = normLangProfile(prof.pt, {
    touch: 'Expressivo e equilibrado',
    art: 'Legato controlado',
    bal: 'Destaca a melodia na direita e mantém a esquerda suave.',
    tip: 'Pratica mãos separadas devagar antes de juntar.',
    steps: ['Treina a mão direita primeiro.', 'Fixa o acompanhamento da esquerda em loop.', 'Junta as duas mãos a 75% do andamento.']
  })
  const enProf = normLangProfile(prof.en, {
    touch: ptProf.touch,
    art: ptProf.art,
    bal: ptProf.bal,
    tip: ptProf.tip,
    steps: ptProf.steps
  })

  const parseOpts = {
    meter,
    maxBars: Number.isInteger(payload.maxBars) ? payload.maxBars : undefined,
    transpose: Number.isInteger(payload.transpose) ? payload.transpose : 0,
    splitPitch: Number.isInteger(payload.splitPitch) ? payload.splitPitch : 60,
    reverseTracks: Boolean(payload.reverseTracks),
    trackIndex: Number.isInteger(payload.trackIndex) ? payload.trackIndex : undefined,
    trackIndices: Array.isArray(payload.trackIndices) ? payload.trackIndices : undefined
  }

  let tracks
  if (typeof payload.midiBase64 === 'string' && payload.midiBase64.length) {
    const buf = Buffer.from(payload.midiBase64, 'base64')
    tracks = parseMidiToTracks(buf, parseOpts)
  } else if (Array.isArray(payload.tracks)) {
    tracks = normalizeTracks(payload.tracks, parseOpts)
  } else {
    throw new Error('Either tracks ([rh, lh]) or midiBase64 is required')
  }

  return {
    slug,
    level,
    name,
    genre,
    subtitle,
    teacher,
    sourceUrl,
    tempo: Math.round(tempo),
    meter,
    keySignature,
    preferFlats,
    pedal,
    profile: {
      dyn,
      intensity,
      youtubeUrl,
      youtubeBy: str(prof.youtubeBy, 120) || 'YouTube',
      pt: ptProf,
      en: enProf
    },
    tracks
  }
}

function authorized(req) {
  if (!apiToken) return true
  return req.headers.authorization === 'Bearer ' + apiToken
}

async function readBody(req, limit) {
  let raw = ''
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > limit) {
      const err = new Error('Payload too large')
      err.status = 413
      throw err
    }
  }
  return raw
}

http.createServer(async (req, res) => {
  function send(code, body = '', type = 'text/plain; charset=utf-8') {
    res.writeHead(code, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    })
    res.end(body)
  }

  try {
    const urlObj = new URL(req.url, 'http://localhost')
    const pathname = urlObj.pathname

    // Static assets under public/
    if (!pathname.startsWith('/api/')) {
      if (!['GET', 'HEAD'].includes(req.method)) return send(405)
      const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '')
      const fullPath = path.resolve(publicDir, rel)
      if (!fullPath.startsWith(publicDir + path.sep) && fullPath !== publicDir) return send(403)
      if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) return send(404)
      const ext = path.extname(fullPath).toLowerCase()
      const type = MIME[ext]
      if (!type) return send(404)
      return send(200, req.method === 'HEAD' ? '' : fs.readFileSync(fullPath), type)
    }

    // Practice history API
    if (pathname === '/api/history') {
      if (req.method === 'GET') {
        const rows = db.prepare('SELECT body FROM rounds ORDER BY stamp DESC LIMIT 1000').all()
        return send(200, '[' + rows.map(row => row.body).join(',') + ']', 'application/json; charset=utf-8')
      }
      if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json') || req.headers['sec-fetch-site'] === 'cross-site') {
        return send(403)
      }
      const raw = await readBody(req, 256000)
      const r = JSON.parse(raw)
      if (!validRound(r)) return send(400)
      insertRound.run(r.id, r.date, JSON.stringify(r))
      return send(204)
    }

    // Custom Songs REST API
    if (pathname === '/api/songs') {
      if (req.method === 'GET') {
        const rows = selectAllSongs.all().map(row => ({
          id: row.id,
          updatedAt: row.updated_at,
          ...JSON.parse(row.body)
        }))
        return send(200, JSON.stringify(rows), 'application/json; charset=utf-8')
      }
      if (req.method === 'POST') {
        if (!authorized(req)) return send(401, JSON.stringify({ error: 'Unauthorized' }), 'application/json')
        if (!req.headers['content-type']?.startsWith('application/json') || req.headers['sec-fetch-site'] === 'cross-site') {
          return send(403)
        }
        const raw = await readBody(req, 2 * 1024 * 1024)
        const song = validateAndNormalizeSong(JSON.parse(raw))
        const existing = selectSongBySlug.get(song.slug)
        const nowTs = Date.now()
        if (existing) {
          updateSong.run(song.level, JSON.stringify(song), nowTs, song.slug)
          return send(200, JSON.stringify({
            id: existing.id,
            slug: song.slug,
            level: song.level,
            updated: true,
            rhNotes: song.tracks[0].length,
            lhNotes: song.tracks[1].length
          }), 'application/json; charset=utf-8')
        }
        const info = insertSong.run(song.slug, song.level, JSON.stringify(song), nowTs)
        return send(201, JSON.stringify({
          id: Number(info.lastInsertRowid),
          slug: song.slug,
          level: song.level,
          updated: false,
          rhNotes: song.tracks[0].length,
          lhNotes: song.tracks[1].length
        }), 'application/json; charset=utf-8')
      }
      return send(405)
    }

    if (pathname.startsWith('/api/songs/') && req.method === 'DELETE') {
      if (!authorized(req)) return send(401, JSON.stringify({ error: 'Unauthorized' }), 'application/json')
      const key = decodeURIComponent(pathname.slice('/api/songs/'.length))
      const resDel = /^\d+$/.test(key) ? deleteSongById.run(Number(key)) : deleteSongBySlug.run(key)
      if (!resDel.changes) return send(404, JSON.stringify({ error: 'Song not found' }), 'application/json')
      return send(200, JSON.stringify({ deleted: true, key }), 'application/json; charset=utf-8')
    }

    return send(404)
  } catch (e) {
    if (e.status === 413) return send(413, JSON.stringify({ error: e.message }), 'application/json')
    if (e instanceof SyntaxError || e.message) {
      if (!(e instanceof SyntaxError) && !/must|required|Invalid|MIDI|playable/.test(e.message)) console.error(e)
      const isClient = e instanceof SyntaxError || /must|required|Invalid|MIDI|playable/.test(e.message)
      return send(isClient ? 400 : 500, JSON.stringify({ error: e.message }), 'application/json')
    }
    console.error(e)
    send(500)
  }
}).listen(Number(process.env.PORT || 8080), process.env.HOST || '127.0.0.1')
