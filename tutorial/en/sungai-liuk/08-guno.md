# Lesson 8: Guno, making your own functions

When a piece of a program is used again and again, wrap it in a **guno** (a function), give it a name, and call it whenever you like.

```krc
# dialek: sungai-liuk
jeloeh sapa(nama) {
    cetak "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`jeloeh sapa(nama) { ... }` creates a function named `sapa` ("greet") that takes one ingredient (a **parameter**) named `nama`. `sapa("Budi")` calls it.

## `baloik`: returning a result

`baloik` sends a value back to the caller and ends the function.

```krc
# dialek: sungai-liuk
jeloeh kuadrat(x) {
    baloik x * x
}

cetak kuadrat(5)
jeloehkan_variable hasil = kuadrat(3) + kuadrat(4)
cetak hasil
```

```hasil
25
25
```

A function without `baloik` gives `kusaw`.

```krc
# dialek: sungai-liuk
jeloeh diam() {
    jeloehkan_variable x = 1
}
cetak diam()
```

```hasil
kusaw
```

## Several parameters

```krc
# dialek: sungai-liuk
jeloeh luas_persegi_panjang(panjang_sisi, lebar) {
    baloik panjang_sisi * lebar
}
cetak luas_persegi_panjang(12, 5)
```

```hasil
60
```

The number of values given must equal the number of parameters:

```krc-error
# dialek: sungai-liuk
jeloeh tambah_dua(a, b) { baloik a + b }
cetak tambah_dua(1)
```

```hasil
Kesalahan: Fungsi butuh 2 argument, dibagoih 1
```

## Decisions inside a function

```krc
# dialek: sungai-liuk
jeloeh huruf_nilai(nilai) {
    kalu nilai lebih_gedea_atau_samu_dengu 90 { baloik "A" }
    kalu nilai lebih_gedea_atau_samu_dengu 80 { baloik "B" }
    kalu nilai lebih_gedea_atau_samu_dengu 70 { baloik "C" }
    baloik "D"
}

cetak huruf_nilai(95)
cetak huruf_nilai(72)
cetak huruf_nilai(40)
```

```hasil
A
C
D
```

## Functions and lists

```krc
# dialek: sungai-liuk
jeloeh rata_rata(daftar_nilai) {
    kalu panjong(daftar_nilai) samu_dengu 0 { baloik 0 }
    jeloehkan_variable total = 0
    untuk n dalong daftar_nilai { total = total + n }
    baloik bagi(total, panjong(daftar_nilai))
}

cetak rata_rata([80, 70, 90])
cetak rata_rata([])
```

```hasil
80
0
```

## Scope

A barang created **inside** a function lives only inside that function. A function can read and change barang from outside that were created earlier.

```krc
# dialek: sungai-liuk
jeloehkan_variable hitungan = 0

jeloeh tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
cetak hitungan
```

```hasil
2
```

```krc-error
# dialek: sungai-liuk
jeloeh buat() {
    jeloehkan_variable rahasia = 42
}
buat()
cetak rahasia
```

```hasil
Kesalahan: Namu lau dijeloahkan: rahasia
```

## A function calling itself (recursion)

A function may call itself, as long as there is a stopping point.

```krc
# dialek: sungai-liuk
jeloeh faktorial(n) {
    kalu n lebih_nik_atau_samu_dengu 1 { baloik 1 }
    baloik n * faktorial(n - 1)
}

cetak faktorial(5)
cetak faktorial(10)
```

```hasil
120
3628800
```

Without a stopping point, the function calls itself forever, and KerinciLang stops it with an error message.

```krc-error
# dialek: sungai-liuk
jeloeh tak_berhenti() {
    baloik tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Panggilan fungsi terlalu dalong (leboih dari 400)
```

## Summary

- `jeloeh name(parameters) { ... }` creates a function; `name(values)` calls it.
- `baloik value` returns the result.
- A barang inside a function lives only inside it.
- A function may call itself (recursion) if it has a stopping point.

## Exercises

1. Make a function `genap(n)` that returns `betew` if `n` is even.
2. Make a function `terbesar(list)` that returns the largest item.
3. Make a function `balik_kata(text)` that returns the text reversed, without using `tebaloik` (hint: a loop).

Answers: [answers.md](answers.md#lesson-8). Continue to [Lesson 9](09-maps-and-pilih.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
