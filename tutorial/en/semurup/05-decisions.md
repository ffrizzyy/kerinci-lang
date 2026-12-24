# Lesson 5: Making decisions

A useful program can choose what to do. The Kerinci word for "if" is `kalu`, and for "otherwise" it is `nge_lain`.

```krc
# dialek: semurup
netapka_variabel umur = 20
kalu umur lebih_gedang_jak 17 {
    citak "Sudah dewasa"
} nge_lain {
    citak "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

The part inside `{ }` only runs if the condition is true.

## Comparing

| Word | Symbol | Meaning |
|---|---|---|
| `samu_nge` | `==` | equal to |
| `nyado_samu_nge` | `!=` | not equal to |
| `lebih_gedang_jak` | `>` | greater than |
| `lebih_kecik_jak` | `<` | less than |
| `lebih_gedang_atau_samu_nge` | `>=` | greater than or equal to |
| `lebih_kecik_atau_samu_nge` | `<=` | less than or equal to |

The words and the symbols mean exactly the same thing, and they can be mixed. Use whichever you find more comfortable.

```krc
# dialek: semurup
citak 5 lebih_gedang_jak 3
citak 5 == 3
citak "a" samu_nge "a"
citak 4 nyado_samu_nge 4
citak 3 lebih_kecik_atau_samu_nge 3
```

```hasil
betul
salah
betul
salah
betul
```

The result of a comparison is `betul` or `salah`.

Be careful: one `=` means **storing** into a barang, while two `==` (or the word `samu_nge`) means **comparing**.

## Many choices: `nge_lain kalu`

```krc
# dialek: semurup
netapka_variabel nilai = 72
kalu nilai lebih_gedang_atau_samu_nge 90 {
    citak "A"
} nge_lain kalu nilai lebih_gedang_atau_samu_nge 80 {
    citak "B"
} nge_lain kalu nilai lebih_gedang_atau_samu_nge 70 {
    citak "C"
} nge_lain {
    citak "D"
}
```

```hasil
C
```

The computer checks from the top and stops at the first condition that is true.

## Combining conditions: `dan`, `atau`, `idak`

| Word | Meaning | True when... |
|---|---|---|
| `dan` | and | both sides are true |
| `atau` | or | at least one side is true |
| `idak` | not | that side is false |

```krc
# dialek: semurup
netapka_variabel umur = 25
netapka_variabel punya_ktp = betul

kalu umur lebih_gedang_atau_samu_nge 17 dan punya_ktp {
    citak "Boleh mendaftar"
}

kalu umur lebih_kecik_jak 17 atau idak punya_ktp {
    citak "Belum boleh"
} nge_lain {
    citak "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Values that count as false

In a condition, these values count as false: `salah`, `kosong`, `0`, `""` (empty text), `[]` (empty list) and `{}` (empty map). Every other value counts as true.

```krc
# dialek: semurup
kalu "" { citak "ada isi" } nge_lain { citak "teks kosong dianggap salah" }
kalu "halo" { citak "teks berisi dianggap benar" }
kalu 0 { citak "x" } nge_lain { citak "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Decisions inside decisions

```krc masukan=17
# dialek: semurup
citak "Umur?"
netapka_variabel umur = bilangan_bulat(masukka())
kalu umur lebih_gedang_atau_samu_nge 17 {
    kalu umur lebih_gedang_atau_samu_nge 60 {
        citak "Lansia"
    } nge_lain {
        citak "Dewasa"
    }
} nge_lain {
    citak "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Summary

- `kalu condition { ... } nge_lain { ... }`; use `nge_lain kalu` for extra choices.
- Comparisons: `samu_nge`, `nyado_samu_nge`, `lebih_gedang_jak`, `lebih_kecik_jak`, `lebih_gedang_atau_samu_nge`, `lebih_kecik_atau_samu_nge`.
- Combine conditions with `dan`, `atau`, `idak`.

## Exercises

1. Ask for a number; print "genap" (even) or "ganjil" (odd) (hint: `%`).
2. Ask for an age; print "anak" (child, under 13), "remaja" (teenager, 13 to 17) or "dewasa" (adult).
3. Ask for three numbers and print the largest.

Answers: [answers.md](answers.md#lesson-5). Continue to [Lesson 6](06-loops.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
