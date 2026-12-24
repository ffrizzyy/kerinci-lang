# 07. Roadmap and Checklists

## Done

- [x] Language name: KerinciLang, extension `.krc`
- [x] Siulak vocabulary table provided (47 entries)
- [x] Core language: variables, constants, arithmetic, strings, logic, `kalu`/`lain kalu`/`lain`, `selamo`, `putuh`, `lanjut`, functions, closures, `nyetak`, `tanyo`
- [x] `mulai` / `habih` as block delimiters
- [x] Keyword uniqueness check at startup
- [x] 271 language checks + 550 baseline tutorial code blocks + six generated dialect tutorial trees (3,300 blocks)
- [x] Conflicts resolved: `salah` = false, `kelihu` = error (reserved); try/catch/raise = `cubo`/`tangkap`/`ngangkat`; `kurang` = subtract, `kurang_daripado` / `lebih_daripado` = less / greater than
- [x] Comparison words (`samo`, `dak_samo`, `lebih_daripado`, `kurang_daripado`, `lebih_samo`, `kurang_samo`)
- [x] VS Code syntax highlighting: one union grammar plus one per dialect, and a picker that follows the line-1 header
- [x] Example programs in `examples/`
- [x] `krc` command (`pip install .`), single-file build `dist/krc.pyz`, multi-line REPL, `-c`, `--version`, clean exit codes
- [x] Browser Playground/Compiler, static website, non-terminal launcher, starter pack, and standalone apps (shipped for v0.7.0)

## Milestone 1: Vocabulary review by speakers (done)

- [x] Send the keyword list to Siulak speakers for review
- [x] Speakers approved every item in the checklist (see `02`)
- [x] Record the dictionary bibliography in `02` and credit it in `README.md` and `LICENSE-DOCS.md`

## Milestone 2: first public release (v0.5)

- [x] Tutorial: 13 lessons, answers, glossary in English and Indonesian; every code sample tested
- [x] `LICENSE` (MIT), `LICENSE-DOCS.md` (CC BY-SA 4.0), `CONTRIBUTING.md`, `CHANGELOG.md`
- [x] Repository layout, `.gitignore`, CI workflow, issue templates
- [x] Replace the copyright holder in `LICENSE`; add the full CC BY-SA 4.0 text; credit the dictionary (see `06`)
- [ ] Translate the error messages and REPL banner into Kerinci with speakers **(speaker-blocked)**
- [x] Create the public repository and push; attach `dist/krc.pyz` to a `v0.5` release

## Milestone 3: v0.2, data (done)

- [x] `daftar` literals, indexing and element assignment
- [x] `panjang()` and `daftar()` built-ins
- [x] `untuk` loop over lists, text and counts
- [x] Arithmetic built-ins: `tambah`, `kurang`, `kali`, `bagi`
- [x] Exact division gives whole numbers (`6 / 3` is `3`)
- [x] Words from speakers: `alem`, `jarak`, `nambahkah`, `isi`, `milih`, `pulang` (v0.2.1)
- [x] Speaker review of the v0.2.1 words (confirmed in Siulak revision 3, 2026-11-24)
- [ ] Newline-terminated statements (removes the `-2` ambiguity) **(deferred engine grammar change)**
- [x] String escapes (`\n`, `\t`, `\"`, `\\`) (done in v0.4)

## Milestone 4: v0.3, types and modules (done)

- [x] `bilangan`, `pecahan`, `kato` conversions
- [x] `mecem` (type of a value)
- [x] `peta` maps (literals, indexing, iteration, `panjang`, `isi`)
- [x] `pilih` multi-way choice
- [x] `ambik` imports (relative paths, run-once, circular check)
- [x] `balik` outside a function is a clean error
- [x] Kerinci word for "boolean" (Siulak confirmed keeping `boolean`; other approved dialects use their own type word)
- [x] Speaker review of the v0.3 words (confirmed in Siulak revision 3, 2026-11-24)

