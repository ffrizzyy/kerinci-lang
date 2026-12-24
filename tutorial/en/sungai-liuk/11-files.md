# Lesson 11: Files

So far, everything your program remembered disappeared when it finished. With **files** (*berkas*), a program can keep data on disk and read it again later.

## The quickest way: `tulas` and `bacew`

```krc
# dialek: sungai-liuk
tulas("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
cetak bacew("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tulas(name, text)` creates a file, or **replaces all of its contents** if it already exists.
- `bacew(name)` reads the whole file as one text.

## Opening a file: `bukeak`, `tutamp`

To write a little at a time, or to add at the end, open the file first with `bukeak(name, mode)`. Finished? `tutamp(file)`.

| Mode | Meaning |
|---|---|
| `"baco"` (default) | reading |
| `"tulis"` | writing from the start (old contents are lost) |
| `"nambahkah"` | writing at the end (old contents stay) |

```krc
# dialek: sungai-liuk
jeloehkan_variable f = bukeak("log.txt", "tulas")
tulas(f, "baris 1\n")
tulas(f, "baris 2\n")
tutamp(f)

jeloehkan_variable g = bukeak("log.txt", "tambuh")
tulas(g, "baris 3\n")
tutamp(g)

cetak bacew("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Get into the habit of closing files with `tutamp`, especially before reading them back. (A file you forget to close is closed automatically when the program ends.)

## Reading line by line

`untuk ... dalong` on an opened file gives one line at a time, without its line-break mark.

```krc
# dialek: sungai-liuk
tulas("data.txt", "satu\ndua\ntiga\n")
jeloehkan_variable nomor = 1
untuk baris dalong bukeak("data.txt") {
    cetak nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Saving and loading a list

Combine this with `disatu` and `pisah` from Lesson 10:

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel", "jeruk"]
tulas("buah.txt", disatu(buah, "\n"))

jeloehkan_variable dibaca = pisah(bacew("buah.txt"), "\n")
cetak dibaca
cetak panjong(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Careful: if a text ends with `\n`, `pisah(text, "\n")` gives one empty item at the end. For files that end with a line break, it is safer to use `untuk line dalong bukeak(...)`.

## Deleting a file

```krc
# dialek: sungai-liuk
tulas("sementara.txt", "x")
ngapus_berkas("sementara.txt")
cetak "Terhapus"
```

```hasil
Terhapus
```

`ngapus_berkas` only deletes files, not folders.

## When the file does not exist

```krc-error
# dialek: sungai-liuk
cetak bacew("tidak-ada.txt")
```

```hasil
Kesalahan: Berkas sidik basobok: tidak-ada.txt
```

In [Lesson 12](12-errors.md) you will learn to handle this error so that the program does not stop.

## Important things

- Files are UTF-8 text.
- A file name is relative to the folder where the program is run. On Windows, write folder separators as `/` (`"data/nilai.txt"`) or doubled (`"data\\nilai.txt"`).
- `tulas(file, value)` also writes numbers and lists, looking the way `cetak` shows them.
- A file can only be used while it is open. Using a file that has been closed is an error.

## Summary

- `tulas(name, text)` and `bacew(name)` are the quick way.
- `bukeak(name, mode)` with mode `"baco"`, `"tulis"` or `"nambahkah"`, then `tutamp`.
- `untuk line dalong bukeak(name)` reads line by line.
- `ngapus_berkas(name)` deletes a file.

## Exercises

1. Write three names to a file, one per line, then read and print them.
2. Count the number of lines in a file.
3. Add the numbers 1 to 5 to a file, one per line, using a loop, then print its contents.

Answers: [answers.md](answers.md#lesson-11). Continue to [Lesson 12](12-errors.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
