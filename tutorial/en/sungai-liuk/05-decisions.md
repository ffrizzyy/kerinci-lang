# Lesson 5: Making decisions

A useful program can choose what to do. The Kerinci word for "if" is `kalu`, and for "otherwise" it is `laing`.

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 20
kalu umur lebih_gedea_daripadu 17 {
    cetak "Sudah dewasa"
} laing {
    cetak "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

The part inside `{ }` only runs if the condition is true.

## Comparing

| Word | Symbol | Meaning |
|---|---|---|
| `samu_dengu` | `==` | equal to |
| `ideak_samu_dengu` | `!=` | not equal to |
| `lebih_gedea_daripadu` | `>` | greater than |
| `lebih_nik_daripadu` | `<` | less than |
| `lebih_gedea_atau_samu_dengu` | `>=` | greater than or equal to |
| `lebih_nik_atau_samu_dengu` | `<=` | less than or equal to |

The words and the symbols mean exactly the same thing, and they can be mixed. Use whichever you find more comfortable.

```krc
# dialek: sungai-liuk
cetak 5 lebih_gedea_daripadu 3
cetak 5 == 3
cetak "a" samu_dengu "a"
cetak 4 ideak_samu_dengu 4
cetak 3 lebih_nik_atau_samu_dengu 3
```

```hasil
betew
saloah
betew
saloah
betew
```

The result of a comparison is `betew` or `saloah`.

Be careful: one `=` means **storing** into a barang, while two `==` (or the word `samu_dengu`) means **comparing**.

## Many choices: `laing kalu`

```krc
# dialek: sungai-liuk
jeloehkan_variable nilai = 72
kalu nilai lebih_gedea_atau_samu_dengu 90 {
    cetak "A"
} laing kalu nilai lebih_gedea_atau_samu_dengu 80 {
    cetak "B"
} laing kalu nilai lebih_gedea_atau_samu_dengu 70 {
    cetak "C"
} laing {
    cetak "D"
}
```

```hasil
C
```

The computer checks from the top and stops at the first condition that is true.

## Combining conditions: `dengu`, `atu`, `ideak`

| Word | Meaning | True when... |
|---|---|---|
| `dengu` | and | both sides are true |
| `atu` | or | at least one side is true |
| `ideak` | not | that side is false |

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 25
jeloehkan_variable punya_ktp = betew

kalu umur lebih_gedea_atau_samu_dengu 17 dengu punya_ktp {
    cetak "Boleh mendaftar"
}

kalu umur lebih_nik_daripadu 17 atu ideak punya_ktp {
    cetak "Belum boleh"
} laing {
    cetak "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Values that count as false

In a condition, these values count as false: `saloah`, `kusaw`, `0`, `""` (empty text), `[]` (empty list) and `{}` (empty map). Every other value counts as true.

```krc
# dialek: sungai-liuk
kalu "" { cetak "ada isi" } laing { cetak "teks kosong dianggap salah" }
kalu "halo" { cetak "teks berisi dianggap benar" }
kalu 0 { cetak "x" } laing { cetak "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Decisions inside decisions

```krc masukan=17
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = bilangan_buloik(masukan())
kalu umur lebih_gedea_atau_samu_dengu 17 {
    kalu umur lebih_gedea_atau_samu_dengu 60 {
        cetak "Lansia"
    } laing {
        cetak "Dewasa"
    }
} laing {
    cetak "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Summary

- `kalu condition { ... } laing { ... }`; use `laing kalu` for extra choices.
- Comparisons: `samu_dengu`, `ideak_samu_dengu`, `lebih_gedea_daripadu`, `lebih_nik_daripadu`, `lebih_gedea_atau_samu_dengu`, `lebih_nik_atau_samu_dengu`.
- Combine conditions with `dengu`, `atu`, `ideak`.

## Exercises

1. Ask for a number; print "genap" (even) or "ganjil" (odd) (hint: `%`).
2. Ask for an age; print "anak" (child, under 13), "remaja" (teenager, 13 to 17) or "dewasa" (adult).
3. Ask for three numbers and print the largest.

Answers: [answers.md](answers.md#lesson-5). Continue to [Lesson 6](06-loops.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
