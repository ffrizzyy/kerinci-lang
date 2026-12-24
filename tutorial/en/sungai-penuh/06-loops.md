# Lesson 6: Repeating

Computers are best at doing the same thing many times without getting bored.

## `salamo`: repeat while a condition is true

```krc
# dialek: sungai-penuh
adot i = 1
salamo i lbih_nek_atau_sumang_ntuk 5 {
    bniakan i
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

`salamo` checks the condition. If it is true, the body `{ }` runs, and then the condition is checked again. If you forget to change `i`, the loop never ends!

## `ndok ... dalon`: for every item

`ndok x dalon something { ... }` runs the body `{ }` once for every item. `dalon` means "in".

```krc
# dialek: sungai-penuh
ndok buah dalon ["pisang", "apel", "jeruk"] {
    bniakan "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Text can also be repeated letter by letter:

```krc
# dialek: sungai-penuh
ndok huruf dalon "kerinci" {
    bniakan huruf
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

## `rentan`: counting

`rentan` makes a list of numbers, and it goes very well with `ndok`.

| Write | Result |
|---|---|
| `rentan(5)` | `[0, 1, 2, 3, 4]` |
| `rentan(2, 6)` | `[2, 3, 4, 5]` |
| `rentan(0, 10, 3)` | `[0, 3, 6, 9]` |

Notice: the last number is **not** included. `rentan(5)` starts at 0 and stops before 5.

```krc
# dialek: sungai-penuh
ndok i dalon rentan(1, 6) {
    bniakan "Hitungan " + i
}
bniakan rentan(0, 10, 3)
bniakan rentan(5, 0, 0 - 1)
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

## `ntai` and `lanjauk`

- `ntai` stops the loop right now.
- `lanjauk` skips the rest of the body and goes straight to the next round.

```krc
# dialek: sungai-penuh
ndok i dalon rentan(1, 11) {
    kalo i % 2 samang_ntuk 0 { lanjauk }
    kalo i lbih_gdiang 7 { ntai }
    bniakan i
}
```

```hasil
1
3
5
7
```

This prints the odd numbers and stops once it passes 7.

> Be careful with `lanjauk` inside `salamo`: if the line `i = i + 1` comes **after** `lanjauk`, it gets skipped and the loop never ends. Put the increment at the start of the body.

## Loops inside loops

```krc
# dialek: sungai-penuh
ndok baris dalon rentan(1, 4) {
    adot garis = ""
    ndok kolom dalon rentan(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    bniakan garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Examples: adding up and guessing

```krc
# dialek: sungai-penuh
adot total = 0
ndok angka dalon rentan(1, 101) {
    total = total + angka
}
bniakan "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: sungai-penuh
adot_konstanta rahasia = 77
adot tebakan = 0
adot percobaan = 0
salamo tebakan idak_suman_ntuk rahasia {
    bniakan "Tebak angka (1-100):"
    tebakan = bulangan_buliak(tamokkan())
    percobaan = percobaan + 1
    kalo tebakan lbih_nek rahasia {
        bniakan "Terlalu kecil"
    } laingnyo kalo tebakan lbih_gdiang rahasia {
        bniakan "Terlalu besar"
    }
}
bniakan "Benar! Percobaan: " + percobaan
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

- `salamo condition { }` repeats while the condition is true.
- `ndok x dalon list { }` repeats for every item.
- `rentan(a, b)` gives the numbers from a up to (not including) b.
- `ntai` stops; `lanjauk` jumps to the next round.

## Exercises

1. Print the numbers 10 down to 1 (a countdown).
2. Print the 7 times table, from 7 x 1 to 7 x 10.
3. Add up all the even numbers from 1 to 50.

Answers: [answers.md](answers.md#lesson-6). Continue to [Lesson 7](07-lists.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
