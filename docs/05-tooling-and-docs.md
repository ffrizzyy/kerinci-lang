# 05. Tooling and Documentation

## REPL

Included: run `krc` with no arguments. Multi-line blocks and lists work (the prompt changes to `...` while a `{`, `(` or `[` is open), and Ctrl+C cancels the current input. Possible improvements:

- Show a welcome message in Siulak and Indonesian.
- Add command history with Python's `readline` module.
- The welcome message and prompt are in Indonesian now; add Kerinci once speakers confirm wording.

## Error messages

Good errors matter most for beginners.

Principles:

- Always include the **line number**.
- Say what was expected and what was found.
- Keep messages short; one sentence.
- Put the message in a table so languages can be switched:

```python
MESSAGES = {
    "undefined": {"ind": "Nama belum didefinisikan: {0}", "kea": "<Siulak text>: {0}"},
    "div_zero":  {"ind": "Pembagian dengan nol",        "kea": "<Siulak text>"},
}
```

- Offer bilingual output (Siulak and Indonesian) until Siulak phrasing is reviewed by speakers.

| Error | Where | Needs translating |
|---|---|---|
| Unexpected character | lexer | yes |
| Expected X, got Y | parser | yes |
| Undefined name | interpreter | yes |
| Assign to undeclared name | interpreter | yes |
| Division by zero | interpreter | yes |
| Wrong argument count | interpreter | yes |
| Not a function | interpreter | yes |

## Editor support

### VS Code syntax highlighting

Already included in `vscode-extension/`. `make_highlight.py` writes a **union**
grammar from every dialect's resolved words, one grammar per dialect, and
`dialects.json`, the catalogue the extension reads at runtime:

```bash
python3 make_highlight.py
```

A `.krc` file starts in the union grammar. When it opens, and whenever line 1
changes, `extension.js` reads the same header rule as the interpreter and
switches to that dialect's grammar, so Siulak code does not color Koto Payang
words and the other way round. **KerinciLang: Pilih Dialek** in the Command
Palette (or the language name in the status bar) overrides the choice for the
current file without editing it; **Otomatis** returns to the header.
`kerincilang.autoDetectDialect` turns the automatic switch off. A TextMate
grammar cannot read the file it colors, which is why the declarative grammars
are generated and the small extension module only chooses one.

To try it locally, copy the `vscode-extension` folder into your VS Code
extensions directory (`~/.vscode/extensions/kerincilang`) and reload VS Code.
Files ending in `.krc` get colors for keywords, strings, numbers and comments,
plus bracket matching and `#` comment toggling. The extension README explains
the generated files. To publish it, package it with `vsce`.

## Starting without a terminal

`launcher.py` is the non-terminal front end. Its default is a Tkinter window:
a code editor, **Jalankan** (F5), a **Hasil** output pane, open/save, an
examples menu, a dialect picker that prepends the `# dialek:` header, a
**Mode gelap** theme toggle, and a Tutorial button (`tutorial/id/README.md` if
present, otherwise the GitHub URL). The window keeps the parchment/paper palette with ink borders and serif
headings, but its primary actions and mark now use the KerinciLang blue
(`#2F45E0` light, `#7686FF` dark) with blue card shadows, and the brand
badge drawn as vector shapes on the header canvas. The Incung `nya` mark
from `assets/incung/Incung-Regular.ttf` (SIL OFL 1.1, with `OFL.txt` and
`icon.png` alongside) stays as the empty-state watermark. The font is
registered privately for the process, with a serif fallback. `tanyo()` in the window opens an input
dialog. The interpreter runs in-process (it is imported from the checkout, from
`krc.pyz` via zipimport, or from the PyInstaller bundle), so running a program
does not start a second Python.

When tkinter or a display is missing, input is piped, or `--terminal` is
passed, the text menu takes over: run a program, open the REPL, open the
tutorial, show the version. `--versi`, `--perintah CODE`, and `--jalankan FILE`
are the non-interactive forms. Three wrappers find Python 3.9+ and stay open so
the output can be read: `Mulai.bat` (Windows; uses `pyw`/`pythonw` for a
console-free window on double-click when tkinter is present), `Mulai.command`
(macOS), and `mulai.sh` (Linux). If Python is missing, they explain it in
Indonesian and open the download page.

