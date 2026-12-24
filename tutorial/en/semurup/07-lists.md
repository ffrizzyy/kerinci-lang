# Lesson 7: Lists

One barang can hold many values at once in a **list** (*daftar*).

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel", "jeruk"]
citak buah
citak panjang(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Getting an item

Every item has a position number, and the numbering **starts at 0**.

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel", "jeruk"]
citak buah[0]
citak buah[2]
```

```hasil
pisang
jeruk
```

The last item is at position `panjang(buah) - 1` ("buah" means fruit). A position outside the list is an error:

```krc-error
# dialek: semurup
netapka_variabel buah = ["pisang", "apel"]
citak buah[5]
```

```hasil
Kesalahan: Indeks nyado tejangka: 5 (panjang 2)
```

## Changing and adding

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel"]
buah[0] = "mangga"
tambahka(buah, "jeruk")
citak buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambahka(list, value)` adds the value at the **end** of the list and changes the list itself.

## List tools

| Write | What it does |
|---|---|
| `panjang(d)` | number of items |
| `tambahka(d, x)` | add `x` at the end (changes `d`) |
| `merikso(d, x)` | is `x` in `d`? (`betul`/`salah`) |
| `trurut(d)` | a **sorted** copy (`d` is unchanged) |
| `tebalik(d)` | a **reversed** copy (`d` is unchanged) |
| `d1 + d2` | the two lists joined (a new list) |

```krc
# dialek: semurup
netapka_variabel angka = [5, 2, 9, 1]
citak trurut(angka)
citak tebalik(angka)
citak angka
citak merikso(angka, 9)
citak merikso(angka, 7)
citak angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
betul
salah
[5, 2, 9, 1, 100, 200]
```

## Lists and loops

```krc
# dialek: semurup
netapka_variabel nilai = [80, 65, 90, 55, 75]
netapka_variabel total = 0
ntuk n dalom nilai {
    total = total + n
}
citak "Rata-rata: " + bagi(total, panjang(nilai))

netapka_variabel tertinggi = nilai[0]
ntuk n dalom nilai {
    kalu n lebih_gedang_jak tertinggi { tertinggi = n }
}
citak "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

If you need the position numbers, loop over `rentang(panjang(list))`:

```krc
# dialek: semurup
netapka_variabel nama = ["Budi", "Sari", "Dewi"]
ntuk i dalom rentang(panjang(nama)) {
    citak (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Lists inside lists

```krc
# dialek: semurup
netapka_variabel papan = [[1, 2, 3], [4, 5, 6]]
citak papan[1][0]
papan[0][2] = 99
citak papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Careful: lists are shared, not copied

`netapka_variabel b = a` does not make a copy; `a` and `b` point to the same list.

```krc
# dialek: semurup
netapka_variabel a = [1, 2, 3]
netapka_variabel b = a
b[0] = 100
citak a

netapka_variabel c = a + []
c[0] = 5
citak a
citak c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` makes a new list, so that is how you copy.

## Summary

- `[a, b, c]` makes a list; `d[0]` gets the first item.
- `tambahka`, `merikso`, `trurut`, `tebalik`, `panjang`.
- Positions start at 0.
- `netapka_variabel b = a` shares the same list.

## Exercises

1. Make a list of five names and print each name with its number.
2. Make a list of numbers and print their sum and the smallest value.
3. Make a new list that holds the squares of 1 to 5.

Answers: [answers.md](answers.md#lesson-7). Continue to [Lesson 8](08-guno.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