## Milestone 5: v0.4 and v0.5, files, time, errors, text (done)

- [x] `bukak`, `baco`, `tulis`, `tutup`, `hapus` (UTF-8 text files, three modes, line-by-line reading)
- [x] `nantik`
- [x] Error handling: `cubo { } tangkap pesan { }` and `ngangkat "pesan"` (words from speakers)
- [x] `pisah` and `disatu` for splitting and joining text
- [x] Runaway recursion gives a clear error instead of crashing
- [x] `berkas` confirmed as the type name for open files
- [x] A word for "boolean" (Siulak confirmed keeping `boolean`; other approved dialects use their own type word)
- [x] Decide what `kelihu` ("error") should be used for (confirmed as the reserved error word in revision 3; reserved for future error values)

## Milestone 6: Community

- [ ] Classroom pilot in a school **(community-blocked)**
- [x] Tutorial in English (13 lessons) and Indonesian (`tutorial/id/`)
- [ ] Tutorial prose in Kerinci **(speaker-blocked: guide in `tutorial/kerinci/README.md`)**
- [ ] Recruit a co-maintainer from the community **(community-blocked)**

## Milestone 7: Deepen the culture

- [ ] Prototype grammar-inspired features with speakers **(speaker-blocked)**
- [ ] Investigate Incung script support **(community/speaker research)**
- [x] Browser playground (shipped as a Pyodide-backed browser IDE and live runner, so people can try the language without installing Python)
- [ ] More text tools (uppercase/lowercase, find, replace, trim), random numbers, dates **(speaker-blocked: need words)**

## Milestone 8: v0.6.0, multi-dialect (released 2026-11-02)

- [x] Neutral ID catalogue in `core/ids.json`; the engine compares IDs, never words
- [x] Dialect loader and validation: `dialects/<code>.json`, parents, fallbacks, status gates
- [x] `# dialek:` header, `--dialek`, per-file vocabulary, fallback warnings, `--ketat`
- [x] `krc migrasi` for old programs and their literal imports
- [x] `krc terjemah` for a lossless rewrite between dialects
- [x] Worksheet pipeline (`lembar_kerja.py buat/rangka/periksa/laporan/json`) and the canonical CSVs
- [x] Siulak's v0.5 vocabulary frozen in `LegacySiulak`; `dialects/siulak.json`
      became the dialect file (`draft`, revision 2 since 2026-11-21)
- [x] Generated English and Indonesian Koto Payang tutorial trees, every block tested
- [x] One union VS Code grammar, `docs/09-adding-a-dialect.md`, and `RELEASING.md`
- [x] Tag and publish `v0.6.0`
- [x] Rawang: speaker-approved file, generated tutorial trees, and grammar (approved, revision 2)
- [x] Semurup, Sungai Liuk, Sungai Penuh: speaker-approved files (approved,
      revision 1), generated tutorial trees, grammars, and site data

## Milestone 9: v0.6.1, Koto Payang approved (released 2026-11-19)

- [x] Every open Koto Payang row reviewed; all 137 IDs owned, no base fallback
- [x] `dialects/koto-payang.json` is `approved`, revision 2, reviewer Rizka Hanifa Khairany
- [x] Tutorial generator counts a fallback only when the base is actually used
- [x] Generated English and Indonesian tutorial trees use the dialect's own words
- [x] Tag and publish `v0.6.1`

## Milestone 10: v0.6.2, Siulak revision 2 (released 2026-11-24, now `approved` as revision 3)

- [x] Map the 2026-11-21 worksheet (287 rows, no ID column) onto all 137 IDs
- [x] `dialects/src/siulak.csv` holds the canonical answers; the release shipped
      every row as `draft`
- [x] `dialects/siulak.json` is revision 2 with 69 words and 68 messages
- [x] `LegacySiulak` stays the headerless default, missing-file shim, and tutorial baseline
- [x] Regenerate the union and per-dialect grammars and the extension catalogue
- [x] Translate `examples/*.krc` to revision 2
- [x] Siulak speaker review: the worksheet speaker confirmed all 137 rows on
      2026-11-24
