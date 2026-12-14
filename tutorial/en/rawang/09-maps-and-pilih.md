# Lesson 9: Maps and pilih

## Maps: pairs of keys and values

A **map** (*peta*) stores pairs: every value has a **key** (a name) for finding it. Where a list is searched by number, a map is searched by name.

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80, "Sari": 92}
nyitek siswa
nyitek siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Changing and adding

Writing to an existing key replaces its value; a new key is added.

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
nyitek siswa
nyitek panjau(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Keys may be text or whole numbers. Values may be anything, even a list or another map.

## Checking for a key

Getting a key that does not exist is an error, so check first with `meriseuh`.

```krc-error
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80}
nyitek siswa["Andi"]
```

```hasil
Kesalahan: Kuncui sduik besubeuk: "Andi"
```

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80}
kalew meriseuh(siswa, "Andi") {
    nyitek siswa["Andi"]
} anu_laing {
    nyitek "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Seeing everything

`ndek` on a map gives the **keys**, in the order they were written.

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
ndek nama dali siswa {
    nyitek nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Example: counting words

```krc
# dialek: rawang
mendeklerasikan_ubeh kalimat = "kalu kalu lain kalu lain"
mendeklerasikan_ubeh jumlah = {}
ndek kata dali pecauh(kalimat) {
    kalew meriseuh(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } anu_laing {
        jumlah[kata] = 1
    }
}
nyitek jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Maps inside maps

```krc
# dialek: rawang
mendeklerasikan_ubeh murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambeh_baluik(murid["nilai"], 100)
nyitek murid
nyitek murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `cuceukkan`: choosing one out of many

When one value is compared with many possibilities, `cuceukkan` is tidier than a long chain of `anu_laing kalew`.

```krc
# dialek: rawang
mendeklerasikan_ubeh hari = 3
cuceukkan hari {
    kalew 1 { nyitek "Senin" }
    kalew 2 { nyitek "Selasa" }
    kalew 3 { nyitek "Rabu" }
    anu_laing { nyitek "Hari lain" }
}
```

```hasil
Rabu
```

One `kalew` may hold several values, separated by commas:

```krc
# dialek: rawang
mendeklerasikan_ubeh hari = "minggu"
cuceukkan hari {
    kalew "sabtu", "minggu" { nyitek "libur" }
    anu_laing { nyitek "kerja" }
}
```

```hasil
libur
```

`cuceukkan` runs **only one** branch, the first that matches, and then it is finished. `anu_laing` is for when nothing matches, and may be left out.

## Summary

- `{"key": value}` makes a map; `p["key"]` gets a value; `p["key"] = x` changes or adds.
- `meriseuh(p, key)` checks for a key; `ndek k dali p` goes through the keys.
- `cuceukkan x { kalew a { } kalew b, c { } anu_laing { } }` chooses one branch.

## Exercises

1. Make a map `harga` ("price") for three items and print the total price.
2. Make a function `nama_bulan(n)` using `cuceukkan` for months 1 to 3 (and "tidak dikenal", meaning unknown, for anything else).
3. Count how many times each letter appears in the word "kerinci".

Answers: [answers.md](answers.md#lesson-9). Continue to [Lesson 10](10-text.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
