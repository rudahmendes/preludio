# Preludio

**Preludio** is an open-source, offline-first web piano practice studio featuring Web MIDI support, VexFlow grand-staff notation, falling-note visualization with full-duration note sustain, sustain pedal (`CC64`) evaluation, adaptive 30-minute practice sessions, dual Dark/Light studio themes, and built-in **Portuguese (`pt-PT`)** and **English (`en-US`)** localization.

## Highlights

- **Concert Hall Dark Studio + Ivory Conservatory Light Mode:** Designed with a high-contrast semantic token system (`design-system/preludio/MASTER.md`), WCAG AA readability, keyboard `:focus-visible` navigation, and `prefers-reduced-motion` support.
- **Built-in Internationalization (`pt-PT` & `en-US`):** Switch instantaneously between Portuguese and English from the top bar (`PT / EN`), persisted in `localStorage`.
- **Web MIDI & Acoustic Piano Audio:** Plug in a USB MIDI keyboard (such as the Yamaha NP-12, 61 keys, Middle C = MIDI 60) in Chrome or Edge, or practice with your mouse and computer keyboard (`A S D F G H J K L`). Includes 21 embedded Salamander Grand Piano samples with velocity-sensitive filtering — no external CDN required for audio or notation.
- **Grand Staff & Measure Looping:** Double-staff VexFlow notation for all 21 Classical, Romantic, Baroque, and Jazz/Blues repertoire pieces. Click a measure to loop it, `Shift + click` another measure to extend the range, or type measure numbers directly.
- **Rich Musical Interpretation & Verified YouTube Examples:** Live dynamics & touch badge (`pp–p`, `p–mp`, `mf–f`, `p–f`) plus an in-depth Piece Tips guide covering articulation, hand balance, step-by-step practice advice, pedaling strategy, and a verified YouTube performance link for every piece.
- **Full-Width Pedal Cue Bar & CC64 Scoring:** Dedicated full-width pedal bar placed directly between the sheet music and falling notes (`up`, `down`, `hold`, `change`, plus live mismatch feedback). Evaluates real MIDI `CC64` pedal presses and releases with tempo-adaptive timing windows (50–120 ms).
- **Full-Duration Note Visualization:** Long notes stay visibly draining on the waterfall canvas and illuminated on the keyboard for their full musical duration across Guided, Rhythm, and Listen modes.
- **Adaptive 30-Minute Practice Sessions:** Balances sight-reading, technique, repertoire, blues, and up to two 3-minute automatic reinforcement drill blocks targeting your hardest measures.

---

## Quick Start

### 1. Browser Only (Local Mode)
Open `public/index.html` directly in Chrome or Edge. Connect your MIDI piano and click **Connect MIDI**. Practice history is stored locally in your browser (`localStorage`).

### 2. Local Server (Node.js 24+)
```bash
node server/server.cjs
```
Open `http://localhost:8080`. Completed rounds and custom personal songs are stored in SQLite (`data/preludio.sqlite`) using Node's built-in `node:sqlite`.

### 3. Self-Hosted NAS with Docker Compose
```bash
docker compose up -d --build
```
- The first build pulls `node:24-alpine`.
- The container listens on `http://127.0.0.1:8088` (mapped to container port `8080`).
- Put your NAS reverse proxy in front of `http://127.0.0.1:8088` (or `http://preludio:8080` on a shared Docker network) with **HTTPS and a trusted certificate** so Chrome/Edge allows Web MIDI (`navigator.requestMIDIAccess()` requires a secure context).
- **Security note:** Preludio is designed for personal use with no built-in authentication. Keep it restricted to your private network or an authenticated reverse proxy; do not expose it openly on the public Internet.
- **Upgrading safely:** Always update inside the same directory and Compose project name with `docker compose up -d --build`. **Never run `docker compose down -v`**, which would delete the `history` volume holding `/data/preludio.sqlite`.
- **Backups:** Stop the container, back up the Docker `history` volume, and restart. Preserve `node` user permissions when restoring.

---

## Practice Workflow & Features

### Study Modes
- **Guided:** Waits for the correct key(s). Chords can be played one note at a time.
- **Rhythm:** Measures timing intervals between consecutive hits from the first note (190 ms chord simultaneity window). Completing a full piece with both hands, zero note errors, average timing deviation ≤ 15%, and ≥ 80% pedal score (when `CC64` is active) marks the piece complete.
- **Octave Sight-Reading:** Trains treble and bass clef landmark notes (`C3`, `F3`, `C4`, `G4`, `C5`) and reinforces weak notes automatically.
- **Relative Tempo (`25%`–`125%`):** Click the reference tempo readout to snap back to `100%`.

### Adaptive 30-Minute Session
Each session reserves 7 minutes for sight-reading and 5 minutes for each of the other three areas (technique, repertoire, blues). Up to 6 of the remaining 8 minutes are automatically allocated to two 3-minute loop drills on your highest-priority problem measures (note errors, chord timing, rhythm deviation, or pedal faults). Two consecutive clean laps increase loop tempo by +3 BPM up to the target; two or more errors step it down by 3 BPM.

*Note: Session heuristics, auto-fingerings, tempo thresholds, and pedal cues are pedagogical implementation choices rather than a clinically validated or conservatory-certified method.*

