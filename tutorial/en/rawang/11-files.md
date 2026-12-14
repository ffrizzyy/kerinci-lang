# Lesson 11: Files

So far, everything your program remembered disappeared when it finished. With **files** (*berkas*), a program can keep data on disk and read it again later.

## The quickest way: `tuloh` and `baco`

```krc
# dialek: rawang
tuloh("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
nyitek baco("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tuloh(name, text)` creates a file, or **replaces all of its contents** if it already exists.
- `baco(name)` reads the whole file as one text.

## Opening a file: `bukek`, `tutangk`

To write a little at a time, or to add at the end, open the file first with `bukek(name, mode)`. Finished? `tutangk(file)`.

| Mode | Meaning |
|---|---|
| `"baco"` (default) | reading |
| `"tulis"` | writing from the start (old contents are lost) |
| `"nambahkah"` | writing at the end (old contents stay) |

```krc
# dialek: rawang
mendeklerasikan_ubeh f = bukek("log.txt", "nuloh")
tuloh(f, "baris 1\n")
tuloh(f, "baris 2\n")
tutangk(f)

mendeklerasikan_ubeh g = bukek("log.txt", "tambeh")
tuloh(g, "baris 3\n")
tutangk(g)

nyitek baco("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Get into the habit of closing files with `tutangk`, especially before reading them back. (A file you forget to close is closed automatically when the program ends.)

## Reading line by line

`ndek ... dali` on an opened file gives one line at a time, without its line-break mark.

```krc
# dialek: rawang
tuloh("data.txt", "satu\ndua\ntiga\n")
mendeklerasikan_ubeh nomor = 1
ndek baris dali bukek("data.txt") {
    nyitek nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Saving and loading a list

Combine this with `selumpok` and `pecauh` from Lesson 10:

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel", "jeruk"]
tuloh("buah.txt", selumpok(buah, "\n"))

mendeklerasikan_ubeh dibaca = pecauh(baco("buah.txt"), "\n")
nyitek dibaca
nyitek panjau(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Careful: if a text ends with `\n`, `pecauh(text, "\n")` gives one empty item at the end. For files that end with a line break, it is safer to use `ndek line dali bukek(...)`.

## Deleting a file

```krc
# dialek: rawang
tuloh("sementara.txt", "x")
ngapuih_berkas("sementara.txt")
nyitek "Terhapus"
```

```hasil
Terhapus
```

`ngapuih_berkas` only deletes files, not folders.

## When the file does not exist

```krc-error
# dialek: rawang
nyitek baco("tidak-ada.txt")
```

```hasil
Kesalahan: Berkas sduik basubeuk: tidak-ada.txt
```

In [Lesson 12](12-errors.md) you will learn to handle this error so that the program does not stop.

## Important things

- Files are UTF-8 text.
- A file name is relative to the folder where the program is run. On Windows, write folder separators as `/` (`"data/nilai.txt"`) or doubled (`"data\\nilai.txt"`).
- `tuloh(file, value)` also writes numbers and lists, looking the way `nyitek` shows them.
- A file can only be used while it is open. Using a file that has been closed is an error.

## Summary

- `tuloh(name, text)` and `baco(name)` are the quick way.
- `bukek(name, mode)` with mode `"baco"`, `"tulis"` or `"nambahkah"`, then `tutangk`.
- `ndek line dali bukek(name)` reads line by line.
- `ngapuih_berkas(name)` deletes a file.

## Exercises

1. Write three names to a file, one per line, then read and print them.
2. Count the number of lines in a file.
3. Add the numbers 1 to 5 to a file, one per line, using a loop, then print its contents.

Answers: [answers.md](answers.md#lesson-11). Continue to [Lesson 12](12-errors.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
