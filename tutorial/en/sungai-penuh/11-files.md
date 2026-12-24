# Lesson 11: Files

So far, everything your program remembered disappeared when it finished. With **files** (*berkas*), a program can keep data on disk and read it again later.

## The quickest way: `tulih` and `baco`

```krc
# dialek: sungai-penuh
tulih("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
bniakan baco("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tulih(name, text)` creates a file, or **replaces all of its contents** if it already exists.
- `baco(name)` reads the whole file as one text.

## Opening a file: `bukiak`, `tutauk`

To write a little at a time, or to add at the end, open the file first with `bukiak(name, mode)`. Finished? `tutauk(file)`.

| Mode | Meaning |
|---|---|
| `"baco"` (default) | reading |
| `"tulis"` | writing from the start (old contents are lost) |
| `"nambahkah"` | writing at the end (old contents stay) |

```krc
# dialek: sungai-penuh
adot f = bukiak("log.txt", "nulaih")
tulih(f, "baris 1\n")
tulih(f, "baris 2\n")
tutauk(f)

adot g = bukiak("log.txt", "tamboh")
tulih(g, "baris 3\n")
tutauk(g)

bniakan baco("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Get into the habit of closing files with `tutauk`, especially before reading them back. (A file you forget to close is closed automatically when the program ends.)

## Reading line by line

`ndok ... dalon` on an opened file gives one line at a time, without its line-break mark.

```krc
# dialek: sungai-penuh
tulih("data.txt", "satu\ndua\ntiga\n")
adot nomor = 1
ndok baris dalon bukiak("data.txt") {
    bniakan nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Saving and loading a list

Combine this with `gabun` and `pcah` from Lesson 10:

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel", "jeruk"]
tulih("buah.txt", gabun(buah, "\n"))

adot dibaca = pcah(baco("buah.txt"), "\n")
bniakan dibaca
bniakan panjan(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Careful: if a text ends with `\n`, `pcah(text, "\n")` gives one empty item at the end. For files that end with a line break, it is safer to use `ndok line dalon bukiak(...)`.

## Deleting a file

```krc
# dialek: sungai-penuh
tulih("sementara.txt", "x")
ngapuh_alak("sementara.txt")
bniakan "Terhapus"
```

```hasil
Terhapus
```

`ngapuh_alak` only deletes files, not folders.

## When the file does not exist

```krc-error
# dialek: sungai-penuh
bniakan baco("tidak-ada.txt")
```

```hasil
Kesalahan: Alak nio di suo: tidak-ada.txt
```

In [Lesson 12](12-errors.md) you will learn to handle this error so that the program does not stop.

## Important things

- Files are UTF-8 text.
- A file name is relative to the folder where the program is run. On Windows, write folder separators as `/` (`"data/nilai.txt"`) or doubled (`"data\\nilai.txt"`).
- `tulih(file, value)` also writes numbers and lists, looking the way `bniakan` shows them.
- A file can only be used while it is open. Using a file that has been closed is an error.

## Summary

- `tulih(name, text)` and `baco(name)` are the quick way.
- `bukiak(name, mode)` with mode `"baco"`, `"tulis"` or `"nambahkah"`, then `tutauk`.
- `ndok line dalon bukiak(name)` reads line by line.
- `ngapuh_alak(name)` deletes a file.

## Exercises

1. Write three names to a file, one per line, then read and print them.
2. Count the number of lines in a file.
3. Add the numbers 1 to 5 to a file, one per line, using a loop, then print its contents.

Answers: [answers.md](answers.md#lesson-11). Continue to [Lesson 12](12-errors.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
