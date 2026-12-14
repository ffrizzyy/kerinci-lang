# Lesson 5: Making decisions

A useful program can choose what to do. The Kerinci word for "if" is `kalew`, and for "otherwise" it is `anu_laing`.

```krc
# dialek: rawang
mendeklerasikan_ubeh umur = 20
kalew umur lebuih_gedo_jangi 17 {
    nyitek "Sudah dewasa"
} anu_laing {
    nyitek "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

The part inside `{ }` only runs if the condition is true.

## Comparing

| Word | Symbol | Meaning |
|---|---|---|
| `samiw_janggi` | `==` | equal to |
| `idok_samiw_jangi` | `!=` | not equal to |
| `lebuih_gedo_jangi` | `>` | greater than |
| `lebuih_nek_jangi` | `<` | less than |
| `lebuih_gedo_atau_samiu_jangi` | `>=` | greater than or equal to |
| `lebuih_nek_atau_samiu_jangi` | `<=` | less than or equal to |

The words and the symbols mean exactly the same thing, and they can be mixed. Use whichever you find more comfortable.

```krc
# dialek: rawang
nyitek 5 lebuih_gedo_jangi 3
nyitek 5 == 3
nyitek "a" samiw_janggi "a"
nyitek 4 idok_samiw_jangi 4
nyitek 3 lebuih_nek_atau_samiu_jangi 3
```

```hasil
betoi
salauh
betoi
salauh
betoi
```

The result of a comparison is `betoi` or `salauh`.

Be careful: one `=` means **storing** into a barang, while two `==` (or the word `samiw_janggi`) means **comparing**.

## Many choices: `anu_laing kalew`

```krc
# dialek: rawang
mendeklerasikan_ubeh nilai = 72
kalew nilai lebuih_gedo_atau_samiu_jangi 90 {
    nyitek "A"
} anu_laing kalew nilai lebuih_gedo_atau_samiu_jangi 80 {
    nyitek "B"
} anu_laing kalew nilai lebuih_gedo_atau_samiu_jangi 70 {
    nyitek "C"
} anu_laing {
    nyitek "D"
}
```

```hasil
C
```

The computer checks from the top and stops at the first condition that is true.

## Combining conditions: `jangi`, `atau`, `idok`

| Word | Meaning | True when... |
|---|---|---|
| `jangi` | and | both sides are true |
| `atau` | or | at least one side is true |
| `idok` | not | that side is false |

```krc
# dialek: rawang
mendeklerasikan_ubeh umur = 25
mendeklerasikan_ubeh punya_ktp = betoi

kalew umur lebuih_gedo_atau_samiu_jangi 17 jangi punya_ktp {
    nyitek "Boleh mendaftar"
}

kalew umur lebuih_nek_jangi 17 atau idok punya_ktp {
    nyitek "Belum boleh"
} anu_laing {
    nyitek "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Values that count as false

In a condition, these values count as false: `salauh`, `kusau`, `0`, `""` (empty text), `[]` (empty list) and `{}` (empty map). Every other value counts as true.

```krc
# dialek: rawang
kalew "" { nyitek "ada isi" } anu_laing { nyitek "teks kosong dianggap salah" }
kalew "halo" { nyitek "teks berisi dianggap benar" }
kalew 0 { nyitek "x" } anu_laing { nyitek "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Decisions inside decisions

```krc masukan=17
# dialek: rawang
nyitek "Umur?"
mendeklerasikan_ubeh umur = bilange_bulauk(tamek())
kalew umur lebuih_gedo_atau_samiu_jangi 17 {
    kalew umur lebuih_gedo_atau_samiu_jangi 60 {
        nyitek "Lansia"
    } anu_laing {
        nyitek "Dewasa"
    }
} anu_laing {
    nyitek "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Summary

- `kalew condition { ... } anu_laing { ... }`; use `anu_laing kalew` for extra choices.
- Comparisons: `samiw_janggi`, `idok_samiw_jangi`, `lebuih_gedo_jangi`, `lebuih_nek_jangi`, `lebuih_gedo_atau_samiu_jangi`, `lebuih_nek_atau_samiu_jangi`.
- Combine conditions with `jangi`, `atau`, `idok`.

## Exercises

1. Ask for a number; print "genap" (even) or "ganjil" (odd) (hint: `%`).
2. Ask for an age; print "anak" (child, under 13), "remaja" (teenager, 13 to 17) or "dewasa" (adult).
3. Ask for three numbers and print the largest.

Answers: [answers.md](answers.md#lesson-5). Continue to [Lesson 6](06-loops.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
