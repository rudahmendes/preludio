# Adult Piano Pedagogy, MIDI Audit & Repertoire Design

This document summarizes the pedagogical research, open-source licensing audit, MIDI library review, and pedaling/interpretation architecture behind Preludio's expanded **Classical + Jazz/Blues Adult Curriculum** (`21` two-hand repertoire pieces + `5` technical/blues scales).

---

## 1. Evidence-Based Adult Piano Pedagogy (Classical + Jazz/Blues)

Adult learners bring stronger analytical pattern recognition and clearer musical goals than children, alongside fully ossified hand ergonomics and tighter schedules. Research on adult motor-skill acquisition and cross-genre piano pedagogy highlights five core pillars:

1. **Distributed Practice & Consolidation:** Short, consistent daily sessions (e.g., 30-minute multi-block sessions with early breaks) outperform marathon cramming for procedural motor consolidation.
2. **Blocked → Variable Practice:** Looping difficult measures (`Loop` drills) builds initial motor accuracy, while varying tempo (`25%–125%`), dynamics (`p`/`mf`/`f`), and hand focus (`Right` / `Left` / `Both`) stabilizes retention.
3. **Chunking & Harmonic Schemas:** Adults excel when repertoire connects across styles — recognizing that Bach's broken chords (`BWV 846`), Classical Alberti basses (`Clementi Op. 36 No. 1`), and Jazz shell voicings (`Dm7 → G7 → Cmaj7`) share the same harmonic building blocks.
4. **Ergonomics & Arm Weight:** Encourage relaxed wrists and whole-arm weight transfer (rather than stiff isolated finger striking) to achieve singing *cantabile* tone (`Chopin Op. 28 No. 4`, `Satie`) without repetitive strain.
5. **Stylistic Divergence in Pedaling:**
   - **Classical Baroque & Classical Era (Dry):** Bach Minuets/Arias, Latour, Leopold Mozart, Clementi, and crisp studies like Burgmüller's *L'Arabesque* should be practiced **dry (no sustain pedal)** to develop pure finger legato, clear articulation, and transparent counterpoint.
   - **Harmonic & Romantic Syncopated Pedaling:** Works like Bach's *Prelude in C (BWV 846)*, Satie's *Gymnopédie No. 1*, Chopin's *Prelude in E Minor (Op. 28 No. 4)*, and Beethoven's *Für Elise* introduce **syncopated (legato) pedaling** — lifting right on the new bass/harmony attack and re-depressing immediately afterward so tones connect without harmonic blur.
   - **Jazz & Blues Pedaling ("Less is More"):** In 12-bar blues shuffles, walking basslines, and ragtime, heavy sustain muddies chromatic blue notes (`E♭`/`E♮`) and kills percussive groove — so blues/swing pieces are played **dry**, contrasted deliberately with warm syncopated pedaling in **jazz ballads** (*Autumn Cadence — ii–V–I*).

---

## 2. Audit of Local Synthesia MIDI Library & Free Public-Domain Sources

We audited 250+ MIDI files in `D:\Synthesia-0.8.2 - Portable & Registered\music` against three open-source criteria: **(a) Public-Domain / MIT-compatible licensing**, **(b) 61-key NP-12 playability (`MIDI 36–96`, hand span ≤ 12 semitones)**, and **(c) Adult pedagogical value**.

### Selected & Added from `G Major Music/Keyboard Classics` (Public Domain)
| Piece | Composer | Key / Meter | Playability Audit | Pedal Review | Pedagogical Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sonatina in C** | Jean Théodore Latour | C Major · 4/4 | 61 keys exact (`48–72`), max chord 1 | **Dry** | Level 2 bridge from Beyer into Classical sonatina phrasing |
| **Minuet in F** | Leopold Mozart | F Major (1♭) · 3/4 | 61 keys exact (`36–79`), max span 12 | **Dry** | Level 2 Galant triple-meter dance & first F-major classical piece |
| **Sonatina in C, Op. 36 No. 1 (I)** | Muzio Clementi | C Major · 4/4 | 61 keys exact (`36–86`), max span 8 | **Dry** | Level 4 cornerstone for Classical scale clarity & `f`/`p` contrast |
| **Für Elise, WoO 59** | L. van Beethoven | A Minor · 3/4 | Fits 61 keys (A1→A2 lift), 0 wide chords | **Selective harmonic** | Level 5 milestone for handoffs, tender touch & selective arpeggio pedal |

