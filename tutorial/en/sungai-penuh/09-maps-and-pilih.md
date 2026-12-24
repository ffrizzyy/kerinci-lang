# Lesson 9: Maps and pilih

## Maps: pairs of keys and values

A **map** (*peta*) stores pairs: every value has a **key** (a name) for finding it. Where a list is searched by number, a map is searched by name.

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80, "Sari": 92}
bniakan siswa
bniakan siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Changing and adding

Writing to an existing key replaces its value; a new key is added.

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
bniakan siswa
bniakan panjan(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Keys may be text or whole numbers. Values may be anything, even a list or another map.

## Checking for a key

Getting a key that does not exist is an error, so check first with `adea_dalon`.

```krc-error
# dialek: sungai-penuh
adot siswa = {"Budi": 80}
bniakan siswa["Andi"]
```

```hasil
Kesalahan: Kuncoi nio subeak: "Andi"
```

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80}
kalo adea_dalon(siswa, "Andi") {
    bniakan siswa["Andi"]
} laingnyo {
    bniakan "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Seeing everything

`ndok` on a map gives the **keys**, in the order they were written.

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
ndok nama dalon siswa {
    bniakan nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Example: counting words

```krc
# dialek: sungai-penuh
adot kalimat = "kalu kalu lain kalu lain"
adot jumlah = {}
ndok kata dalon pcah(kalimat) {
    kalo adea_dalon(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } laingnyo {
        jumlah[kata] = 1
    }
}
bniakan jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Maps inside maps

```krc
# dialek: sungai-penuh
adot murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambohkan(murid["nilai"], 100)
bniakan murid
bniakan murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `kirokan`: choosing one out of many

When one value is compared with many possibilities, `kirokan` is tidier than a long chain of `laingnyo kalo`.

```krc
# dialek: sungai-penuh
adot hari = 3
kirokan hari {
    kalo 1 { bniakan "Senin" }
    kalo 2 { bniakan "Selasa" }
    kalo 3 { bniakan "Rabu" }
    laingnyo { bniakan "Hari lain" }
}
```

```hasil
Rabu
```

One `kalo` may hold several values, separated by commas:

```krc
# dialek: sungai-penuh
adot hari = "minggu"
kirokan hari {
    kalo "sabtu", "minggu" { bniakan "libur" }
    laingnyo { bniakan "kerja" }
}
```

```hasil
libur
```

`kirokan` runs **only one** branch, the first that matches, and then it is finished. `laingnyo` is for when nothing matches, and may be left out.

## Summary

- `{"key": value}` makes a map; `p["key"]` gets a value; `p["key"] = x` changes or adds.
- `adea_dalon(p, key)` checks for a key; `ndok k dalon p` goes through the keys.
- `kirokan x { kalo a { } kalo b, c { } laingnyo { } }` chooses one branch.

## Exercises

1. Make a map `harga` ("price") for three items and print the total price.
2. Make a function `nama_bulan(n)` using `kirokan` for months 1 to 3 (and "tidak dikenal", meaning unknown, for anything else).
3. Count how many times each letter appears in the word "kerinci".

Answers: [answers.md](answers.md#lesson-9). Continue to [Lesson 10](10-text.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
