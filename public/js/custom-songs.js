// Loads and registers custom personal-library songs served by GET /api/songs.
function registerCustomSong(song) {
  if (!song || !Number.isInteger(song.id) || !Array.isArray(song.tracks)) return
  const id = song.id
  const ptName = song.name?.pt || song.slug
  const ptGenre = song.genre?.pt || 'Biblioteca pessoal'
  const ptSub = song.subtitle?.pt || 'Peça pessoal'
  const ptTeacher = song.teacher?.pt || 'Biblioteca pessoal'
  const ptTip = song.profile?.pt?.tip || tr('pieceTipDefault')
  const srcUrl = song.sourceUrl || song.profile?.youtubeUrl || 'https://github.com/rudahmendes/preludio'

  lessons[id] = {
    level: song.level,
    name: ptName,
    genre: ptGenre,
    key: ptSub,
    tempo: song.tempo || 90,
    notes: [60],
    durations: [1],
    fingers: '1',
    tip: ptTip,
    teacher: ptTeacher,
    source: srcUrl,
    hand: 'direita',
    isCustom: true,
    slug: song.slug
  }

  scores[id] = song.tracks
  parts.delete(id)
  meters[id] = song.meter || 4
  customSignatures[id] = song.keySignature || 'C'
  if (song.preferFlats) customFlatPieces.add(id)
  else customFlatPieces.delete(id)
  midiTempos[id] = song.tempo || 90
  customPedalRules[id] = song.pedal?.rule || (song.pedal?.mode === 'dry' ? 'dry' : 'per-bar')

  guidance[id] = [
    ptTeacher,
    srcUrl,
    ptTip,
    song.pedal?.pt || ''
  ]

  EN_LESSONS[id] = {
    name: song.name?.en || ptName,
    genre: song.genre?.en || ptGenre,
    key: song.subtitle?.en || ptSub,
    teacher: song.teacher?.en || 'Personal library',
    tip: song.profile?.en?.tip || ptTip
  }

  EN_GUIDANCE[id] = [
    song.teacher?.en || 'Personal library',
    song.profile?.en?.tip || ptTip,
    song.pedal?.en || song.pedal?.pt || ''
  ]

  if (song.profile) {
    pieceProfiles[id] = {
      dyn: song.profile.dyn || 'mp–mf',
      intensity: song.profile.intensity || 'balanced',
      pedalMode: song.pedal?.mode || 'dry',
      yt: song.profile.youtubeUrl || '',
      ytBy: song.profile.youtubeBy || 'YouTube',
      pt: {
        touch: song.profile.pt?.touch || '',
        art: song.profile.pt?.art || '',
        bal: song.profile.pt?.bal || '',
        steps: song.profile.pt?.steps || []
      },
      en: {
        touch: song.profile.en?.touch || song.profile.pt?.touch || '',
        art: song.profile.en?.art || song.profile.pt?.art || '',
        bal: song.profile.en?.bal || song.profile.pt?.bal || '',
        steps: song.profile.en?.steps || song.profile.pt?.steps || []
      }
    }
  }

  registerSongIntoCourse(id, song.level)
}

async function loadCustomSongs() {
  if (!location.protocol.startsWith('http')) return []
  try {
    const res = await fetch('/api/songs', { signal: AbortSignal.timeout(6000) })
    if (!res.ok) return []
    const list = await res.json()
    if (Array.isArray(list)) {
      for (const song of list) registerCustomSong(song)
    }
    return list
  } catch {
    return []
  }
}

const songsReady = loadCustomSongs()