`tools/buat_paket_mulai.py` (run by `build.py`) packs `dist/kerinci-mulai-<version>.zip`
with `krc.pyz`, the launcher, the wrappers, `BACA-SAYA.txt`, `assets/incung/`
(font, licence, icon), `halo.krc`, the examples, and the baseline tutorial
(`tutorial/*.md` and `tutorial/id/*.md`; the generated per-dialect trees stay
in the repository). `KerinciLang.spec` builds the same window as a standalone
app with Python bundled for users who do not want to install Python at all;
`.github/workflows/standalone.yml` runs that build on Windows, macOS, and Linux
and attaches the results to tagged releases.

## Documentation set

| Document | Language | Status |
|---|---|---|
| `README.md` (front page) | English | done |
| Tutorial: 13 lessons, answers, glossary (`tutorial/`) | English, Kerinci code | done; every sample is tested |
| The same tutorial in Indonesian (`tutorial/id/`) | Indonesian, Kerinci code | done; every sample is tested |
| Generated approved-dialect tutorials (`tutorial/{en,id}/<dialect>/`) | English / Indonesian prose, that dialect's code | done for all six approved dialects; every block tested |
| Generated dialect glossaries (`tutorial/{en,id}/<dialect>/glossary.md` or `glosarium.md`) | That dialect's words and messages, English / Indonesian meanings | done; full glossary for every approved dialect |
| Tutorial prose in Kerinci | Kerinci | **needs speakers** (guide in `tutorial/kerinci/README.md`) |
| Language reference (`docs/03-syntax-design.md`) | English | done |
| Keyword glossary (`tutorial/glossary.md`, Indonesian: `tutorial/id/glosarium.md`) | Kerinci, English, Indonesian | done; checked against the language |
| Contributing guide (`CONTRIBUTING.md`) | English (+ Indonesian summary) | done |
| Adding a dialect (`docs/09-adding-a-dialect.md`) | English | done; every command is exercised by `tests/test_docs_release.py` |
| Release checklist (`RELEASING.md`) | English | done |
| Getting-started guide (`GETTING-STARTED.md`) | English | done |

### Keeping the tutorial correct

Every code sample in the tutorial is run by `tests/test_tutorial.py`, and the output printed in the lesson must match the real output. After changing the language:

```bash
python3 tools/sinkron_tutorial.py --tulis   # refresh the printed outputs
python3 tools/buat_glosarium.py             # rewrites both baseline glossaries; fails if a new word is missing
python3 tests/test_tutorial.py
python3 tools/sinkron_tutorial.py --semua-dialek           # regenerate the non-Siulak approved trees
python3 tools/sinkron_tutorial.py --bangun siulak          # regenerate the Siulak tree
python3 tests/test_tutorial_dialects.py
```

`--bangun <code>` reads the baseline lessons, maps words by neutral ID, runs
every generated block, and rewrites the committed `tutorial/{en,id}/<code>/`
trees. `--semua-dialek` covers every `review`/`approved` dialect except Siulak,
whose tree is built explicitly because the baseline prose is already Siulak. An
approved dialect's tree gets a full glossary from `tools/buat_glosarium.py`
(English and Indonesian); a `review` or `draft` tree keeps a stub. The generated
index names any English base fallback the dialect still needs. All six approved
dialects own every ID, so their builds report no fallback and print no warning.
A future dialect that lacks a permitted word still gets one warning per ID on
stderr and exit 0. A `.krc` helper gets a dialect header; raw-data helpers such
as `nilai.txt` keep their bytes.

## Siulak: legacy v0.5 and revision 3

`LegacySiulak` in `kerincilang.py` is the frozen v0.5 vocabulary: it is the
headerless default, the tutorial baseline, and the missing-file shim. It is not
edited to "fix" a v0.5 quirk.

