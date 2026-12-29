#!/usr/bin/env node
// Example script to upload a local MIDI file to your Preludio server (/api/songs).
// Copy this file to `scripts/upload-personal-songs.local.cjs` (automatically gitignored)
// and customize with your personal licensed MIDI files.
//
// Usage:
//   node scripts/upload-song.example.cjs http://localhost:8080 ./path/to/song.mid

const fs = require('node:fs')

const baseUrl = (process.argv[2] || 'http://localhost:8080').replace(/\/$/, '')
const midiPath = process.argv[3]
const token = process.env.SONGS_API_TOKEN || ''

if (!midiPath) {
  console.error('Usage: node scripts/upload-song.example.cjs <serverUrl> <path-to-midi>')
  process.exit(1)
}

const payload = {
  slug: 'example-custom-ballad',
  level: 3,
  name: { pt: 'Exemplo · Balada Pessoal', en: 'Example · Personal Ballad' },
  genre: { pt: 'Pop · Piano moderno', en: 'Pop · Modern Piano' },
  subtitle: { pt: 'Arranjo pessoal · piano solo', en: 'Personal arrangement · solo piano' },
  teacher: { pt: 'Biblioteca pessoal', en: 'Personal library' },
  tempo: 76,
  meter: 4,
  keySignature: 'C',
  preferFlats: false,
  pedal: {
    mode: 'syncopated',
    rule: 'per-bar',
    pt: 'Troca o pedal no 1.º tempo de cada compasso para sustentar a harmonia com clareza.',
    en: 'Change the pedal on beat 1 of each measure to sustain harmonies cleanly.'
  },
  profile: {
    dyn: 'p–mf',
    intensity: 'soft',
    youtubeUrl: '',
    youtubeBy: 'YouTube',
    pt: {
      touch: 'Suave e expressivo',
      art: 'Legato fluente com pedal sincopado',
      bal: 'Destaca a melodia na direita; mantém a esquerda macia.',
      tip: 'Pratica a progressão da esquerda antes de juntar a melodia.',
      steps: [
        'Toca a mão direita sozinha para definir a frase.',
        'Mantém a esquerda regular em loop.',
        'Junta as mãos a 75% do andamento com trocas de pedal limpas.'
      ]
    },
    en: {
      touch: 'Soft & expressive',
      art: 'Flowing legato with syncopated pedal',
      bal: 'Bring out the right-hand melody over a gentle left hand.',
      tip: 'Practice the left-hand chord pattern before combining hands.',
      steps: [
        'Play the right hand alone to shape the melody.',
        'Lock in the left-hand accompaniment using Loop mode.',
        'Combine both hands at 75% speed with clean pedal changes.'
      ]
    }
  },
  midiBase64: fs.readFileSync(midiPath).toString('base64'),
  splitPitch: 60
}

;(async () => {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = 'Bearer ' + token
  const res = await fetch(baseUrl + '/api/songs', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  })
  console.log(res.status, await res.text())
})()
