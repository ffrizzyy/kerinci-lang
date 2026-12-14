# Pelajaran 5: Mengambil keputusan

Program yang berguna bisa memilih apa yang dikerjakan. Kata Kerinci untuk "jika" adalah `kalew`, dan untuk "kalau tidak" adalah `anu_laing`.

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

Bagian di dalam `{ }` hanya dijalankan kalau syaratnya benar.

## Membandingkan

| Kata | Simbol | Arti |
|---|---|---|
| `samiw_janggi` | `==` | sama dengan |
| `idok_samiw_jangi` | `!=` | tidak sama dengan |
| `lebuih_gedo_jangi` | `>` | lebih besar dari |
| `lebuih_nek_jangi` | `<` | lebih kecil dari |
| `lebuih_gedo_atau_samiu_jangi` | `>=` | lebih besar atau sama |
| `lebuih_nek_atau_samiu_jangi` | `<=` | lebih kecil atau sama |

Kata dan simbol artinya sama persis, dan boleh dicampur. Pakai yang lebih nyaman.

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

Hasil perbandingan adalah `betoi` atau `salauh`.

Hati-hati: satu `=` artinya **mengisi** barang, dua `==` (atau kata `samiw_janggi`) artinya **membandingkan**.

## Banyak pilihan: `anu_laing kalew`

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

Komputer memeriksa dari atas dan berhenti pada syarat pertama yang benar.

## Menggabungkan syarat: `jangi`, `atau`, `idok`

| Kata | Arti | Benar kalau... |
|---|---|---|
| `jangi` | dan | kedua sisi benar |
| `atau` | atau | salah satu sisi benar |
| `idok` | bukan | sisi itu salah |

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

## Nilai yang dianggap salah

Dalam syarat, nilai ini dianggap salah: `salauh`, `kusau`, `0`, `""` (teks kosong), `[]` (daftar kosong), dan `{}` (peta kosong). Semua nilai lain dianggap benar.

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

## Keputusan di dalam keputusan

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

## Ringkasan

- `kalew syarat { ... } anu_laing { ... }`; `anu_laing kalew` untuk pilihan tambahan.
- Perbandingan: `samiw_janggi`, `idok_samiw_jangi`, `lebuih_gedo_jangi`, `lebuih_nek_jangi`, `lebuih_gedo_atau_samiu_jangi`, `lebuih_nek_atau_samiu_jangi`.
- Gabung syarat dengan `jangi`, `atau`, `idok`.

## Latihan

1. Tanyakan sebuah bilangan; cetak "genap" atau "ganjil" (petunjuk: `%`).
2. Tanyakan umur; cetak "anak" (di bawah 13), "remaja" (13 sampai 17), atau "dewasa".
3. Tanyakan tiga bilangan dan cetak yang terbesar.

Jawaban: [jawaban.md](jawaban.md#pelajaran-5). Lanjut ke [Pelajaran 6](06-perulangan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