`dialects/siulak.json` is revision 3, `approved`, mapped by hand from the
2026-11-21 speaker worksheet. `dialects/src/siulak.csv` is the canonical
137-row answer file and `dialects/siulak.md` holds the provenance, the grouped
word table, the mapping decisions, and the change policy. The worksheet speaker,
Daynafasa Mahasti, confirmed all 137 rows on 2026-11-24. `type.bool`
(`boolean`), `fn.range` (`jarak`), and `reserved.error` (`kelihu`) had been left
`draft` in revision 2 by mistake; revision 3 marks them `reviewed`.

`tests/test_siulak.py` locks the JSON to the CSV, proves `LegacySiulak` still
matches `LEGACY_WORDS`, `LEGACY_OPERATORS`, and `id_gloss`, and covers explicit
selection. A real change needs a Siulak speaker review and a new revision.

## The Koto Payang review

Koto Payang is the worked example of the worksheet cycle, now `approved`.
`dialects/src/koto-payang.csv` holds 137 rows, all `reviewed`; the JSON owns all
137 answers (69 words, 68 messages) and has no base fallback. The reviewer is
Rizka Hanifa Khairany, recorded at revision 2.

```bash
python3 tools/lembar_kerja.py periksa --kode koto-payang --siap   # review gate
python3 tools/lembar_kerja.py laporan --kode koto-payang          # tier counts
python3 tools/cek_dialek.py --kode koto-payang                    # CI gate
```

`periksa --siap` reports ready for both `review` and `approved`. The generated
Koto Payang tutorial now uses the dialect's own words (`meriksu` for `contains`,
`betiu_salah` for the boolean type) in both indexes, with no “Base words used”
section. A future dialect may still compose open rows from its own attested
vocabulary, but only a named speaker review promotes it.

## Migrating old programs

`krc migrasi` gives a v0.5 source its explicit header and does the same for its
literal `ambik` imports:

```bash
python3 kerincilang.py migrasi examples/contoh.krc
python3 kerincilang.py migrasi --semua examples
python3 kerincilang.py migrasi program.krc --dialek koto-payang
python3 kerincilang.py migrasi program.krc --kering   # preview, no writes
```

The default code is `siulak`. The command parses each file to find imports but
never runs it. It adds one line and preserves every other byte, including CRLF
and a missing final newline. A file with a valid header is never rewritten, so
re-running is a no-op; `migrasi --semua examples` currently reports eight files
already migrated.

It refuses instead of repairing: a UTF-8 BOM, a malformed line-1 header, a
syntax error, an unknown header dialect, a computed import, or a missing import
is reported and the affected file is unchanged. Exit 0 is success, 1 is a
refused file, and 2 is a usage error (including an unknown `--dialek`, checked
before any write).

## Translating between dialects

`krc terjemah` moves one file from its own dialect to another without executing
it or reformatting it:

```bash
python3 kerincilang.py terjemah contoh.krc --ke koto-payang --out contoh.kot
python3 kerincilang.py terjemah contoh.krc --ke koto-payang   # stdout
python3 kerincilang.py terjemah old.krc --dari siulak --ke koto-payang
python3 kerincilang.py terjemah contoh.krc --ke koto-payang \
    --out contoh.kot --kering                                  # preview
```

The policy is deliberately conservative. Only keywords, word operators,
built-in names, the line-1 header, the direct second argument of a `bukak`
call, and a direct `mecem` comparison or `switch` clause string are rewritten.
User-declared names, comments, ordinary strings, numbers, spacing, line
endings, and a missing final newline are byte-identical. The translator parses
the file but never runs it.

A literal that only *looks* like a mode or type word is ambiguous: `"bilangan"`
may be an argument to `mecem` or `bukak`, or it may be ordinary data. The
translator classifies it from the parsed program:

- A direct `bukak(path, mode)` mode string is rewritten.
- A string compared directly with `mecem(x)` (`==`/`!=`) or used as a direct
  `switch` clause of `mecem(x)` follows the target type word.
- Any other mode-looking string is kept byte for byte when the program has no
  dynamic `bukak` mode, first-class `bukak`, or import.
