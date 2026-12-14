# Lesson 8: Guno, making your own functions

When a piece of a program is used again and again, wrap it in a **guno** (a function), give it a name, and call it whenever you like.

```krc
# dialek: rawang
artui sapa(nama) {
    nyitek "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`artui sapa(nama) { ... }` creates a function named `sapa` ("greet") that takes one ingredient (a **parameter**) named `nama`. `sapa("Budi")` calls it.

## `bageuh_baluik`: returning a result

`bageuh_baluik` sends a value back to the caller and ends the function.

```krc
# dialek: rawang
artui kuadrat(x) {
    bageuh_baluik x * x
}

nyitek kuadrat(5)
mendeklerasikan_ubeh hasil = kuadrat(3) + kuadrat(4)
nyitek hasil
```

```hasil
25
25
```

A function without `bageuh_baluik` gives `kusau`.

```krc
# dialek: rawang
artui diam() {
    mendeklerasikan_ubeh x = 1
}
nyitek diam()
```

```hasil
kusau
```

## Several parameters

```krc
# dialek: rawang
artui luas_persegi_panjang(panjang_sisi, lebar) {
    bageuh_baluik panjang_sisi * lebar
}
nyitek luas_persegi_panjang(12, 5)
```

```hasil
60
```

The number of values given must equal the number of parameters:

```krc-error
# dialek: rawang
artui tambah_dua(a, b) { bageuh_baluik a + b }
nyitek tambah_dua(1)
```

```hasil
Kesalahan: Fungsui butiuh 2 argument fungsui 1
```

## Decisions inside a function

```krc
# dialek: rawang
artui huruf_nilai(nilai) {
    kalew nilai lebuih_gedo_atau_samiu_jangi 90 { bageuh_baluik "A" }
    kalew nilai lebuih_gedo_atau_samiu_jangi 80 { bageuh_baluik "B" }
    kalew nilai lebuih_gedo_atau_samiu_jangi 70 { bageuh_baluik "C" }
    bageuh_baluik "D"
}

nyitek huruf_nilai(95)
nyitek huruf_nilai(72)
nyitek huruf_nilai(40)
```

```hasil
A
C
D
```

## Functions and lists

```krc
# dialek: rawang
artui rata_rata(daftar_nilai) {
    kalew panjau(daftar_nilai) samiw_janggi 0 { bageuh_baluik 0 }
    mendeklerasikan_ubeh total = 0
    ndek n dali daftar_nilai { total = total + n }
    bageuh_baluik bagui(total, panjau(daftar_nilai))
}

nyitek rata_rata([80, 70, 90])
nyitek rata_rata([])
```

```hasil
80
0
```

## Scope

A barang created **inside** a function lives only inside that function. A function can read and change barang from outside that were created earlier.

```krc
# dialek: rawang
mendeklerasikan_ubeh hitungan = 0

artui tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
nyitek hitungan
```

```hasil
2
```

```krc-error
# dialek: rawang
artui buat() {
    mendeklerasikan_ubeh rahasia = 42
}
buat()
nyitek rahasia
```

```hasil
Kesalahan: Siduik ado namiu rahasia
```

## A function calling itself (recursion)

A function may call itself, as long as there is a stopping point.

```krc
# dialek: rawang
artui faktorial(n) {
    kalew n lebuih_nek_atau_samiu_jangi 1 { bageuh_baluik 1 }
    bageuh_baluik n * faktorial(n - 1)
}

nyitek faktorial(5)
nyitek faktorial(10)
```

```hasil
120
3628800
```

Without a stopping point, the function calls itself forever, and KerinciLang stops it with an error message.

```krc-error
# dialek: rawang
artui tak_berhenti() {
    bageuh_baluik tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Panggile fungsui dalo niau (lebeuh darui 400)
```

## Summary

- `artui name(parameters) { ... }` creates a function; `name(values)` calls it.
- `bageuh_baluik value` returns the result.
- A barang inside a function lives only inside it.
- A function may call itself (recursion) if it has a stopping point.

## Exercises

1. Make a function `genap(n)` that returns `betoi` if `n` is even.
2. Make a function `terbesar(list)` that returns the largest item.
3. Make a function `balik_kata(text)` that returns the text reversed, without using `tebaleuk` (hint: a loop).

Answers: [answers.md](answers.md#lesson-8). Continue to [Lesson 9](09-maps-and-pilih.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