### Sustain Pedal (`CC64`) Evaluation
Press and release your sustain pedal once before starting a piece to activate scoring. Transitions are evaluated as an on/off switch at threshold `64` (half-pedaling and acoustic sympathetic resonance are not modeled):
- **Bach Prelude in C (BWV 846), Satie Gymnopédie No. 1, Autumn Cadence (ii–V–I Jazz Ballad), & Chopin Prelude Op. 28 No. 4:** Syncopated legato pedal refreshed on every harmonic change.
- **Beethoven Für Elise (WoO 59), Burgmüller Consolation, & Joplin The Entertainer:** Selective harmonic pedal on arpeggiated bass / chordal leaps, lifted cleanly on chromatic pickups and rapid motion.
- **Baroque/Classical & Groove Blues/Swing (Minuets, Sonatinas, Burgmüller Arabesque, 12-Bar Blues in C, Walking Bass Blues in F):** Recommended dry (pedal released) to develop finger clarity, crisp articulation, and punchy blues/swing groove.

For the full adult pedagogy research, Synthesia MIDI audit, and piece-by-piece curriculum matrix, see [`docs/adult-piano-pedagogy-and-repertoire.md`](docs/adult-piano-pedagogy-and-repertoire.md).

### Internationalization (`i18n`)
Translations live in `i18n.js` with full dictionaries for `pt-PT` and `en-US`, including UI controls, telemetry, dialogs, piece descriptions, sight-reading hints, pedal feedback, and note naming (`Dó/Ré/Mi` vs `C/D/E`). Adding a new locale only requires extending `I18N` and `SUPPORTED_LANGS` in `i18n.js`.

---

## Musical Sources, Credits & Foundations

- **Pedagogical references:**
  - [Faber, Adult Piano Adventures](https://pianoadventures.com/product/adult-piano-adventures-all-in-one-course-book-1/) (reference for adult practice structure; course content is not reproduced)
  - [Royal Conservatory, Preparatory A](https://files.rcmusic.com/sites/default/files/files/RCM-Piano-Syllabus-2015.pdf#page=15) (five-finger patterns)
  - [Hoffman Academy](https://www.hoffmanacademy.com/blog/c-major-scale-on-piano) (scale thumb-under / cross-over technique and landmark sight-reading)
  - [My Fun Piano Studio](https://www.myfunpianostudio.com/pianomagic/The_C_Blues_Scale.pdf) & [Pianote](https://www.pianote.com/blog/blues-scale-formula/) (C Blues scale)
  - [Consolidation and rest-break study (PubMed 19673774)](https://pubmed.ncbi.nlm.nih.gov/19673774/)
- **Repertoire editions & public-domain sources:**
  - Beyer, *Op. 101* opening theme (Peters 1895, pp. 10–11, reduced teacher accompaniment)
  - Schumann, *Melodie*, Op. 68 No. 1 (Kullak 1878, p. 3)
  - Gurlitt, *March*, Op. 101 No. 1 (Schirmer 1895, p. 3)
  - Bach-Gesellschaft, *Minuet in G*, BWV Anh. 114 ([Mutopia #75](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=75))
  - Erik Satie, *Gymnopédie No. 1* ([Mutopia #37](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=37), bass notes below C2 transposed up one octave for 61-key keyboards)
  - Burgmüller, *Consolation*, Op. 100 No. 13 ([Mutopia #224](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=224))
  - Scott Joplin, *The Entertainer* ([Mutopia #263](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=263), bass notes below C2 transposed up one octave)
  - Study arrangements for *Au clair de la lune*, *Russian Folksong*, *Aria (Anna Magdalena Notebook)*, and *Big Bad Goblin Blues*
- **Third-party assets:**
  - Music notation rendered by **VexFlow 4.2.5** (MIT License, see `VEXFLOW-LICENSE.txt`).
  - Piano audio samples from **Salamander Grand Piano** by Alexander Holm (Yamaha C5), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), sourced via [Tone.js](https://tonejs.github.io/audio/salamander/).

---

## Project Structure

```text
├── server/server.cjs            # Static server + SQLite (/api/history & /api/songs)
├── public/
│   ├── index.html               # App entry point (works via server or file://)
│   ├── css/style.css            # Concert Hall Dark Studio + Ivory Conservatory theme
│   ├── js/                      # Modular app engine, i18n, VexFlow, pedal, custom-songs
│   ├── data/                    # Bundled public-domain scores & Salamander audio samples
│   ├── vendor/vexflow.js        # VexFlow 4.2.5 (MIT)
│   └── assets/                  # Downloadable MIDI / MusicXML assets
├── scripts/                     # MIDI helpers & Custom Songs API uploader example
├── tests/test.cjs               # Playwright end-to-end test suite
├── docs/                        # Pedagogy research & Custom Songs REST API docs
└── design-system/preludio/      # UI/UX Pro Max design tokens & spec
```

## Custom Songs REST API (Personal Library)

Want to practice copyrighted sheet music or personal MIDI files you own a license for on your private NAS without committing them to GitHub? Use Preludio's built-in **`/api/songs`** REST API (`GET`, `POST` upsert by `slug`, `DELETE`) backed by SQLite. It supports raw base64 MIDI upload (auto-normalized to 61-key playable two-hand scores), target difficulty levels (`1–5`), bilingual `pt-PT` / `en-US` practice tips, dynamics/touch metadata, custom sustain-pedal rules, and YouTube links. See [`docs/songs-api.md`](docs/songs-api.md) and [`scripts/upload-song.example.cjs`](scripts/upload-song.example.cjs).

---

## Testing

End-to-end verification runs against a temporary SQLite database with Playwright:

```bash
node tests/test.cjs
```

## License

Released under the [MIT License](LICENSE).
