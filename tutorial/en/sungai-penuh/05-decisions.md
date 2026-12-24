# Lesson 5: Making decisions

A useful program can choose what to do. The Kerinci word for "if" is `kalo`, and for "otherwise" it is `laingnyo`.

```krc
# dialek: sungai-penuh
adot umur = 20
kalo umur lbih_gdiang 17 {
    bniakan "Sudah dewasa"
} laingnyo {
    bniakan "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

The part inside `{ }` only runs if the condition is true.

## Comparing

| Word | Symbol | Meaning |
|---|---|---|
| `samang_ntuk` | `==` | equal to |
| `idak_suman_ntuk` | `!=` | not equal to |
| `lbih_gdiang` | `>` | greater than |
| `lbih_nek` | `<` | less than |
| `lbih_gdiang_atau_suman_ntuk` | `>=` | greater than or equal to |
| `lbih_nek_atau_sumang_ntuk` | `<=` | less than or equal to |

The words and the symbols mean exactly the same thing, and they can be mixed. Use whichever you find more comfortable.

```krc
# dialek: sungai-penuh
bniakan 5 lbih_gdiang 3
bniakan 5 == 3
bniakan "a" samang_ntuk "a"
bniakan 4 idak_suman_ntuk 4
bniakan 3 lbih_nek_atau_sumang_ntuk 3
```

```hasil
bnia
salah
bnia
salah
bnia
```

The result of a comparison is `bnia` or `salah`.

Be careful: one `=` means **storing** into a barang, while two `==` (or the word `samang_ntuk`) means **comparing**.

## Many choices: `laingnyo kalo`

```krc
# dialek: sungai-penuh
adot nilai = 72
kalo nilai lbih_gdiang_atau_suman_ntuk 90 {
    bniakan "A"
} laingnyo kalo nilai lbih_gdiang_atau_suman_ntuk 80 {
    bniakan "B"
} laingnyo kalo nilai lbih_gdiang_atau_suman_ntuk 70 {
    bniakan "C"
} laingnyo {
    bniakan "D"
}
```

```hasil
C
```

The computer checks from the top and stops at the first condition that is true.

## Combining conditions: `ngan`, `atau`, `nio`

| Word | Meaning | True when... |
|---|---|---|
| `ngan` | and | both sides are true |
| `atau` | or | at least one side is true |
| `nio` | not | that side is false |

```krc
# dialek: sungai-penuh
adot umur = 25
adot punya_ktp = bnia

kalo umur lbih_gdiang_atau_suman_ntuk 17 ngan punya_ktp {
    bniakan "Boleh mendaftar"
}

kalo umur lbih_nek 17 atau nio punya_ktp {
    bniakan "Belum boleh"
} laingnyo {
    bniakan "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Values that count as false

In a condition, these values count as false: `salah`, `kuso`, `0`, `""` (empty text), `[]` (empty list) and `{}` (empty map). Every other value counts as true.

```krc
# dialek: sungai-penuh
kalo "" { bniakan "ada isi" } laingnyo { bniakan "teks kosong dianggap salah" }
kalo "halo" { bniakan "teks berisi dianggap benar" }
kalo 0 { bniakan "x" } laingnyo { bniakan "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Decisions inside decisions

```krc masukan=17
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = bulangan_buliak(tamokkan())
kalo umur lbih_gdiang_atau_suman_ntuk 17 {
    kalo umur lbih_gdiang_atau_suman_ntuk 60 {
        bniakan "Lansia"
    } laingnyo {
        bniakan "Dewasa"
    }
} laingnyo {
    bniakan "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Summary

- `kalo condition { ... } laingnyo { ... }`; use `laingnyo kalo` for extra choices.
- Comparisons: `samang_ntuk`, `idak_suman_ntuk`, `lbih_gdiang`, `lbih_nek`, `lbih_gdiang_atau_suman_ntuk`, `lbih_nek_atau_sumang_ntuk`.
- Combine conditions with `ngan`, `atau`, `nio`.

## Exercises

1. Ask for a number; print "genap" (even) or "ganjil" (odd) (hint: `%`).
2. Ask for an age; print "anak" (child, under 13), "remaja" (teenager, 13 to 17) or "dewasa" (adult).
3. Ask for three numbers and print the largest.

Answers: [answers.md](answers.md#lesson-5). Continue to [Lesson 6](06-loops.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
