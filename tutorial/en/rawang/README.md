# KerinciLang tutorial

> **Generated tutorial:** the code and inline code below use Rawang (status: approved). The prose is the English Siulak lesson.

Learn to program with words from the Kerinci language. The explanations are in English; all the code uses Kerinci words (Rawang dialect).

## Lessons

| # | Lesson | New words |
|---|---|---|
| 0 | [Setup](00-setup.md) | how to run a program |
| 1 | [Hello, world](01-hello-world.md) | `nyitek`, `#` |
| 2 | [Barang (variables)](02-barang.md) | `mendeklerasikan_ubeh`, `mendeklerasikan_konstanta`, `tipe` |
| 3 | [Arithmetic and joining text](03-arithmetic.md) | `+ - * / %`, `panjau`, `tambeh`, `kurang`, `kalui`, `bagui` |
| 4 | [Asking the user](04-asking-the-user.md) | `tamek`, `bilange_bulauk`, `decimal`, `teks` |
| 5 | [Making decisions](05-decisions.md) | `kalew`, `anu_laing`, `samiw_janggi`, `jangi`, `atau`, `idok`, `betoi`, `salauh` |
| 6 | [Repeating](06-loops.md) | `bape_lamiw`, `ndek`, `dali`, `rentang`, `nto`, `terauh` |
| 7 | [Lists](07-lists.md) | `tambeh_baluik`, `meriseuh`, `tesusang`, `tebaleuk` |
| 8 | [Guno: functions](08-guno.md) | `artui`, `bageuh_baluik` |
| 9 | [Maps and pilih](09-maps-and-pilih.md) | `pemetaan`, `cuceukkan` |
| 10 | [Working with text](10-text.md) | `pecauh`, `selumpok` |
| 11 | [Files](11-files.md) | `bukek`, `baco`, `tuloh`, `tutangk`, `ngapuih_berkas` |
| 12 | [Handling errors](12-errors.md) | `cube`, `selaing`, `tuok` |
| 13 | [Project: a gradebook](13-project.md) | `impor`, everything you learned |

Also: [answers to the exercises](answers.md) and the [glossary](glossary.md) (every Kerinci word with its meaning, plus a table that explains the interpreter's error messages).

**Indonesian version:** the same lessons are available in Indonesian in [id/](../../id/rawang/README.md).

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
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
