# Lesson 8: Guno, making your own functions

When a piece of a program is used again and again, wrap it in a **guno** (a function), give it a name, and call it whenever you like.

```krc
# dialek: semurup
jlehka sapa(nama) {
    citak "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`jlehka sapa(nama) { ... }` creates a function named `sapa` ("greet") that takes one ingredient (a **parameter**) named `nama`. `sapa("Budi")` calls it.

## `balikka`: returning a result

`balikka` sends a value back to the caller and ends the function.

```krc
# dialek: semurup
jlehka kuadrat(x) {
    balikka x * x
}

citak kuadrat(5)
netapka_variabel hasil = kuadrat(3) + kuadrat(4)
citak hasil
```

```hasil
25
25
```

A function without `balikka` gives `kosong`.

```krc
# dialek: semurup
jlehka diam() {
    netapka_variabel x = 1
}
citak diam()
```

```hasil
kosong
```

## Several parameters

```krc
# dialek: semurup
jlehka luas_persegi_panjang(panjang_sisi, lebar) {
    balikka panjang_sisi * lebar
}
citak luas_persegi_panjang(12, 5)
```

```hasil
60
```

The number of values given must equal the number of parameters:

```krc-error
# dialek: semurup
jlehka tambah_dua(a, b) { balikka a + b }
citak tambah_dua(1)
```

```hasil
Kesalahan: Pungsi butuh 2 pendapat. Dibagik 1
```

## Decisions inside a function

```krc
# dialek: semurup
jlehka huruf_nilai(nilai) {
    kalu nilai lebih_gedang_atau_samu_nge 90 { balikka "A" }
    kalu nilai lebih_gedang_atau_samu_nge 80 { balikka "B" }
    kalu nilai lebih_gedang_atau_samu_nge 70 { balikka "C" }
    balikka "D"
}

citak huruf_nilai(95)
citak huruf_nilai(72)
citak huruf_nilai(40)
```

```hasil
A
C
D
```

## Functions and lists

```krc
# dialek: semurup
jlehka rata_rata(daftar_nilai) {
    kalu panjang(daftar_nilai) samu_nge 0 { balikka 0 }
    netapka_variabel total = 0
    ntuk n dalom daftar_nilai { total = total + n }
    balikka bagi(total, panjang(daftar_nilai))
}

citak rata_rata([80, 70, 90])
citak rata_rata([])
```

```hasil
80
0
```

## Scope

A barang created **inside** a function lives only inside that function. A function can read and change barang from outside that were created earlier.

```krc
# dialek: semurup
netapka_variabel hitungan = 0

jlehka tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
citak hitungan
```

```hasil
2
```

```krc-error
# dialek: semurup
jlehka buat() {
    netapka_variabel rahasia = 42
}
buat()
citak rahasia
```

```hasil
Kesalahan: Gela lun didefinisi: rahasia
```

## A function calling itself (recursion)

A function may call itself, as long as there is a stopping point.

```krc
# dialek: semurup
jlehka faktorial(n) {
    kalu n lebih_kecik_atau_samu_nge 1 { balikka 1 }
    balikka n * faktorial(n - 1)
}

citak faktorial(5)
citak faktorial(10)
```

```hasil
120
3628800
```

Without a stopping point, the function calls itself forever, and KerinciLang stops it with an error message.

```krc-error
# dialek: semurup
jlehka tak_berhenti() {
    balikka tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Panggilan pungsi tlalu dalam (lebih jak 400)
```

## Summary

- `jlehka name(parameters) { ... }` creates a function; `name(values)` calls it.
- `balikka value` returns the result.
- A barang inside a function lives only inside it.
- A function may call itself (recursion) if it has a stopping point.

## Exercises

1. Make a function `genap(n)` that returns `betul` if `n` is even.
2. Make a function `terbesar(list)` that returns the largest item.
3. Make a function `balik_kata(text)` that returns the text reversed, without using `tebalik` (hint: a loop).

Answers: [answers.md](answers.md#lesson-8). Continue to [Lesson 9](09-maps-and-pilih.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
