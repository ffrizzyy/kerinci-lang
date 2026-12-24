# Lesson 6: Repeating

Computers are best at doing the same thing many times without getting bored.

## `selamu`: repeat while a condition is true

```krc
# dialek: semurup
netapka_variabel i = 1
selamu i lebih_kecik_atau_samu_nge 5 {
    citak i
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

## `ntuk ... dalom`: for every item

`ntuk x dalom something { ... }` runs the body `{ }` once for every item. `dalom` means "in".

```krc
# dialek: semurup
ntuk buah dalom ["pisang", "apel", "jeruk"] {
    citak "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Text can also be repeated letter by letter:

```krc
# dialek: semurup
ntuk huruf dalom "kerinci" {
    citak huruf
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

`rentang` makes a list of numbers, and it goes very well with `ntuk`.

| Write | Result |
|---|---|
| `rentang(5)` | `[0, 1, 2, 3, 4]` |
| `rentang(2, 6)` | `[2, 3, 4, 5]` |
| `rentang(0, 10, 3)` | `[0, 3, 6, 9]` |

Notice: the last number is **not** included. `rentang(5)` starts at 0 and stops before 5.

```krc
# dialek: semurup
ntuk i dalom rentang(1, 6) {
    citak "Hitungan " + i
}
citak rentang(0, 10, 3)
citak rentang(5, 0, 0 - 1)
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

## `benti` and `lanjutka`

- `benti` stops the loop right now.
- `lanjutka` skips the rest of the body and goes straight to the next round.

```krc
# dialek: semurup
ntuk i dalom rentang(1, 11) {
    kalu i % 2 samu_nge 0 { lanjutka }
    kalu i lebih_gedang_jak 7 { benti }
    citak i
}
```

```hasil
1
3
5
7
```

This prints the odd numbers and stops once it passes 7.

> Be careful with `lanjutka` inside `selamu`: if the line `i = i + 1` comes **after** `lanjutka`, it gets skipped and the loop never ends. Put the increment at the start of the body.

## Loops inside loops

```krc
# dialek: semurup
ntuk baris dalom rentang(1, 4) {
    netapka_variabel garis = ""
    ntuk kolom dalom rentang(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    citak garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Examples: adding up and guessing

```krc
# dialek: semurup
netapka_variabel total = 0
ntuk angka dalom rentang(1, 101) {
    total = total + angka
}
citak "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: semurup
netapka_nilai_konstan rahasia = 77
netapka_variabel tebakan = 0
netapka_variabel percobaan = 0
selamu tebakan nyado_samu_nge rahasia {
    citak "Tebak angka (1-100):"
    tebakan = bilangan_bulat(masukka())
    percobaan = percobaan + 1
    kalu tebakan lebih_kecik_jak rahasia {
        citak "Terlalu kecil"
    } nge_lain kalu tebakan lebih_gedang_jak rahasia {
        citak "Terlalu besar"
    }
}
citak "Benar! Percobaan: " + percobaan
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
- `ntuk x dalom list { }` repeats for every item.
- `rentang(a, b)` gives the numbers from a up to (not including) b.
- `benti` stops; `lanjutka` jumps to the next round.

## Exercises

1. Print the numbers 10 down to 1 (a countdown).
2. Print the 7 times table, from 7 x 1 to 7 x 10.
3. Add up all the even numbers from 1 to 50.

Answers: [answers.md](answers.md#lesson-6). Continue to [Lesson 7](07-lists.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
