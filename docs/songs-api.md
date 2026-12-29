# Preludio Custom Songs REST API

Preludio includes a built-in REST API (`/api/songs`) backed by SQLite (`/data/preludio.sqlite`) so you can add personal, copyrighted, or custom piano arrangements to your own self-hosted server without committing them to the public open-source repository.

Custom songs are assigned stable numeric IDs starting at **`100`** (`100, 101, ...`), never colliding with built-in scales (`0–4`) or public-domain repertoire (`5–99`). They appear seamlessly inside their assigned **Level (`1–5`)** in the Study Plan, participate in adaptive 30-minute sessions, support full VexFlow notation, sustain pedal `CC64` scoring, dynamics/touch badges, bilingual (`pt-PT` / `en-US`) tips, and YouTube performance examples.

---

## Endpoints

### `GET /api/songs`
Returns all custom songs stored in SQLite, ordered by `level ASC, id ASC`.

### `POST /api/songs`
Creates a new custom song or updates an existing song in place (**idempotent upsert by `slug`**).

- **Optional Authentication:** If you set `SONGS_API_TOKEN` in your Docker Compose environment, include `Authorization: Bearer <token>` on `POST` and `DELETE` requests.
- **Content-Type:** `application/json` (up to `2 MB` payload).
- **Audio / Note Input:** Provide **either**:
  - `midiBase64`: Base64-encoded `.mid` file (server automatically extracts tracks, splits single-track piano files around `splitPitch` (default `60`), transposes/octaves notes into 61-key MIDI `36–96`, and trims extreme spans to `<= 12` semitones and `<= 4` simultaneous notes per hand), **or**
  - `tracks`: Pre-parsed `[rh, lh]` array of `[beat, midiNote, durationBeats]` tuples.

#### Example Request Payload
```json
{
  "slug": "my-ballad",
  "level": 3,
  "name": { "pt": "Minha Balada", "en": "My Ballad" },
  "genre": { "pt": "Pop · Balada", "en": "Pop · Ballad" },
  "subtitle": { "pt": "Arranjo pessoal · piano solo", "en": "Personal arrangement · solo piano" },
  "teacher": { "pt": "Biblioteca pessoal", "en": "Personal library" },
  "sourceUrl": "https://www.youtube.com/watch?v=...",
  "tempo": 72,
  "meter": 4,
  "keySignature": "C",
  "preferFlats": false,
  "pedal": {
    "mode": "syncopated",
    "rule": "per-bar",
    "pt": "Pedal sincopado a cada compasso para ligar as harmonias sem borrar.",
    "en": "Syncopated legato pedal per measure to connect harmonies cleanly."
  },
  "profile": {
    "dyn": "p–mf",
    "intensity": "soft",
    "youtubeUrl": "https://www.youtube.com/watch?v=...",
    "youtubeBy": "Pianist Name",
    "pt": {
      "touch": "Suave e expressivo",
      "art": "Legato fluente com pedal sincopado",
      "bal": "Destaca a melodia na direita e mantém a esquerda suave.",
      "tip": "Pratica a mão esquerda em loop para consolidar a progressão harmónica.",
      "steps": [
        "Treina a mão direita cantando a frase.",
        "Fixa o acompanhamento da esquerda sem tensão.",
        "Junta ambas as mãos a 75% do andamento com pedal limpo."
      ]
    },
    "en": {
      "touch": "Soft & expressive",
      "art": "Flowing legato with syncopated pedal",
      "bal": "Bring out the right-hand melody over a gentle left hand.",
      "tip": "Loop the left hand first to lock in the harmonic progression.",
      "steps": [
        "Practice the right-hand melody while singing the phrasing.",
        "Keep the left-hand accompaniment relaxed and steady.",
        "Combine both hands at 75% tempo with clean pedal changes."
      ]
    }
  },
  "midiBase64": "<base64-encoded-midi>",
  "splitPitch": 60,
  "maxBars": 64
}
```

#### Field Reference
| Field | Values | Description |
| :--- | :--- | :--- |
| `slug` | kebab-case string | Unique identifier used for idempotent updates and deletion |
| `level` | `1` – `5` | Target difficulty level in the Study Plan |
| `meter` | `2` – `6` | Quarter-note beats per measure (`3` = 3/4, `4` = 4/4, etc.) |
| `keySignature` | `C`, `G`, `D`, `A`, `E`, `B`, `F#`, `F`, `Bb`, `Eb`, `Ab`, `Db`, `Gb` | Key signature rendered on the VexFlow grand staff |
| `pedal.mode` | `dry` \| `syncopated` \| `selective` | Pedagogical pedal category displayed in Piece Tips |
| `pedal.rule` | `dry` \| `per-bar` \| `per-half-bar` \| `bass-arpeggio` | Live pedal cue & MIDI `CC64` scoring rule |
| `profile.intensity` | `soft` \| `balanced` \| `energetic` | Visual touch color badge (`#touchBadge`) |
| `trackIndex` / `trackIndices` | integer / `[rhIdx, lhIdx]` | Optional MIDI track selection when sending `midiBase64` |
| `splitPitch` | integer (default `60`) | Split point (Middle C) when splitting a single-track piano MIDI |
| `reverseTracks` | boolean | Swap track 0 and track 1 for 2-track MIDIs |
| `maxBars` | integer (optional) | Trim long MIDIs to the first `N` measures for focused study |

### `DELETE /api/songs/:slugOrId`
Deletes a custom song by its `slug` (e.g., `DELETE /api/songs/my-ballad`) or numeric `id` (e.g., `DELETE /api/songs/100`).

---

## Uploading Songs via Script

See [`scripts/upload-song.example.cjs`](../scripts/upload-song.example.cjs) for a complete, ready-to-adapt Node.js uploader template. Any script named `scripts/*.local.cjs` is automatically ignored by `.gitignore` so your personal copyrighted repertoire stays private on your machine and NAS.
