# Changelog

All notable changes to KerinciLang. Versions below 1.0 may still change vocabulary after review by speakers.

## 0.7.0 (2026-12-24)

Siulak is now `approved`, revision 3: the 2026-11-24 speaker confirmation covers
all 137 rows. Revision 2 had recorded `type.bool` (`boolean`), `fn.range`
(`jarak`), and `reserved.error` (`kelihu`) as `draft` by mistake; all three are
`reviewed` now.

Semurup, Sungai Liuk, and Sungai Penuh are now `approved`, revision 1. All 137
IDs are answered and reviewed from speaker-filled worksheets (Alya Dwiva Juhari,
Agung Afrizal, and Muhammad Tory Prasetya). Gaps left by the worksheets were
composed only from each speaker's own vocabulary and flagged in the CSV notes.

| Dialect | Code | Status | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|---|---|
| Semurup | `semurup` | `approved` | 32/32 | 104/104 | 1/1 |
| Sungai Liuk | `sungai-liuk` | `approved` | 32/32 | 104/104 | 1/1 |
| Sungai Penuh | `sungai-penuh` | `approved` | 32/32 | 104/104 | 1/1 |

**Changed**
- `dialects/src/siulak.csv` has 137 `reviewed` rows; the three former
  placeholders carry the confirmed v0.5 answers.
- `dialects/siulak.json` is `status: approved`, revision 3, with the same 69
  words and 68 messages.
- The README, dialect notes, and roadmap record the correction and the new
  status.
- Added `dialects/{semurup,sungai-liuk,sungai-penuh}.json` and `.md`, completed
  `dialects/src/{semurup,sungai-liuk,sungai-penuh}.csv` to 137 reviewed rows,
  generated their tutorial trees, grammars, website/playground data, and updated
  the README, launcher, engine staging lists, and tests for six dialects.
- The `teks` parameter in the errors lesson and answer is now `nilai_teks`, so
  Rawang's `teks` type word and Sungai Liuk's `masukan` input word do not
  collide with a user name.
- The launcher window shares the sibling Incung projects' look: warm
  parchment/ink/terracotta palette, serif headings, ink-bordered cards with
  gold and nila offset shadows, a **Mode gelap** toggle, styled dropdowns,
  status pills, an Incung brand mark and empty-state watermark. The Incung
  font (SIL OFL 1.1, from `font-incung`), its licence, and the window icon
  live in `assets/incung/` and ship in the starter pack and standalone apps.
- `krc terjemah` now classifies mode- and type-looking strings from the parsed
  program instead of refusing every bare literal: direct `bukak` modes and
  direct `mecem` equality/`switch` strings are translated, plain data literals
  are preserved when roles are unambiguous, and dynamic modes, first-class
  `bukak`, imports, or unclassified type literals beside `mecem` are still
  refused rather than guessed.

**Added**
- Full glossaries for all six approved dialects in
  `tutorial/{en,id}/<dialect>/glossary.md` and `glosarium.md`: special words,
  comparisons, built-ins, reserved word, file modes, type names, dialect
  examples, and all 68 error messages with English and Indonesian meanings.
  `tools/buat_glosarium.py` builds them from the catalogue and dialect data;
  `review`/`draft` trees keep a stub until approved.
