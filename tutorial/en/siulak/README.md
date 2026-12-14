# KerinciLang tutorial

> **Generated tutorial:** the code and inline code below use Siulak (status: approved). The prose is the English Siulak lesson.

Learn to program with words from the Kerinci language. The explanations are in English; all the code uses Kerinci words (Siulak dialect).

## Lessons

| # | Lesson | New words |
|---|---|---|
| 0 | [Setup](00-setup.md) | how to run a program |
| 1 | [Hello, world](01-hello-world.md) | `nyetak`, `#` |
| 2 | [Barang (variables)](02-barang.md) | `barang`, `tetap`, `mecem` |
| 3 | [Arithmetic and joining text](03-arithmetic.md) | `+ - * / %`, `panjang`, `tambah`, `kurang`, `kali`, `bagi` |
| 4 | [Asking the user](04-asking-the-user.md) | `tanyo`, `bilangan`, `pecahan`, `kato_kato` |
| 5 | [Making decisions](05-decisions.md) | `kalu`, `lain`, `samo`, `ngan`, `apo`, `idak`, `betul`, `salah` |
| 6 | [Repeating](06-loops.md) | `selamo`, `untuk`, `alem`, `jarak`, `menti`, `teruskah` |
| 7 | [Lists](07-lists.md) | `nambahkah`, `isi`, `terurut`, `tibalik` |
| 8 | [Guno: functions](08-guno.md) | `artikah`, `balikkah` |
| 9 | [Maps and pilih](09-maps-and-pilih.md) | `peta`, `cocokkah` |
| 10 | [Working with text](10-text.md) | `pecah`, `disatu` |
| 11 | [Files](11-files.md) | `bukak`, `baco`, `tulih`, `tutut`, `apus` |
| 12 | [Handling errors](12-errors.md) | `nyubo`, `nangkap`, `ngangkat` |
| 13 | [Project: a gradebook](13-project.md) | `ambik`, everything you learned |

Also: [answers to the exercises](answers.md) and the [glossary](glossary.md) (every Kerinci word with its meaning, plus a table that explains the interpreter's error messages).

**Indonesian version:** the same lessons are available in Indonesian in [id/](../../id/siulak/README.md).

**Koto Payang edition:** the same lessons are generated with Koto Payang code in `tutorial/en/koto-payang/` and `tutorial/id/koto-payang/`. Koto Payang is `approved` and owns every ID, so the generated indexes use its own words with no base fallback.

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
*Generated from the Siulak lesson. Code and inline code use Siulak
(status: approved).*