### Added from Mutopia Project (Public Domain / CC0)
| Piece | Composer | Key / Meter | Playability Audit | Pedal Review | Pedagogical Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Prelude in C Major, BWV 846** | J. S. Bach | C Major · 4/4 | 61 keys exact (`36–81`), max span 12 | **Syncopated / bar** | Level 3 broken-chord control & textbook harmonic pedaling |
| **L'Arabesque, Op. 100 No. 2** | F. Burgmüller | A Minor · 2/4 | 61 keys exact (`45–93`), max span 10 | **Dry** | Level 3 dramatic `p`/`f` dynamic contrast & crisp staccato vs. runs |
| **Prelude in E Minor, Op. 28 No. 4** | F. Chopin | E Minor (1♯) · 4/4 | 61 keys (final 3 cadence chords split across RH/LH) | **Syncopated / harmony** | Level 4 Romantic voicing (singing RH over `pp` chromatic LH chords) |

### Added as Original MIT-Licensed Adult Jazz & Blues Studies
Authentic beginner/intermediate jazz & blues MIDI pieces are almost always under copyright. To keep Preludio 100% open-source (MIT) while giving adults a genuine Jazz/Blues track:
| Piece | Level | Key / Meter | Pedal Review | Pedagogical Role |
| :--- | :--- | :--- | :--- | :--- |
| **12-Bar Blues in C** | Level 2 | C Blues · 4/4 | **Dry** | Foundational I7–IV7–V7 form, LH 5th–6th shuffle ostinato, RH blues riffs |
| **Autumn Cadence (ii–V–I Ballad)** | Level 3 | C Major · 4/4 | **Syncopated / bar** | Core `Dm7 → G7 → Cmaj7 → A7` shell voicings (3rds/7ths) + warm ballad pedal |
| **Walking Bass Blues in F** | Level 4 | F Blues (1♭) · 4/4 | **Dry** | True 4-to-the-bar LH walking bass + crisp syncopated RH jazz comping |

### Excluded from Synthesia Folder (and Why)
- **Root pop/rock/film MIDIs & `Must Know/`** (Beatles, Coldplay, Billie Eilish, Elton John, Bob Marley, Ludovico Einaudi, *Lord of the Rings*, etc.): **Copyrighted works** — cannot be redistributed in a public MIT open-source repository.
- **Nursery/holiday duplicates in `0.0–2` folders** (*Mary Had a Little Lamb*, *Wheels on the Bus*, *Jingle Bells*, etc.): Low adult pedagogical value; adult learners stay much more motivated with real Classical, Baroque, Romantic, Jazz, and Blues repertoire.
- **`Moonlight Sonata.mid` (G Major Music simplified 2/4 arrangement) & `Rock Solid Blues.mid`:** *Moonlight* was a simplified 2/4 arrangement rather than the authentic 4/4 triplet texture; *Rock Solid Blues* is a contemporary educational arrangement whose redistribution license is unclear — replaced cleanly by authentic Mutopia public-domain classics and original MIT Jazz/Blues studies.

---

## 3. Upgraded Piece Interpretation & Practice Guidance

Every repertoire piece (`5..25`) now ships with structured, bilingual (`pt-PT` / `en-US`) musical coaching in `advice.js`:
- **Live Dynamics & Touch Badge (`#touchBadge`):** Visible directly in the main practice toolbar (`pp–p`, `p–mp`, `mp–mf`, `mf–f`, `p–f`) color-coded by touch intensity (`soft` / `balanced` / `energetic`).
- **Interpretation Cards (`Dicas da peça` / `Piece Tips`):**
  1. **Dynamics & Touch** (soft & singing vs. bold & energetic)
  2. **Articulation & Groove**
  3. **Pedal Strategy** (Dry vs. Syncopated Legato vs. Selective Harmonic)
  4. **Hand Balance** (voicing RH melody vs. LH accompaniment)
  5. **Step-by-Step Practice Guide** (3 concrete tips per piece)
  6. **Verified YouTube Performance Example** (all 21 links verified via YouTube oEmbed).
