# Lesson 7: Lists

One barang can hold many values at once in a **list** (*daftar*).

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel", "jeruk"]
nyitek buah
nyitek panjau(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Getting an item

Every item has a position number, and the numbering **starts at 0**.

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel", "jeruk"]
nyitek buah[0]
nyitek buah[2]
```

```hasil
pisang
jeruk
```

The last item is at position `panjau(buah) - 1` ("buah" means fruit). A position outside the list is an error:

```krc-error
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel"]
nyitek buah[5]
```

```hasil
Kesalahan: Indeks kok luo jangkauan: 5 (panjau 2)
```

## Changing and adding

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel"]
buah[0] = "mangga"
tambeh_baluik(buah, "jeruk")
nyitek buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambeh_baluik(list, value)` adds the value at the **end** of the list and changes the list itself.

## List tools

| Write | What it does |
|---|---|
| `panjau(d)` | number of items |
| `tambeh_baluik(d, x)` | add `x` at the end (changes `d`) |
| `meriseuh(d, x)` | is `x` in `d`? (`betoi`/`salauh`) |
| `tesusang(d)` | a **sorted** copy (`d` is unchanged) |
| `tebaleuk(d)` | a **reversed** copy (`d` is unchanged) |
| `d1 + d2` | the two lists joined (a new list) |

```krc
# dialek: rawang
mendeklerasikan_ubeh angka = [5, 2, 9, 1]
nyitek tesusang(angka)
nyitek tebaleuk(angka)
nyitek angka
nyitek meriseuh(angka, 9)
nyitek meriseuh(angka, 7)
nyitek angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
betoi
salauh
[5, 2, 9, 1, 100, 200]
```

## Lists and loops

```krc
# dialek: rawang
mendeklerasikan_ubeh nilai = [80, 65, 90, 55, 75]
mendeklerasikan_ubeh total = 0
ndek n dali nilai {
    total = total + n
}
nyitek "Rata-rata: " + bagui(total, panjau(nilai))

mendeklerasikan_ubeh tertinggi = nilai[0]
ndek n dali nilai {
    kalew n lebuih_gedo_jangi tertinggi { tertinggi = n }
}
nyitek "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

If you need the position numbers, loop over `rentang(panjau(list))`:

```krc
# dialek: rawang
mendeklerasikan_ubeh nama = ["Budi", "Sari", "Dewi"]
ndek i dali rentang(panjau(nama)) {
    nyitek (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Lists inside lists

```krc
# dialek: rawang
mendeklerasikan_ubeh papan = [[1, 2, 3], [4, 5, 6]]
nyitek papan[1][0]
papan[0][2] = 99
nyitek papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Careful: lists are shared, not copied

`mendeklerasikan_ubeh b = a` does not make a copy; `a` and `b` point to the same list.

```krc
# dialek: rawang
mendeklerasikan_ubeh a = [1, 2, 3]
mendeklerasikan_ubeh b = a
b[0] = 100
nyitek a

mendeklerasikan_ubeh c = a + []
c[0] = 5
nyitek a
nyitek c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` makes a new list, so that is how you copy.

## Summary

- `[a, b, c]` makes a list; `d[0]` gets the first item.
- `tambeh_baluik`, `meriseuh`, `tesusang`, `tebaleuk`, `panjau`.
- Positions start at 0.
- `mendeklerasikan_ubeh b = a` shares the same list.

## Exercises

1. Make a list of five names and print each name with its number.
2. Make a list of numbers and print their sum and the smallest value.
3. Make a new list that holds the squares of 1 to 5.

Answers: [answers.md](answers.md#lesson-7). Continue to [Lesson 8](08-guno.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