- **Playground** at [ffrizzyy.github.io/kerinci-lang/playground/](https://ffrizzyy.github.io/kerinci-lang/playground/): a full browser IDE with multiple files and tabs, CodeMirror 6 highlighting/completion/hover/folding/find-replace/minimap, dialect picker, examples, recorded step debugger with breakpoints and variables/call stack, inline diagnostics and Problems panel, formatter, JSON/ZIP project import/export and `.krc` files, compressed share links, localStorage autosave, command palette, keyboard shortcuts, licenses dialog, English/Indonesian UI, light/dark themes, and a locally bundled editor. Pyodide loads automatically in a Web Worker after first paint; a manifest, icons, and scoped service worker cache the shell, engine, and pinned runtime for offline use and offer install/update prompts. The homepage header links to it as **Compiler** while the quick runner stays.
- `dialects/rawang.json` and `dialects/rawang.md`: Rawang is `approved`,
  revision 2. All 137 IDs are answered from Muhammad Adjie Alfarisi's worksheet
  and every row is reviewed.
- Generated Siulak and Rawang tutorial trees in `tutorial/en/{siulak,rawang}/`
  and `tutorial/id/{siulak,rawang}/`; the Koto Payang trees were regenerated.
- The VS Code extension ships a Rawang grammar and adds Rawang to the picker.
- `launcher.py` and the double-click wrappers `Mulai.bat`, `Mulai.command`, and
  `mulai.sh`: a Tkinter window with an editor, **Jalankan** (F5), a **Hasil**
  output pane, open/save, examples, a dialect picker, and a Tutorial button,
  with the Indonesian text menu as the fallback (`--terminal`, missing
  tkinter/display, or piped input). `tanyo()` opens an input dialog in the
  window. The launcher imports the interpreter in-process instead of starting
  a second Python, so `--versi` and every run are about 0.15 s faster.
- `tools/buat_paket_mulai.py` and the starter pack
  `dist/kerinci-mulai-<version>.zip` built by `build.py`: `krc.pyz`, the
  launcher, the wrappers, `halo.krc`, the examples, and the baseline tutorial
  in English and Indonesian.
- `KerinciLang.spec` and `.github/workflows/standalone.yml`: standalone
  `KerinciLang` apps for Windows, macOS, and Linux built with PyInstaller
  (Python bundled), attached to tagged releases together with the starter
  pack.
- `site/`: a bilingual static website at
  [ffrizzyy.github.io/kerinci-lang](https://ffrizzyy.github.io/kerinci-lang/)
  with the launcher screenshot, dialect cards, downloads, and a code viewer
  that switches between the Siulak, Koto Payang, and Rawang versions of four
  examples. A click-gated live runner loads Pyodide 0.29.5 and the real engine
  in a Web Worker, with a 5-second limit, 64 KB output cap, stdin textarea,
  dialect picker, and static fallback. `tools/buat_data_situs.py` generates
  the data from the real interpreter, `tools/siapkan_engine.py` stages the
  engine at deploy time, `tests/test_website.py` verifies every shown output,
  and `.github/workflows/pages.yml` publishes the site.
- `README.md` and `GETTING-STARTED.md` now lead with the double-click paths
  (standalone app, starter pack) before `krc.pyz` and the source checkout; the
  `pyproject.toml` description names Rawang.

## 0.6.2 (2026-11-24)

Siulak revision 2 maps the 2026-11-21 speaker worksheet (speaker: Daynafasa
Mahasti) onto the fixed 137-ID catalogue. Every row is answered, but every row
is `draft`: this is a new speaker draft, not a review. The frozen v0.5
vocabulary remains the headerless default and the tutorial baseline; an explicit
`# dialek: siulak` or `--dialek siulak` now selects revision 2.

| Dialect | Code | Status | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|---|---|
| Siulak | `siulak` | `draft` (revision 2) | 32/32 | 104/104 | 1/1 |
| Koto Payang | `koto-payang` | `approved` | 32/32 | 104/104 | 1/1 |

**Changed**
- `dialects/siulak.json` is revision 2, status `draft`, reviewer Daynafasa
  Mahasti (the worksheet speaker; the field does not claim a completed review).
  It has 69 words and 68 messages. `dialects/src/siulak.csv` is the canonical
  137-row answer file; the worksheet has no ID column, so every row was mapped
  by hand and the note column records the decision.
- `LegacySiulak`, `LEGACY_WORDS`, and `LEGACY_OPERATORS` keep the v0.5 words and
  messages. The committed tutorial still uses them; its generator now takes the
  prose vocabulary from `LegacySiulak`, not from `dialects/siulak.json`.
- Explicit Siulak selection (`# dialek: siulak`, `--dialek siulak`) is an
  intentional compatibility break: old v0.5 programs under that header must be
  migrated or run without the header.
- The eight `examples/*.krc` files and their comments now use revision 2 words.
- The union and per-dialect VS Code grammars and the extension catalogue were
  regenerated.
- Four message templates take the worksheet wording because their placeholders
  match the catalogue exactly: `msg.call.not_function`, `msg.value.index_type`,
  `msg.value.key_type`, and `msg.value.text_immutable`. The other 64 keep the
  v0.5 Indonesian wording, because the sheet answer would drop or rename a
  placeholder.

**Known gaps**
- `type.bool` remains `boolean`: worksheet row 37 was an open question.
- `reserved.error` remains `kelihu`: worksheet row 210 offers `salah`, which is
  already `kw.false`.
- No Siulak row is `reviewed`; the named reviewer records the worksheet speaker,
  not a completed review.

## 0.6.1 (2026-11-19)

Koto Payang is now `approved`. The speaker reviewed every open row, the JSON
owns all 137 IDs, and the generated tutorial uses the dialect's own words with
no English fallback. The VS Code extension also gains one grammar per dialect
and a picker that follows the line-1 header.

| Dialect | Code | Status | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|---|---|
| Siulak | `siulak` | `draft` (frozen v0.5) | 32/32 | 104/104 | 1/1 |
| Koto Payang | `koto-payang` | `approved` | 32/32 | 104/104 | 1/1 |

**New**
- The VS Code extension ships one grammar per dialect and a picker. It reads
  the line-1 `# dialek:` header with the interpreter's own rule, switches the
  language mode, and adds **KerinciLang: Pilih Dialek** plus
  `kerincilang.autoDetectDialect`. The union grammar remains the fallback for
  files without a header.

**Changed**
- `dialects/koto-payang.json` is `approved`, revision 2, reviewer Rizka Hanifa
  Khairany. It has 69 words and 68 messages; `base_ids` is empty.
- The 52 open worksheet rows were composed from Koto Payang's attested
  vocabulary and reviewed. The CSV now has 137 `reviewed` rows.
- The generated Koto Payang tutorial uses `meriksu`, `nunggu`, `daftar`, `peta`,
  `betiu_salah`, and `kesalahan`; there is no “Base words used” section.
- The tutorial generator counts a fallback only when the dialect actually takes
  the ID from the neutral base, and its glossary stub no longer promises a
  glossary “when approved”.
- The VS Code grammar and both tutorial indexes were regenerated.

**Fixed**
- Windows CI keeps LF for grammar, core, dialect, and worksheet files.
- Python 3.9 CI runs on Ubuntu 22.04 after `ubuntu-latest` moved to 26.04.

## 0.6.0 (2026-11-02)

One language, many dialects. A program written in any dialect means the same
thing and runs on the same interpreter. Dialects are data, not code: a new
dialect is a JSON file with its own speakers, worksheet, and notes. An
incomplete dialect falls back to the neutral English base and warns once per
missing ID; it never invents or borrows a word. There is no standard dialect.

| Dialect | Code | Status | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|---|---|
| Siulak | `siulak` | `draft` (frozen v0.5) | 32/32 | 104/104 | 1/1 |
| Koto Payang | `koto-payang` | `review` | 32/32 | 57/104 | 0/1 |

Siulak owns every ID but stays `draft` because this release freezes the
approved v0.5 vocabulary for compatibility instead of running a new approval
pass. Koto Payang owns 89 of the 137 IDs and is included at `status: review`;
its 48 open IDs fall back to the English base.

**New**
- `core/ids.json`: neutral IDs, tiers, namespaces, arities, and message
  placeholders. The engine compares IDs, never words.
- Dialect loader and validation: `dialects/<code>.json`, parent chains, status
  gates, the neutral base, and one deterministic error list.
- Per-file selection: a line-1 `# dialek: <code>` header, `--dialek CODE`, and
  fallbacks. Header > `--dialek` > Siulak.
- `--ketat` and `cek_dialek.py --ketat`: fail an `approved` dialect that still
  takes a Tier 1 word from the base.
- `krc migrasi`: add a header to old programs and their literal imports,
  without running them.
- `krc terjemah`: rewrite one file between dialects losslessly; refuse rather
  than guess.
- Worksheet pipeline: `tools/lembar_kerja.py buat`, `rangka`, `perbarui`,
  `periksa`, `docx`, `baca`, `laporan`, and `json`. `rangka` creates a valid
  `draft` JSON skeleton and notes stub.
- Generated English and Indonesian Koto Payang tutorial trees, with every block
  run and compared against the Siulak baseline.
- One union VS Code grammar that highlights every dialect's valid words, and
  `vscode-extension/README.md`.
- `docs/09-adding-a-dialect.md`, the executable contributor guide, and
  `RELEASING.md`, the release checklist.

**Compatibility**
- Existing v0.5 programs still run. A file without a header uses Siulak.
- `krc migrasi` adds the header, including to literal imports.
- No Siulak word, message, example, or tutorial output changed. The 550
  baseline tutorial blocks and the 271 language checks are the oracle.

**Fallbacks**
- A missing word uses the English base and prints one warning per ID on stderr.
  Stdout stays clean and the exit code does not change.
- `--ketat` exits 2 only for an `approved` dialect with a Tier 1 fallback.
- Koto Payang's generated tutorial lists the two base words its lessons use:
  `contains` and `boolean`.

**Not in this release**
- Semurup, Sungai Liuk, and Rawang are **not included**. No speaker-approved
  file exists for them. `docs/09-adding-a-dialect.md` is the path to add one;
  they are not stubbed, renamed, guessed, or copied from Siulak.

**Tests**
- 271 language checks, 550 baseline tutorial blocks, the dialect and worksheet
  suites, the migration suite, the 173-check translator suite, the generated
  tutorial suite, and the offline docs/release suite.
- `tests/test_release.py` is the separate wheel smoke: it builds a clean-copy
  wheel, checks its contents and the absence of CSV/bytecode, installs it, and
  runs both dialects from outside the checkout.

## 0.5.0 (2026-10-17)

**Review:** every word in the vocabulary checklist was reviewed and approved by Kerinci speakers. Two questions remain open: a word for "boolean", and what `kelihu` should be used for.

**New words (from Kerinci speakers)**
- `cubo` / `tangkap` for try / catch, and `ngangkat` to raise an error. **Breaking:** replaces the provisional `kelihu { } lain e { }` from 0.4. `kelihu` ("error") is now reserved.
- `pisah(teks, pemisah)` splits text; `disatu(daftar, pemisah)` joins a list.
- `berkas` confirmed as the file type name returned by `mecem`.

**Tutorial and documentation**
- 13-lesson tutorial in English (with an Indonesian copy in `tutorial/id/`), with answers and a glossary. All 550 code blocks are run by the test suite, and the printed output is checked against the real output.
- Guide for Kerinci speakers who want to write the tutorial prose in Kerinci.

**Project**
- `GETTING-STARTED.md`: a step-by-step guide for a newly unzipped copy.
- Repository layout (`docs/`, `examples/`, `tutorial/`, `tools/`), licences (MIT for code, CC BY-SA 4.0 for docs), `CONTRIBUTING.md`, CI workflow for Python 3.9 to 3.13, issue templates for vocabulary corrections.

## 0.4.0

- Files: `bukak`, `baco`, `tulis`, `tutup`, `hapus`; modes `"baco"`, `"tulis"`, `"nambahkah"`; line-by-line reading with `untuk ... alem`.
- `nantik` (wait).
- Error handling (provisional syntax `kelihu { } lain e { }`).
- Text escapes `\n`, `\t`, `\"`, `\\`.
- Runaway recursion gives a clear error instead of crashing (limit 400 calls on Python 3.11+, 80 before).

## 0.3.0

- Type conversion `bilangan`, `pecahan`, `kato`; `mecem` (type of a value).
- Maps (`peta`): literals, indexing, iteration.
- `pilih` multi-way choice; `ambik` imports (relative paths, each file runs once, circular imports detected).
- `balik` outside a function is a clean error.

## 0.2.1

- `alem` (in), `jarak` (range), `nambahkah`, `isi`, `milih`, `pulang`.
- **Breaking:** loops are written `untuk x alem xs { }`; counting uses `untuk i alem jarak(5) { }`.

## 0.2.0

- Lists, indexing, `untuk` loops, `panjang`, `daftar`, and the arithmetic functions `tambah`, `kurang`, `kali`, `bagi`.
- The `krc` command, a multi-line REPL, `-c`, `--version`, and a single-file build (`krc.pyz`).

## 0.1.0

- First working language: variables (`barang`, `tetap`), arithmetic, text, `kalu` / `lain kalu` / `lain`, `selamo`, `putuh`, `lanjut`, functions (`guno`, `balik`), `nyetak`, `tanyo`, comparison words, `mulai` / `habih`.
