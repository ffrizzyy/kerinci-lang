# Lesson 7: Lists

One barang can hold many values at once in a **list** (*daftar*).

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel", "jeruk"]
cetak buah
cetak panjong(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Getting an item

Every item has a position number, and the numbering **starts at 0**.

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel", "jeruk"]
cetak buah[0]
cetak buah[2]
```

```hasil
pisang
jeruk
```

The last item is at position `panjong(buah) - 1` ("buah" means fruit). A position outside the list is an error:

```krc-error
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel"]
cetak buah[5]
```

```hasil
Kesalahan: Indeks di luoa jangku: 5 (panjoa 2)
```

## Changing and adding

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel"]
buah[0] = "mangga"
tambuh(buah, "jeruk")
cetak buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambuh(list, value)` adds the value at the **end** of the list and changes the list itself.

## List tools

| Write | What it does |
|---|---|
| `panjong(d)` | number of items |
| `tambuh(d, x)` | add `x` at the end (changes `d`) |
| `isi(d, x)` | is `x` in `d`? (`betew`/`saloah`) |
| `tesusun(d)` | a **sorted** copy (`d` is unchanged) |
| `tebaloik(d)` | a **reversed** copy (`d` is unchanged) |
| `d1 + d2` | the two lists joined (a new list) |

```krc
# dialek: sungai-liuk
jeloehkan_variable angka = [5, 2, 9, 1]
cetak tesusun(angka)
cetak tebaloik(angka)
cetak angka
cetak isi(angka, 9)
cetak isi(angka, 7)
cetak angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
betew
saloah
[5, 2, 9, 1, 100, 200]
```

## Lists and loops

```krc
# dialek: sungai-liuk
jeloehkan_variable nilai = [80, 65, 90, 55, 75]
jeloehkan_variable total = 0
untuk n dalong nilai {
    total = total + n
}
cetak "Rata-rata: " + bagi(total, panjong(nilai))

jeloehkan_variable tertinggi = nilai[0]
untuk n dalong nilai {
    kalu n lebih_gedea_daripadu tertinggi { tertinggi = n }
}
cetak "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

If you need the position numbers, loop over `jarak(panjong(list))`:

```krc
# dialek: sungai-liuk
jeloehkan_variable nama = ["Budi", "Sari", "Dewi"]
untuk i dalong jarak(panjong(nama)) {
    cetak (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Lists inside lists

```krc
# dialek: sungai-liuk
jeloehkan_variable papan = [[1, 2, 3], [4, 5, 6]]
cetak papan[1][0]
papan[0][2] = 99
cetak papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Careful: lists are shared, not copied

`jeloehkan_variable b = a` does not make a copy; `a` and `b` point to the same list.

```krc
# dialek: sungai-liuk
jeloehkan_variable a = [1, 2, 3]
jeloehkan_variable b = a
b[0] = 100
cetak a

jeloehkan_variable c = a + []
c[0] = 5
cetak a
cetak c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` makes a new list, so that is how you copy.

## Summary

- `[a, b, c]` makes a list; `d[0]` gets the first item.
- `tambuh`, `isi`, `tesusun`, `tebaloik`, `panjong`.
- Positions start at 0.
- `jeloehkan_variable b = a` shares the same list.

## Exercises

1. Make a list of five names and print each name with its number.
2. Make a list of numbers and print their sum and the smallest value.
3. Make a new list that holds the squares of 1 to 5.

Answers: [answers.md](answers.md#lesson-7). Continue to [Lesson 8](08-guno.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
