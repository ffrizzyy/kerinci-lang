# Pelajaran 5: Mengambil keputusan

Program yang berguna bisa memilih apa yang dikerjakan. Kata Kerinci untuk "jika" adalah `kalo`, dan untuk "kalau tidak" adalah `laingnyo`.

```krc
# dialek: sungai-penuh
adot umur = 20
kalo umur lbih_gdiang 17 {
    bniakan "Sudah dewasa"
} laingnyo {
    bniakan "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

Bagian di dalam `{ }` hanya dijalankan kalau syaratnya benar.

## Membandingkan

| Kata | Simbol | Arti |
|---|---|---|
| `samang_ntuk` | `==` | sama dengan |
| `idak_suman_ntuk` | `!=` | tidak sama dengan |
| `lbih_gdiang` | `>` | lebih besar dari |
| `lbih_nek` | `<` | lebih kecil dari |
| `lbih_gdiang_atau_suman_ntuk` | `>=` | lebih besar atau sama |
| `lbih_nek_atau_sumang_ntuk` | `<=` | lebih kecil atau sama |

Kata dan simbol artinya sama persis, dan boleh dicampur. Pakai yang lebih nyaman.

```krc
# dialek: sungai-penuh
bniakan 5 lbih_gdiang 3
bniakan 5 == 3
bniakan "a" samang_ntuk "a"
bniakan 4 idak_suman_ntuk 4
bniakan 3 lbih_nek_atau_sumang_ntuk 3
```

```hasil
bnia
salah
bnia
salah
bnia
```

Hasil perbandingan adalah `bnia` atau `salah`.

Hati-hati: satu `=` artinya **mengisi** barang, dua `==` (atau kata `samang_ntuk`) artinya **membandingkan**.

## Banyak pilihan: `laingnyo kalo`

```krc
# dialek: sungai-penuh
adot nilai = 72
kalo nilai lbih_gdiang_atau_suman_ntuk 90 {
    bniakan "A"
} laingnyo kalo nilai lbih_gdiang_atau_suman_ntuk 80 {
    bniakan "B"
} laingnyo kalo nilai lbih_gdiang_atau_suman_ntuk 70 {
    bniakan "C"
} laingnyo {
    bniakan "D"
}
```

```hasil
C
```

Komputer memeriksa dari atas dan berhenti pada syarat pertama yang benar.

## Menggabungkan syarat: `ngan`, `atau`, `nio`

| Kata | Arti | Benar kalau... |
|---|---|---|
| `ngan` | dan | kedua sisi benar |
| `atau` | atau | salah satu sisi benar |
| `nio` | bukan | sisi itu salah |

```krc
# dialek: sungai-penuh
adot umur = 25
adot punya_ktp = bnia

kalo umur lbih_gdiang_atau_suman_ntuk 17 ngan punya_ktp {
    bniakan "Boleh mendaftar"
}

kalo umur lbih_nek 17 atau nio punya_ktp {
    bniakan "Belum boleh"
} laingnyo {
    bniakan "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Nilai yang dianggap salah

Dalam syarat, nilai ini dianggap salah: `salah`, `kuso`, `0`, `""` (teks kosong), `[]` (daftar kosong), dan `{}` (peta kosong). Semua nilai lain dianggap benar.

```krc
# dialek: sungai-penuh
kalo "" { bniakan "ada isi" } laingnyo { bniakan "teks kosong dianggap salah" }
kalo "halo" { bniakan "teks berisi dianggap benar" }
kalo 0 { bniakan "x" } laingnyo { bniakan "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Keputusan di dalam keputusan

```krc masukan=17
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = bulangan_buliak(tamokkan())
kalo umur lbih_gdiang_atau_suman_ntuk 17 {
    kalo umur lbih_gdiang_atau_suman_ntuk 60 {
        bniakan "Lansia"
    } laingnyo {
        bniakan "Dewasa"
    }
} laingnyo {
    bniakan "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Ringkasan

- `kalo syarat { ... } laingnyo { ... }`; `laingnyo kalo` untuk pilihan tambahan.
- Perbandingan: `samang_ntuk`, `idak_suman_ntuk`, `lbih_gdiang`, `lbih_nek`, `lbih_gdiang_atau_suman_ntuk`, `lbih_nek_atau_sumang_ntuk`.
- Gabung syarat dengan `ngan`, `atau`, `nio`.

## Latihan

1. Tanyakan sebuah bilangan; cetak "genap" atau "ganjil" (petunjuk: `%`).
2. Tanyakan umur; cetak "anak" (di bawah 13), "remaja" (13 sampai 17), atau "dewasa".
3. Tanyakan tiga bilangan dan cetak yang terbesar.

Jawaban: [jawaban.md](jawaban.md#pelajaran-5). Lanjut ke [Pelajaran 6](06-perulangan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
