# Lesson 8: Guno, making your own functions

When a piece of a program is used again and again, wrap it in a **guno** (a function), give it a name, and call it whenever you like.

```krc
# dialek: sungai-penuh
arti sapa(nama) {
    bniakan "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`arti sapa(nama) { ... }` creates a function named `sapa` ("greet") that takes one ingredient (a **parameter**) named `nama`. `sapa("Budi")` calls it.

## `balikkan`: returning a result

`balikkan` sends a value back to the caller and ends the function.

```krc
# dialek: sungai-penuh
arti kuadrat(x) {
    balikkan x * x
}

bniakan kuadrat(5)
adot hasil = kuadrat(3) + kuadrat(4)
bniakan hasil
```

```hasil
25
25
```

A function without `balikkan` gives `kuso`.

```krc
# dialek: sungai-penuh
arti diam() {
    adot x = 1
}
bniakan diam()
```

```hasil
kuso
```

## Several parameters

```krc
# dialek: sungai-penuh
arti luas_persegi_panjang(panjang_sisi, lebar) {
    balikkan panjang_sisi * lebar
}
bniakan luas_persegi_panjang(12, 5)
```

```hasil
60
```

The number of values given must equal the number of parameters:

```krc-error
# dialek: sungai-penuh
arti tambah_dua(a, b) { balikkan a + b }
bniakan tambah_dua(1)
```

```hasil
Kesalahan: Fugsi butuh 2 argumen, di bagih 1
```

## Decisions inside a function

```krc
# dialek: sungai-penuh
arti huruf_nilai(nilai) {
    kalo nilai lbih_gdiang_atau_suman_ntuk 90 { balikkan "A" }
    kalo nilai lbih_gdiang_atau_suman_ntuk 80 { balikkan "B" }
    kalo nilai lbih_gdiang_atau_suman_ntuk 70 { balikkan "C" }
    balikkan "D"
}

bniakan huruf_nilai(95)
bniakan huruf_nilai(72)
bniakan huruf_nilai(40)
```

```hasil
A
C
D
```

## Functions and lists

```krc
# dialek: sungai-penuh
arti rata_rata(daftar_nilai) {
    kalo panjan(daftar_nilai) samang_ntuk 0 { balikkan 0 }
    adot total = 0
    ndok n dalon daftar_nilai { total = total + n }
    balikkan bagi(total, panjan(daftar_nilai))
}

bniakan rata_rata([80, 70, 90])
bniakan rata_rata([])
```

```hasil
80
0
```

## Scope

A barang created **inside** a function lives only inside that function. A function can read and change barang from outside that were created earlier.

```krc
# dialek: sungai-penuh
adot hitungan = 0

arti tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
bniakan hitungan
```

```hasil
2
```

```krc-error
# dialek: sungai-penuh
arti buat() {
    adot rahasia = 42
}
buat()
bniakan rahasia
```

```hasil
Kesalahan: Namo long didefinisikan: rahasia
```

## A function calling itself (recursion)

A function may call itself, as long as there is a stopping point.

```krc
# dialek: sungai-penuh
arti faktorial(n) {
    kalo n lbih_nek_atau_sumang_ntuk 1 { balikkan 1 }
    balikkan n * faktorial(n - 1)
}

bniakan faktorial(5)
bniakan faktorial(10)
```

```hasil
120
3628800
```

Without a stopping point, the function calls itself forever, and KerinciLang stops it with an error message.

```krc-error
# dialek: sungai-penuh
arti tak_berhenti() {
    balikkan tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Di panggon fungsi teralu Daliang (lebih dari 400)
```

## Summary

- `arti name(parameters) { ... }` creates a function; `name(values)` calls it.
- `balikkan value` returns the result.
- A barang inside a function lives only inside it.
- A function may call itself (recursion) if it has a stopping point.

## Exercises

1. Make a function `genap(n)` that returns `bnia` if `n` is even.
2. Make a function `terbesar(list)` that returns the largest item.
3. Make a function `balik_kata(text)` that returns the text reversed, without using `tabalik` (hint: a loop).

Answers: [answers.md](answers.md#lesson-8). Continue to [Lesson 9](09-maps-and-pilih.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
