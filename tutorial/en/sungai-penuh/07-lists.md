# Lesson 7: Lists

One barang can hold many values at once in a **list** (*daftar*).

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel", "jeruk"]
bniakan buah
bniakan panjan(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Getting an item

Every item has a position number, and the numbering **starts at 0**.

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel", "jeruk"]
bniakan buah[0]
bniakan buah[2]
```

```hasil
pisang
jeruk
```

The last item is at position `panjan(buah) - 1` ("buah" means fruit). A position outside the list is an error:

```krc-error
# dialek: sungai-penuh
adot buah = ["pisang", "apel"]
bniakan buah[5]
```

```hasil
Kesalahan: Indeks di lua jangkauan: 5 (panjan 2)
```

## Changing and adding

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel"]
buah[0] = "mangga"
tambohkan(buah, "jeruk")
bniakan buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambohkan(list, value)` adds the value at the **end** of the list and changes the list itself.

## List tools

| Write | What it does |
|---|---|
| `panjan(d)` | number of items |
| `tambohkan(d, x)` | add `x` at the end (changes `d`) |
| `adea_dalon(d, x)` | is `x` in `d`? (`bnia`/`salah`) |
| `tesusun(d)` | a **sorted** copy (`d` is unchanged) |
| `tabalik(d)` | a **reversed** copy (`d` is unchanged) |
| `d1 + d2` | the two lists joined (a new list) |

```krc
# dialek: sungai-penuh
adot angka = [5, 2, 9, 1]
bniakan tesusun(angka)
bniakan tabalik(angka)
bniakan angka
bniakan adea_dalon(angka, 9)
bniakan adea_dalon(angka, 7)
bniakan angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
bnia
salah
[5, 2, 9, 1, 100, 200]
```

## Lists and loops

```krc
# dialek: sungai-penuh
adot nilai = [80, 65, 90, 55, 75]
adot total = 0
ndok n dalon nilai {
    total = total + n
}
bniakan "Rata-rata: " + bagi(total, panjan(nilai))

adot tertinggi = nilai[0]
ndok n dalon nilai {
    kalo n lbih_gdiang tertinggi { tertinggi = n }
}
bniakan "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

If you need the position numbers, loop over `rentan(panjan(list))`:

```krc
# dialek: sungai-penuh
adot nama = ["Budi", "Sari", "Dewi"]
ndok i dalon rentan(panjan(nama)) {
    bniakan (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Lists inside lists

```krc
# dialek: sungai-penuh
adot papan = [[1, 2, 3], [4, 5, 6]]
bniakan papan[1][0]
papan[0][2] = 99
bniakan papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Careful: lists are shared, not copied

`adot b = a` does not make a copy; `a` and `b` point to the same list.

```krc
# dialek: sungai-penuh
adot a = [1, 2, 3]
adot b = a
b[0] = 100
bniakan a

adot c = a + []
c[0] = 5
bniakan a
bniakan c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` makes a new list, so that is how you copy.

## Summary

- `[a, b, c]` makes a list; `d[0]` gets the first item.
- `tambohkan`, `adea_dalon`, `tesusun`, `tabalik`, `panjan`.
- Positions start at 0.
- `adot b = a` shares the same list.

## Exercises

1. Make a list of five names and print each name with its number.
2. Make a list of numbers and print their sum and the smallest value.
3. Make a new list that holds the squares of 1 to 5.

Answers: [answers.md](answers.md#lesson-7). Continue to [Lesson 8](08-guno.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
