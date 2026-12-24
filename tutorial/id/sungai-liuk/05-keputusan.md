# Pelajaran 5: Mengambil keputusan

Program yang berguna bisa memilih apa yang dikerjakan. Kata Kerinci untuk "jika" adalah `kalu`, dan untuk "kalau tidak" adalah `laing`.

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 20
kalu umur lebih_gedea_daripadu 17 {
    cetak "Sudah dewasa"
} laing {
    cetak "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

Bagian di dalam `{ }` hanya dijalankan kalau syaratnya benar.

## Membandingkan

| Kata | Simbol | Arti |
|---|---|---|
| `samu_dengu` | `==` | sama dengan |
| `ideak_samu_dengu` | `!=` | tidak sama dengan |
| `lebih_gedea_daripadu` | `>` | lebih besar dari |
| `lebih_nik_daripadu` | `<` | lebih kecil dari |
| `lebih_gedea_atau_samu_dengu` | `>=` | lebih besar atau sama |
| `lebih_nik_atau_samu_dengu` | `<=` | lebih kecil atau sama |

Kata dan simbol artinya sama persis, dan boleh dicampur. Pakai yang lebih nyaman.

```krc
# dialek: sungai-liuk
cetak 5 lebih_gedea_daripadu 3
cetak 5 == 3
cetak "a" samu_dengu "a"
cetak 4 ideak_samu_dengu 4
cetak 3 lebih_nik_atau_samu_dengu 3
```

```hasil
betew
saloah
betew
saloah
betew
```

Hasil perbandingan adalah `betew` atau `saloah`.

Hati-hati: satu `=` artinya **mengisi** barang, dua `==` (atau kata `samu_dengu`) artinya **membandingkan**.

## Banyak pilihan: `laing kalu`

```krc
# dialek: sungai-liuk
jeloehkan_variable nilai = 72
kalu nilai lebih_gedea_atau_samu_dengu 90 {
    cetak "A"
} laing kalu nilai lebih_gedea_atau_samu_dengu 80 {
    cetak "B"
} laing kalu nilai lebih_gedea_atau_samu_dengu 70 {
    cetak "C"
} laing {
    cetak "D"
}
```

```hasil
C
```

Komputer memeriksa dari atas dan berhenti pada syarat pertama yang benar.

## Menggabungkan syarat: `dengu`, `atu`, `ideak`

| Kata | Arti | Benar kalau... |
|---|---|---|
| `dengu` | dan | kedua sisi benar |
| `atu` | atau | salah satu sisi benar |
| `ideak` | bukan | sisi itu salah |

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 25
jeloehkan_variable punya_ktp = betew

kalu umur lebih_gedea_atau_samu_dengu 17 dengu punya_ktp {
    cetak "Boleh mendaftar"
}

kalu umur lebih_nik_daripadu 17 atu ideak punya_ktp {
    cetak "Belum boleh"
} laing {
    cetak "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Nilai yang dianggap salah

Dalam syarat, nilai ini dianggap salah: `saloah`, `kusaw`, `0`, `""` (teks kosong), `[]` (daftar kosong), dan `{}` (peta kosong). Semua nilai lain dianggap benar.

```krc
# dialek: sungai-liuk
kalu "" { cetak "ada isi" } laing { cetak "teks kosong dianggap salah" }
kalu "halo" { cetak "teks berisi dianggap benar" }
kalu 0 { cetak "x" } laing { cetak "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Keputusan di dalam keputusan

```krc masukan=17
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = bilangan_buloik(masukan())
kalu umur lebih_gedea_atau_samu_dengu 17 {
    kalu umur lebih_gedea_atau_samu_dengu 60 {
        cetak "Lansia"
    } laing {
        cetak "Dewasa"
    }
} laing {
    cetak "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Ringkasan

- `kalu syarat { ... } laing { ... }`; `laing kalu` untuk pilihan tambahan.
- Perbandingan: `samu_dengu`, `ideak_samu_dengu`, `lebih_gedea_daripadu`, `lebih_nik_daripadu`, `lebih_gedea_atau_samu_dengu`, `lebih_nik_atau_samu_dengu`.
- Gabung syarat dengan `dengu`, `atu`, `ideak`.

## Latihan

1. Tanyakan sebuah bilangan; cetak "genap" atau "ganjil" (petunjuk: `%`).
2. Tanyakan umur; cetak "anak" (di bawah 13), "remaja" (13 sampai 17), atau "dewasa".
3. Tanyakan tiga bilangan dan cetak yang terbesar.

Jawaban: [jawaban.md](jawaban.md#pelajaran-5). Lanjut ke [Pelajaran 6](06-perulangan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