- [x] Correct the three rows left `draft` in revision 2 (`type.bool`,
      `fn.range`, `reserved.error`); revision 3 marks them `reviewed` and
      `approved`
- [x] Tag and publish `v0.6.2` (revision 2 as a draft; revision 3 is `approved`
      after the release)

## Milestone 11: v0.7.0, six approved dialects and the browser compiler

- [x] Siulak revision 3 `approved`: all 137 rows reviewed; `type.bool`,
      `fn.range`, and `reserved.error` corrected; worksheet speaker confirmed on
      2026-11-24
- [x] Rawang `approved`, revision 2 (Muhammad Adjie Alfarisi)
- [x] Semurup, Sungai Liuk, and Sungai Penuh `approved`, revision 1 (Alya Dwiva
      Juhari, Agung Afrizal, Muhammad Tory Prasetya); composed gaps flagged
      `not attested` in their CSVs
- [x] Generated tutorial trees, grammars, and site/playground data for all six
      approved dialects
- [x] Full English and Indonesian glossaries for every approved dialect:
      special words, comparisons, built-ins, reserved word, file modes, type
      names, dialect examples, and the 68-message table with English/Indonesian
      meanings
- [x] `krc terjemah` classifies literal roles safely: direct `bukak` modes and
      direct `mecem` equality/`switch` strings translate; unambiguous data
      literals are preserved; dynamic modes, first-class `bukak`, imports, and
      mixed ambiguous type literals are refused
- [x] Browser Playground/Compiler at `/playground/`: multi-file editor,
      CodeMirror 6, dialect picker, diagnostics, formatter, recorded debugger,
      ZIP/JSON projects, share links, autosave, offline PWA; site quick runner
- [x] Launcher window, starter pack, standalone Windows/macOS/Linux apps, and
      Incung brand assets
- [ ] Tag and publish `v0.7.0` **(release task in progress)**

## Known limitations

- **Command-line text is Indonesian-only.** `krc --help`, `krc migrasi`,
  `krc terjemah`, and the top-level `Kesalahan:` prefix are fixed text in the
  engine and do not follow the selected dialect. The fix is a speaker-reviewed
  `msg.cli.*` catalogue; that grows the 137-ID contract and regenerates the
  worksheets, so it is deferred rather than guessed at. **(speaker-blocked)**
- **Most error messages are still Indonesian.** Siulak revision 3 keeps the
  four Kerinci templates whose placeholders match the catalogue; the rest wait
  for speaker-reviewed sentences that preserve every placeholder.
  **(speaker-blocked)**
- **Tutorial prose is English and Indonesian only.** Kerinci prose needs
  speakers (`tutorial/kerinci/README.md`). **(speaker-blocked)**
- **Some approved rows were composed from speaker vocabulary.** Semurup,
  Sungai Liuk, and Sungai Penuh gaps were composed only from each speaker's own
  words and marked `not attested` in the CSV notes. **(speaker confirmation
  pending)**
- **`krc terjemah` still refuses ambiguous dynamic literals.** Direct `bukak`
  modes and direct `mecem` equality/`switch` strings are translated, and plain
  data that looks like a mode or type word is preserved when the program's
  roles are unambiguous. A dynamic `bukak` mode, a first-class `bukak`, an
  import, or an unclassified type-looking string beside a `mecem` call still
  makes the translator refuse the file rather than guess.
- **The Playground runs Python via Pyodide (WebAssembly), not a JavaScript
  transpiler.** The first run downloads the pinned runtime; later runs use the
  service-worker cache.

## Weekly rhythm

| Day | Focus |
|---|---|
| Mon | Vocabulary or speaker feedback |
| Wed | Code (one feature) |
| Fri | Docs or tutorial |
| Weekend | Test with a friend or student |
