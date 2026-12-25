<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/kerincilang/01-logo/horizontal/kerincilang-horizontal-dark-800.png">
    <img src="assets/kerincilang/01-logo/horizontal/kerincilang-horizontal-color-800.png" alt="KerinciLang" width="420">
  </picture>
</p>

# KerinciLang

[![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?logo=python&logoColor=white)](pyproject.toml)
[![tests](https://github.com/ffrizzyy/kerinci-lang/actions/workflows/tests.yml/badge.svg)](https://github.com/ffrizzyy/kerinci-lang/actions/workflows/tests.yml)
[![website](https://img.shields.io/badge/website-ffrizzyy.github.io%2Fkerinci--lang-2F45E0)](https://ffrizzyy.github.io/kerinci-lang/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**A programming language with words from the Kerinci language, written in several dialects, built to help preserve and promote it.**

```
barang buah = ["pisang", "apel", "jeruk"]

guno sapa(nama) {
    kalu nama samo "apel" {
        nyetak "Halo, apel!"
    } lain {
        nyetak "Halo, " + nama
    }
}

untuk b alem milih(buah) {
    sapa(b)
}

cubo {
    nyetak baco("tidak-ada.txt")
} tangkap pesan {
    nyetak "Gagal: " + pesan
}
```

The sample above is **Siulak**, the first dialect. Programs are written with words such as `barang` (variable), `guno` (function), `kalu` (if), `selamo` (while), `nyetak` (print), and `cubo` / `tangkap` (try / catch an error). Every Siulak word is listed, with its meaning, in the [glossary](tutorial/glossary.md).

```mermaid
flowchart LR
  SRC["program.krc<br/>line 1: # dialek: <code>"] --> LEX["lexer"]
  LEX --> PAR["parser"]
  PAR --> AST["AST"]
  AST --> INT["interpreter<br/>kerincilang.py"]
  D[("core/ids.json<br/>dialect word tables")] --> LEX
  INT --> OUT["output · REPL"]
  TR["terjemah<br/>rewrite to another dialect"] -.-> SRC
  MG["migrasi<br/>add dialect header"] -.-> SRC
  VS["vscode-extension<br/>syntax highlighting"] -.-> SRC
```

## Get started

Visit **[ffrizzyy.github.io/kerinci-lang](https://ffrizzyy.github.io/kerinci-lang/)** to read KerinciLang in English or Indonesian, compare the Siulak, Koto Payang, Rawang, Semurup, Sungai Liuk, and Sungai Penuh versions of the examples, run snippets in the browser (Python loads on demand), and download the app. For the full workspace — multiple files, diagnostics, formatting, ZIP/share projects, and a step debugger, all in the browser and usable offline — open the **[Playground](https://ffrizzyy.github.io/kerinci-lang/playground/)**.

New to KerinciLang? Follow **[GETTING-STARTED.md](GETTING-STARTED.md)**: it takes you from downloading the interpreter to running your first program, step by step.

If you do not use a terminal, download one of these from the [Releases page](https://github.com/ffrizzyy/kerinci-lang/releases) and double-click it:

- **`KerinciLang-windows.exe`** (Windows): the app with Python bundled, so there is nothing else to install. Double-click it to get a window: type a program in the top box, press **Jalankan** (or F5), and read the result under **Hasil**; the buttons open and save `.krc` files, load the examples, pick a dialect, open the tutorial, and switch between light and dark (**Mode gelap**). The window uses the KerinciLang blue badge mark and palette on parchment with ink borders and serif headings, and keeps the Incung font for the empty-state watermark. All logo variants live in `assets/kerincilang/`. On first launch Windows may show a SmartScreen notice; choose **More info → Run anyway**.
- **`kerinci-mulai-0.7.0.zip`** (Windows, macOS, Linux): unzip it, then double-click `Mulai.bat` (Windows) or `Mulai.command` (macOS), or run `./mulai.sh` (Linux). It needs **Python 3.9 or newer** and opens the same window, with `halo.krc`, the examples, and the tutorial inside.

If the window cannot open (no tkinter or no display), or when you pass `--terminal`, you get a text menu that runs a `.krc` program, opens the interactive prompt, opens the tutorial, and shows the version.

If you prefer the command line, the release also ships one file, `krc.pyz`, which needs **Python 3.9 or newer** (3.11+ recommended):

```bash
python3 krc.pyz halo.krc                      # run a program
python3 krc.pyz                               # interactive prompt (REPL)
python3 krc.pyz -c 'nyetak "Halo"'            # run one line
```

From a source checkout, the interpreter is `kerincilang.py`:

```bash
python3 kerincilang.py examples/contoh.krc    # run an example program
python3 launcher.py                           # the window/menu behind Mulai.bat
python3 launcher.py --terminal                # the text menu
python3 build.py                              # build dist/krc.pyz and the starter pack
```

(On Windows, use `python` or `py` instead of `python3`.) You can also install a `krc` command with `pip install .`.

Old programs without a dialect header still run. To make their dialect explicit
and migrate their imports:

```bash
python3 kerincilang.py migrasi examples --semua
python3 kerincilang.py migrasi program.krc --kering   # preview only
```

To rewrite a program in another dialect without running it:

```bash
python3 kerincilang.py terjemah program.krc --ke koto-payang --out program.kot
python3 kerincilang.py terjemah program.krc --ke koto-payang   # print to stdout
```

The translator changes only dialect words, the header, and the direct mode
argument of `bukak`; it preserves names, comments, strings, and formatting, and
it refuses rather than guesses when the target dialect cannot express the
program losslessly.

## Choosing a dialect

Siulak is used when a file has no dialect header. Any other dialect is named on
line 1:

```krc
# dialek: koto-payang
```

The header must be the first line. `krc --dialek CODE file.krc` sets the default
for files without a header, and the header wins over the flag. A dialect that
does not own a word falls back to the neutral English base and warns once per
ID on stderr; stdout stays clean. To add a dialect, follow
[`docs/09-adding-a-dialect.md`](docs/09-adding-a-dialect.md). It is data, not a
Python change.

## Learn

The **[tutorial](tutorial/README.md)** has 13 lessons, from "Hello, world" to a gradebook project, with exercises, answers and a [glossary](tutorial/glossary.md). The explanations are in English and the code uses Kerinci. Every code example is run automatically by the tests. An [Indonesian version](tutorial/id/README.md) is included. The same course is generated with Koto Payang, Siulak, Rawang, Semurup, Sungai Liuk, and Sungai Penuh code in `tutorial/en/<dialect>/` and `tutorial/id/<dialect>/`; all six dialects are `approved`, and each tree carries a full glossary in English (`glossary.md`) and Indonesian (`glosarium.md`).

More example programs are in [`examples/`](examples/). The full language reference is [`docs/03-syntax-design.md`](docs/03-syntax-design.md).

## What the language can do

Variables and constants, numbers, text (with `pisah` / `disatu` to split and join), lists and maps, `kalu` / `lain kalu` / `lain`, `pilih`, `selamo` and `untuk` loops, functions (with recursion and closures), reading input, reading and writing files, error handling (`cubo` / `tangkap` / `ngangkat`), and splitting a program across files (`ambik`). It has 26 special words, 6 comparison words and 24 built-in functions. The interpreter is a single Python file with no dependencies.

## Status

Version **0.7.0**. The multi-dialect engine is complete and tested (271 language
checks and 550 baseline tutorial blocks), but dialect coverage is a separate,
speaker-gated axis.

| Dialect | Code | Status | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|---|---|
| Siulak | `siulak` | `approved` (revision 3) | 32/32 | 104/104 | 1/1 |
| Koto Payang | `koto-payang` | `approved` | 32/32 | 104/104 | 1/1 |
| Rawang | `rawang` | `approved` (revision 2) | 32/32 | 104/104 | 1/1 |
| Semurup | `semurup` | `approved` | 32/32 | 104/104 | 1/1 |
| Sungai Liuk | `sungai-liuk` | `approved` | 32/32 | 104/104 | 1/1 |
| Sungai Penuh | `sungai-penuh` | `approved` | 32/32 | 104/104 | 1/1 |

Siulak owns every ID and is revision 3, `approved`, mapped by hand from the
2026-11-21 speaker worksheet and confirmed by speaker Daynafasa Mahasti on
2026-11-24. All 137 answers are `reviewed`; revision 2 had left `type.bool`,
`fn.range`, and `reserved.error` as `draft` by mistake. The frozen v0.5
vocabulary remains the headerless default and the compatibility oracle: its 271
language tests and 550 tutorial blocks still use it. An explicit
`# dialek: siulak` or `--dialek siulak` selects revision 3, so a v0.5 program
under that header is an intentional compatibility break.

Koto Payang owns all 137 neutral IDs and names Rizka Hanifa Khairany as its
reviewer. Every Tier 1, Tier 2, and Tier 3 row is `reviewed`, so the dialect is
included at `status: approved` with no English fallback. The generated tutorial
now uses its own words (`meriksu` for `contains`, `betiu_salah` for the boolean
type) instead of borrowing the base. The checklist Siulak speakers worked
through is in [`docs/02-vocabulary-worksheet.md`](docs/02-vocabulary-worksheet.md);
the Koto Payang record is in [`dialects/koto-payang.md`](dialects/koto-payang.md).

Semurup, Sungai Liuk, and Sungai Penuh are `approved`, revision 1: all 137 IDs
are answered and reviewed from speaker-filled worksheets (Alya Dwiva Juhari,
Agung Afrizal, and Muhammad Tory Prasetya). Gaps left by the worksheets were
composed only from each speaker's own words and are flagged `not attested` in
the CSVs. Their records are in [`dialects/semurup.md`](dialects/semurup.md),
[`dialects/sungai-liuk.md`](dialects/sungai-liuk.md), and
[`dialects/sungai-penuh.md`](dialects/sungai-penuh.md). Rawang is `approved`,
revision 2: all 137 IDs are answered from Muhammad Adjie Alfarisi's worksheet
and every row is reviewed. Its record is in
[`dialects/rawang.md`](dialects/rawang.md). The guide for adding a dialect is
[`docs/09-adding-a-dialect.md`](docs/09-adding-a-dialect.md).

Most Siulak messages (for example `Kesalahan: Pembagian dengan nol`) are still
written in Indonesian. Revision 3 keeps the four Kerinci templates adopted in
revision 2 whose placeholders match the catalogue; the rest keep the v0.5
wording until a speaker supplies a sentence that preserves every placeholder. The
[glossary](tutorial/glossary.md#error-messages) explains the common messages,
and translating them into Kerinci is a good task for speakers.

The command-line text (`krc --help`, `migrasi`, `terjemah`, and the top-level
`Kesalahan:` prefix) is fixed Indonesian too and does not yet follow the
selected dialect. Moving it into a speaker-reviewed `msg.cli.*` catalogue is a
tracked follow-up, not a shipped feature; doing it properly grows the 137-ID
contract and regenerates the worksheets.

## Help

If you speak Kerinci, you can help even if you have never programmed: suggest words for things that have no name yet, or write the tutorial in Kerinci. Read **[CONTRIBUTING.md](CONTRIBUTING.md)**. If you want to add a dialect, read **[docs/09-adding-a-dialect.md](docs/09-adding-a-dialect.md)**; before a release, maintainers follow **[RELEASING.md](RELEASING.md)**. The design documents are in [`docs/`](docs/README.md).

## Vocabulary sources and credit

The vocabulary comes from *Kamus Indonesia-Kerinci, Dialek Siulak* by Gustia Mira, Rahmadina, and Sabdanur (2023), and from Kerinci speakers. Daynafasa Mahasti is credited for the 2026-11-21 Siulak worksheet. Full attribution, the dictionary URL, and licence details are in [LICENSE-DOCS.md](LICENSE-DOCS.md).

## Licence

Code: [MIT](LICENSE). Documentation, tutorial and vocabulary tables: [CC BY-SA 4.0](LICENSE-DOCS.md).

---

*Bahasa Indonesia:* KerinciLang adalah bahasa pemrograman dengan kata-kata bahasa Kerinci dalam beberapa dialek, dibuat untuk melestarikan bahasa tersebut. Tutorial lengkap dalam bahasa Indonesia ada di [`tutorial/id/`](tutorial/id/README.md), dan petunjuk untuk penutur yang ingin membantu ada di [CONTRIBUTING.md](CONTRIBUTING.md#ringkasan-dalam-bahasa-indonesia). Panduan menambah dialek ada di [`docs/09-adding-a-dialect.md`](docs/09-adding-a-dialect.md).
