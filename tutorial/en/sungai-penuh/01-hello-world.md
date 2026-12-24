# Lesson 1: Hello, world

The first program is almost always a greeting. In KerinciLang the word for "print" is `bniakan`.

```krc
# dialek: sungai-penuh
bniakan "Halo, dunia"
```

```hasil
Halo, dunia
```

Text is written between double quotation marks `"`. Numbers are written without quotation marks.

## Several lines

Each `bniakan` writes one line. The program runs from top to bottom.

```krc
# dialek: sungai-penuh
bniakan "Halo, dunia"
bniakan "Saya belajar KerinciLang"
bniakan 2026
```

```hasil
Halo, dunia
Saya belajar KerinciLang
2026
```

## Comments

The `#` sign turns the rest of the line into a comment. The computer ignores it; a comment is a note for humans.

```krc
# dialek: sungai-penuh
# this is a comment, it is not run
bniakan "Halo"   # a comment may also come at the end of a line
```

```hasil
Halo
```

## Special characters inside text

Inside text, the `\` sign has a special meaning:

| Write | Result |
|---|---|
| `\n` | start a new line |
| `\t` | a tab (a wide gap) |
| `\"` | a quotation mark |
| `\\` | one `\` sign |

```krc
# dialek: sungai-penuh
bniakan "baris satu\nbaris dua"
bniakan "nama\tumur"
bniakan "dia berkata \"halo\""
bniakan "C:\\folder\\berkas.txt"
```

```hasil
baris satu
baris dua
nama	umur
dia berkata "halo"
C:\folder\berkas.txt
```

## Your first error

Everyone makes mistakes. An error message tells you what needs fixing. Here the closing quotation mark was forgotten:

```krc-error
# dialek: sungai-penuh
bniakan "Halo
```

```hasil
Kesalahan: Barih 2: Karakter idiak taaw '"'
```

And here `bniakan` is given nothing to print:

```krc-error
# dialek: sungai-penuh
bniakan
```

```hasil
Kesalahan: Barih 3: Idiak tentau ''
```

## Summary

- `bniakan` displays a value.
- Text uses double quotation marks; numbers do not.
- `#` makes a comment.
- `\n` makes a new line inside text.

The messages (`Kesalahan: ...`) are in Indonesian for now; the [glossary](glossary.md#error-messages) explains what each one means.

## Exercises

1. Print your name.
2. Print three lines of a short poem with a single `bniakan` (hint: `\n`).
3. Print a sentence that contains quotation marks, for example: He said "good morning".

Answers: [answers.md](answers.md#lesson-1). Continue to [Lesson 2](02-barang.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
