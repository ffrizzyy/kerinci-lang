# Lesson 11: Files

So far, everything your program remembered disappeared when it finished. With **files** (*berkas*), a program can keep data on disk and read it again later.

## The quickest way: `tulih` and `baco`

```krc
# dialek: semurup
tulih("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
citak baco("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tulih(name, text)` creates a file, or **replaces all of its contents** if it already exists.
- `baco(name)` reads the whole file as one text.

## Opening a file: `bukak`, `tutup`

To write a little at a time, or to add at the end, open the file first with `bukak(name, mode)`. Finished? `tutup(file)`.

| Mode | Meaning |
|---|---|
| `"baco"` (default) | reading |
| `"tulis"` | writing from the start (old contents are lost) |
| `"nambahkah"` | writing at the end (old contents stay) |

```krc
# dialek: semurup
netapka_variabel f = bukak("log.txt", "tulih")
tulih(f, "baris 1\n")
tulih(f, "baris 2\n")
tutup(f)

netapka_variabel g = bukak("log.txt", "tambah")
tulih(g, "baris 3\n")
tutup(g)

citak baco("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Get into the habit of closing files with `tutup`, especially before reading them back. (A file you forget to close is closed automatically when the program ends.)

## Reading line by line

`ntuk ... dalom` on an opened file gives one line at a time, without its line-break mark.

```krc
# dialek: semurup
tulih("data.txt", "satu\ndua\ntiga\n")
netapka_variabel nomor = 1
ntuk baris dalom bukak("data.txt") {
    citak nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Saving and loading a list

Combine this with `gabung` and `pecah` from Lesson 10:

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel", "jeruk"]
tulih("buah.txt", gabung(buah, "\n"))

netapka_variabel dibaca = pecah(baco("buah.txt"), "\n")
citak dibaca
citak panjang(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Careful: if a text ends with `\n`, `pecah(text, "\n")` gives one empty item at the end. For files that end with a line break, it is safer to use `ntuk line dalom bukak(...)`.

## Deleting a file

```krc
# dialek: semurup
tulih("sementara.txt", "x")
ngapus_berkas("sementara.txt")
citak "Terhapus"
```

```hasil
Terhapus
```

`ngapus_berkas` only deletes files, not folders.

## When the file does not exist

```krc-error
# dialek: semurup
citak baco("tidak-ada.txt")
```

```hasil
Kesalahan: Berkas nyado besubok: tidak-ada.txt
```

In [Lesson 12](12-errors.md) you will learn to handle this error so that the program does not stop.

## Important things

- Files are UTF-8 text.
- A file name is relative to the folder where the program is run. On Windows, write folder separators as `/` (`"data/nilai.txt"`) or doubled (`"data\\nilai.txt"`).
- `tulih(file, value)` also writes numbers and lists, looking the way `citak` shows them.
- A file can only be used while it is open. Using a file that has been closed is an error.

## Summary

- `tulih(name, text)` and `baco(name)` are the quick way.
- `bukak(name, mode)` with mode `"baco"`, `"tulis"` or `"nambahkah"`, then `tutup`.
- `ntuk line dalom bukak(name)` reads line by line.
- `ngapus_berkas(name)` deletes a file.

## Exercises

1. Write three names to a file, one per line, then read and print them.
2. Count the number of lines in a file.
3. Add the numbers 1 to 5 to a file, one per line, using a loop, then print its contents.

Answers: [answers.md](answers.md#lesson-11). Continue to [Lesson 12](12-errors.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
