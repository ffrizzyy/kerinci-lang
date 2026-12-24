# KerinciLang tutorial

> **Generated tutorial:** the code and inline code below use Sungai Penuh (status: approved). The prose is the English Siulak lesson.

Learn to program with words from the Kerinci language. The explanations are in English; all the code uses Kerinci words (Sungai Penuh dialect).

## Lessons

| # | Lesson | New words |
|---|---|---|
| 0 | [Setup](00-setup.md) | how to run a program |
| 1 | [Hello, world](01-hello-world.md) | `bniakan`, `#` |
| 2 | [Barang (variables)](02-barang.md) | `adot`, `adot_konstanta`, `ntuk` |
| 3 | [Arithmetic and joining text](03-arithmetic.md) | `+ - * / %`, `panjan`, `tamboh`, `kurang`, `kali`, `bagi` |
| 4 | [Asking the user](04-asking-the-user.md) | `tamokkan`, `bulangan_buliak`, `desimal`, `teks` |
| 5 | [Making decisions](05-decisions.md) | `kalo`, `laingnyo`, `samang_ntuk`, `ngan`, `atau`, `nio`, `bnia`, `salah` |
| 6 | [Repeating](06-loops.md) | `salamo`, `ndok`, `dalon`, `rentan`, `ntai`, `lanjauk` |
| 7 | [Lists](07-lists.md) | `tambohkan`, `adea_dalon`, `tesusun`, `tabalik` |
| 8 | [Guno: functions](08-guno.md) | `arti`, `balikkan` |
| 9 | [Maps and pilih](09-maps-and-pilih.md) | `peta`, `kirokan` |
| 10 | [Working with text](10-text.md) | `pcah`, `gabun` |
| 11 | [Files](11-files.md) | `bukiak`, `baco`, `tulih`, `tutauk`, `ngapuh_alak` |
| 12 | [Handling errors](12-errors.md) | `cubo`, `tangkak`, `imbehkan` |
| 13 | [Project: a gradebook](13-project.md) | `impor`, everything you learned |

Also: [answers to the exercises](answers.md) and the [glossary](glossary.md) (every Kerinci word with its meaning, plus a table that explains the interpreter's error messages).

**Indonesian version:** the same lessons are available in Indonesian in [id/](../../id/sungai-penuh/README.md).

**Generated editions:** the same lessons are generated for every approved dialect in `tutorial/en/` and `tutorial/id/`, one folder per dialect code. Each generated index uses that dialect's own words and names any base fallback it still needs.

## Every example has been tested

Every code example in the tutorial is run automatically, and the output printed under it is compared with the real output. After changing the language, run:

```bash
python3 tools/sinkron_tutorial.py           # check every example
python3 tools/sinkron_tutorial.py --tulis   # refresh the printed outputs
```

## Writing new examples

Code blocks in the tutorial use special kinds (the name goes right after the three backticks):

| Start of the block | Meaning |
|---|---|
| ` ```krc ` | a program that must run without error |
| ` ```krc masukan=a\|b ` | the same, with the lines `a` and `b` typed in for `tanyo()` (*masukan* means input) |
| ` ```krc-error ` | a program that must fail; its message goes in the `hasil` block |
| ` ```krc-berkas name.krc ` | a helper file (not run) that later blocks in the same lesson can use |
| ` ```hasil ` | the expected output (*hasil* means result) of the block above it; filled in by `--tulis` |

## A version in Kerinci

The explanations should be written in Kerinci by speakers. The guide is in [kerinci/README.md](../../kerinci/README.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
