# Lesson 6: Repeating

Computers are best at doing the same thing many times without getting bored.

## `selamu`: repeat while a condition is true

```krc
# dialek: sungai-liuk
jeloehkan_variable i = 1
selamu i lebih_nik_atau_samu_dengu 5 {
    cetak i
    i = i + 1
}
```

```hasil
1
2
3
4
5
```

`selamu` checks the condition. If it is true, the body `{ }` runs, and then the condition is checked again. If you forget to change `i`, the loop never ends!

## `untuk ... dalong`: for every item

`untuk x dalong something { ... }` runs the body `{ }` once for every item. `dalong` means "in".

```krc
# dialek: sungai-liuk
untuk buah dalong ["pisang", "apel", "jeruk"] {
    cetak "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Text can also be repeated letter by letter:

```krc
# dialek: sungai-liuk
untuk huruf dalong "kerinci" {
    cetak huruf
}
```

```hasil
k
e
r
i
n
c
i
```

## `jarak`: counting

`jarak` makes a list of numbers, and it goes very well with `untuk`.

| Write | Result |
|---|---|
| `jarak(5)` | `[0, 1, 2, 3, 4]` |
| `jarak(2, 6)` | `[2, 3, 4, 5]` |
| `jarak(0, 10, 3)` | `[0, 3, 6, 9]` |

Notice: the last number is **not** included. `jarak(5)` starts at 0 and stops before 5.

```krc
# dialek: sungai-liuk
untuk i dalong jarak(1, 6) {
    cetak "Hitungan " + i
}
cetak jarak(0, 10, 3)
cetak jarak(5, 0, 0 - 1)
```

```hasil
Hitungan 1
Hitungan 2
Hitungan 3
Hitungan 4
Hitungan 5
[0, 3, 6, 9]
[5, 4, 3, 2, 1]
```

## `sudeah` and `lanjut`

- `sudeah` stops the loop right now.
- `lanjut` skips the rest of the body and goes straight to the next round.

```krc
# dialek: sungai-liuk
untuk i dalong jarak(1, 11) {
    kalu i % 2 samu_dengu 0 { lanjut }
    kalu i lebih_gedea_daripadu 7 { sudeah }
    cetak i
}
```

```hasil
1
3
5
7
```

This prints the odd numbers and stops once it passes 7.

> Be careful with `lanjut` inside `selamu`: if the line `i = i + 1` comes **after** `lanjut`, it gets skipped and the loop never ends. Put the increment at the start of the body.

## Loops inside loops

```krc
# dialek: sungai-liuk
untuk baris dalong jarak(1, 4) {
    jeloehkan_variable garis = ""
    untuk kolom dalong jarak(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    cetak garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Examples: adding up and guessing

```krc
# dialek: sungai-liuk
jeloehkan_variable total = 0
untuk angka dalong jarak(1, 101) {
    total = total + angka
}
cetak "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: sungai-liuk
jeloehkan_konstan rahasia = 77
jeloehkan_variable tebakan = 0
jeloehkan_variable percobaan = 0
selamu tebakan ideak_samu_dengu rahasia {
    cetak "Tebak angka (1-100):"
    tebakan = bilangan_buloik(masukan())
    percobaan = percobaan + 1
    kalu tebakan lebih_nik_daripadu rahasia {
        cetak "Terlalu kecil"
    } laing kalu tebakan lebih_gedea_daripadu rahasia {
        cetak "Terlalu besar"
    }
}
cetak "Benar! Percobaan: " + percobaan
```

```hasil
Tebak angka (1-100):
Terlalu kecil
Tebak angka (1-100):
Terlalu besar
Tebak angka (1-100):
Benar! Percobaan: 3
```

## Summary

- `selamu condition { }` repeats while the condition is true.
- `untuk x dalong list { }` repeats for every item.
- `jarak(a, b)` gives the numbers from a up to (not including) b.
- `sudeah` stops; `lanjut` jumps to the next round.

## Exercises

1. Print the numbers 10 down to 1 (a countdown).
2. Print the 7 times table, from 7 x 1 to 7 x 10.
3. Add up all the even numbers from 1 to 50.

Answers: [answers.md](answers.md#lesson-6). Continue to [Lesson 7](07-lists.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
