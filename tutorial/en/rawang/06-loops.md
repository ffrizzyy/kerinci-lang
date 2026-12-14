# Lesson 6: Repeating

Computers are best at doing the same thing many times without getting bored.

## `bape_lamiw`: repeat while a condition is true

```krc
# dialek: rawang
mendeklerasikan_ubeh i = 1
bape_lamiw i lebuih_nek_atau_samiu_jangi 5 {
    nyitek i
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

`bape_lamiw` checks the condition. If it is true, the body `{ }` runs, and then the condition is checked again. If you forget to change `i`, the loop never ends!

## `ndek ... dali`: for every item

`ndek x dali something { ... }` runs the body `{ }` once for every item. `dali` means "in".

```krc
# dialek: rawang
ndek buah dali ["pisang", "apel", "jeruk"] {
    nyitek "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Text can also be repeated letter by letter:

```krc
# dialek: rawang
ndek huruf dali "kerinci" {
    nyitek huruf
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

## `rentang`: counting

`rentang` makes a list of numbers, and it goes very well with `ndek`.

| Write | Result |
|---|---|
| `rentang(5)` | `[0, 1, 2, 3, 4]` |
| `rentang(2, 6)` | `[2, 3, 4, 5]` |
| `rentang(0, 10, 3)` | `[0, 3, 6, 9]` |

Notice: the last number is **not** included. `rentang(5)` starts at 0 and stops before 5.

```krc
# dialek: rawang
ndek i dali rentang(1, 6) {
    nyitek "Hitungan " + i
}
nyitek rentang(0, 10, 3)
nyitek rentang(5, 0, 0 - 1)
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

## `nto` and `terauh`

- `nto` stops the loop right now.
- `terauh` skips the rest of the body and goes straight to the next round.

```krc
# dialek: rawang
ndek i dali rentang(1, 11) {
    kalew i % 2 samiw_janggi 0 { terauh }
    kalew i lebuih_gedo_jangi 7 { nto }
    nyitek i
}
```

```hasil
1
3
5
7
```

This prints the odd numbers and stops once it passes 7.

> Be careful with `terauh` inside `bape_lamiw`: if the line `i = i + 1` comes **after** `terauh`, it gets skipped and the loop never ends. Put the increment at the start of the body.

## Loops inside loops

```krc
# dialek: rawang
ndek baris dali rentang(1, 4) {
    mendeklerasikan_ubeh garis = ""
    ndek kolom dali rentang(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    nyitek garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Examples: adding up and guessing

```krc
# dialek: rawang
mendeklerasikan_ubeh total = 0
ndek angka dali rentang(1, 101) {
    total = total + angka
}
nyitek "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: rawang
mendeklerasikan_konstanta rahasia = 77
mendeklerasikan_ubeh tebakan = 0
mendeklerasikan_ubeh percobaan = 0
bape_lamiw tebakan idok_samiw_jangi rahasia {
    nyitek "Tebak angka (1-100):"
    tebakan = bilange_bulauk(tamek())
    percobaan = percobaan + 1
    kalew tebakan lebuih_nek_jangi rahasia {
        nyitek "Terlalu kecil"
    } anu_laing kalew tebakan lebuih_gedo_jangi rahasia {
        nyitek "Terlalu besar"
    }
}
nyitek "Benar! Percobaan: " + percobaan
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

- `bape_lamiw condition { }` repeats while the condition is true.
- `ndek x dali list { }` repeats for every item.
- `rentang(a, b)` gives the numbers from a up to (not including) b.
- `nto` stops; `terauh` jumps to the next round.

## Exercises

1. Print the numbers 10 down to 1 (a countdown).
2. Print the 7 times table, from 7 x 1 to 7 x 10.
3. Add up all the even numbers from 1 to 50.

Answers: [answers.md](answers.md#lesson-6). Continue to [Lesson 7](07-lists.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
