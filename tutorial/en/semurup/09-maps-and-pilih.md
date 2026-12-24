# Lesson 9: Maps and pilih

## Maps: pairs of keys and values

A **map** (*peta*) stores pairs: every value has a **key** (a name) for finding it. Where a list is searched by number, a map is searched by name.

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80, "Sari": 92}
citak siswa
citak siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Changing and adding

Writing to an existing key replaces its value; a new key is added.

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
citak siswa
citak panjang(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Keys may be text or whole numbers. Values may be anything, even a list or another map.

## Checking for a key

Getting a key that does not exist is an error, so check first with `merikso`.

```krc-error
# dialek: semurup
netapka_variabel siswa = {"Budi": 80}
citak siswa["Andi"]
```

```hasil
Kesalahan: Kunci nyado besubok: "Andi"
```

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80}
kalu merikso(siswa, "Andi") {
    citak siswa["Andi"]
} nge_lain {
    citak "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Seeing everything

`ntuk` on a map gives the **keys**, in the order they were written.

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
ntuk nama dalom siswa {
    citak nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Example: counting words

```krc
# dialek: semurup
netapka_variabel kalimat = "kalu kalu lain kalu lain"
netapka_variabel jumlah = {}
ntuk kata dalom pecah(kalimat) {
    kalu merikso(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } nge_lain {
        jumlah[kata] = 1
    }
}
citak jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Maps inside maps

```krc
# dialek: semurup
netapka_variabel murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambahka(murid["nilai"], 100)
citak murid
citak murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `cucokka`: choosing one out of many

When one value is compared with many possibilities, `cucokka` is tidier than a long chain of `nge_lain kalu`.

```krc
# dialek: semurup
netapka_variabel hari = 3
cucokka hari {
    kalu 1 { citak "Senin" }
    kalu 2 { citak "Selasa" }
    kalu 3 { citak "Rabu" }
    nge_lain { citak "Hari lain" }
}
```

```hasil
Rabu
```

One `kalu` may hold several values, separated by commas:

```krc
# dialek: semurup
netapka_variabel hari = "minggu"
cucokka hari {
    kalu "sabtu", "minggu" { citak "libur" }
    nge_lain { citak "kerja" }
}
```

```hasil
libur
```

`cucokka` runs **only one** branch, the first that matches, and then it is finished. `nge_lain` is for when nothing matches, and may be left out.

## Summary

- `{"key": value}` makes a map; `p["key"]` gets a value; `p["key"] = x` changes or adds.
- `merikso(p, key)` checks for a key; `ntuk k dalom p` goes through the keys.
- `cucokka x { kalu a { } kalu b, c { } nge_lain { } }` chooses one branch.

## Exercises

1. Make a map `harga` ("price") for three items and print the total price.
2. Make a function `nama_bulan(n)` using `cucokka` for months 1 to 3 (and "tidak dikenal", meaning unknown, for anything else).
3. Count how many times each letter appears in the word "kerinci".

Answers: [answers.md](answers.md#lesson-9). Continue to [Lesson 10](10-text.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