- Any other type-looking string is kept byte for byte when the program never
  calls `mecem` and has no import; beside a `mecem` call it is refused rather
  than guessed at. Dynamic modes and imports are refused when ambiguity
  remains. That keeps `A -> B -> A` byte-identical.

It refuses with exit 1, and writes nothing, when the target does not own an ID
the file uses (for example Koto Payang has no `fn.wait`, `fn.list`, `fn.map`, or
`fn.contains` yet), when a user name collides with a target keyword, operator,
built-in, or reserved word, when a user name shadows a source built-in, or when
a mode/type string cannot be translated without changing the meaning. A
refusal is intentional: emitting an English base fallback would break the
round-trip promise.

For a headered file that uses only target-owned IDs, `A -> B -> A` is
byte-identical. Same-dialect translation is a validated copy, and a headerless
file gains exactly one header. Imports are not followed; every imported file
keeps its own header, so mixed-dialect programs still run. `--out` is atomic,
may not equal the input, and `--kering` writes nothing. Exit 0 is success, 1 is
a refused file, and 2 is a usage error.

## Dialect worksheets

The canonical answer file for a new dialect is `dialects/src/<code>.csv`: UTF-8
without a BOM, LF line endings, with the exact header
`id,tier,namespace,en,id_gloss,answer,notes,status`. The first five columns come
from `core/ids.json` and are read-only. The speaker fills `answer` and `notes`;
`status` is one of `todo`, `draft`, `reviewed`, or `rejected`.

The cycle is one tool:

```bash
python3 tools/lembar_kerja.py buat     --kode koto-payang   # create the sheet
python3 tools/lembar_kerja.py rangka   --kode koto-payang --nama "Koto Payang"
python3 tools/lembar_kerja.py perbarui --kode koto-payang   # add new catalogue IDs
python3 tools/lembar_kerja.py periksa  --kode koto-payang --tulis
python3 tools/lembar_kerja.py docx     --kode koto-payang   # reviewable table
python3 tools/lembar_kerja.py baca     --kode koto-payang --tulis
python3 tools/lembar_kerja.py laporan  --kode koto-payang
python3 tools/lembar_kerja.py json     --kode koto-payang
```

`periksa` reports every problem by CSV row and catalogue ID. It normalizes word
answers (NFC, trim, lowercase, whitespace to `_`, one trailing `()` removed) and
message answers (NFC and trim only), then calls the dialect loader so word,
message, and clash rules cannot drift. Alternatives such as `kalu/lamun` are
errors for a human to resolve. `--tulis` writes only when there are no errors;
`--siap` applies the target skeleton's readiness gate. `laporan` prints tier
counts, missing Tier 1 IDs, and readiness.

`docx` writes an A4 landscape table with grey read-only columns and repeating
headers; the same CSV gives byte-identical bytes. `baca` updates only `answer`
and `notes`, turns a changed answer into `draft`, clears an empty answer to
`todo`, and never sets `reviewed` itself. `json` merges only accepted answers
into an existing `dialects/<code>.json`, preserves metadata and `revision`, and
writes nothing unless the merged file validates.

The old `Translation Worksheet (Koto Payang).docx` cannot be read by `baca`: it
has no ID column and 287 rows for 137 IDs. It was mapped by hand into
`dialects/src/koto-payang.csv`; the remaining gaps are open worksheet rows, not
a script.

## Teaching materials

- Printable keyword poster (Siulak word, Indonesian meaning, example)
- Flash cards for vocabulary
- Classroom exercises that use local themes (village names, crops, festivals)
- A "word of the day" tied to a keyword to strengthen vocabulary learning

## Project hygiene

- Repository layout: see `docs/04-implementation.md`
- Version control (the folder is ready to be a git repository; `.gitignore` is included)
- Versioning: `0.x` while the language and vocabulary are still being reviewed by speakers
- `CHANGELOG.md` records every release
- Automated tests on every change: `.github/workflows/tests.yml` runs the offline suites, the freshness diffs, and the wheel smoke on Python 3.9 to 3.13, with Windows and macOS smoke jobs
