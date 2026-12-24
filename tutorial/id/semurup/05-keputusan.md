# Pelajaran 5: Mengambil keputusan

Program yang berguna bisa memilih apa yang dikerjakan. Kata Kerinci untuk "jika" adalah `kalu`, dan untuk "kalau tidak" adalah `nge_lain`.

```krc
# dialek: semurup
netapka_variabel umur = 20
kalu umur lebih_gedang_jak 17 {
    citak "Sudah dewasa"
} nge_lain {
    citak "Belum dewasa"
}
```

```hasil
Sudah dewasa
```

Bagian di dalam `{ }` hanya dijalankan kalau syaratnya benar.

## Membandingkan

| Kata | Simbol | Arti |
|---|---|---|
| `samu_nge` | `==` | sama dengan |
| `nyado_samu_nge` | `!=` | tidak sama dengan |
| `lebih_gedang_jak` | `>` | lebih besar dari |
| `lebih_kecik_jak` | `<` | lebih kecil dari |
| `lebih_gedang_atau_samu_nge` | `>=` | lebih besar atau sama |
| `lebih_kecik_atau_samu_nge` | `<=` | lebih kecil atau sama |

Kata dan simbol artinya sama persis, dan boleh dicampur. Pakai yang lebih nyaman.

```krc
# dialek: semurup
citak 5 lebih_gedang_jak 3
citak 5 == 3
citak "a" samu_nge "a"
citak 4 nyado_samu_nge 4
citak 3 lebih_kecik_atau_samu_nge 3
```

```hasil
betul
salah
betul
salah
betul
```

Hasil perbandingan adalah `betul` atau `salah`.

Hati-hati: satu `=` artinya **mengisi** barang, dua `==` (atau kata `samu_nge`) artinya **membandingkan**.

## Banyak pilihan: `nge_lain kalu`

```krc
# dialek: semurup
netapka_variabel nilai = 72
kalu nilai lebih_gedang_atau_samu_nge 90 {
    citak "A"
} nge_lain kalu nilai lebih_gedang_atau_samu_nge 80 {
    citak "B"
} nge_lain kalu nilai lebih_gedang_atau_samu_nge 70 {
    citak "C"
} nge_lain {
    citak "D"
}
```

```hasil
C
```

Komputer memeriksa dari atas dan berhenti pada syarat pertama yang benar.

## Menggabungkan syarat: `dan`, `atau`, `idak`

| Kata | Arti | Benar kalau... |
|---|---|---|
| `dan` | dan | kedua sisi benar |
| `atau` | atau | salah satu sisi benar |
| `idak` | bukan | sisi itu salah |

```krc
# dialek: semurup
netapka_variabel umur = 25
netapka_variabel punya_ktp = betul

kalu umur lebih_gedang_atau_samu_nge 17 dan punya_ktp {
    citak "Boleh mendaftar"
}

kalu umur lebih_kecik_jak 17 atau idak punya_ktp {
    citak "Belum boleh"
} nge_lain {
    citak "Syarat lain terpenuhi"
}
```

```hasil
Boleh mendaftar
Syarat lain terpenuhi
```

## Nilai yang dianggap salah

Dalam syarat, nilai ini dianggap salah: `salah`, `kosong`, `0`, `""` (teks kosong), `[]` (daftar kosong), dan `{}` (peta kosong). Semua nilai lain dianggap benar.

```krc
# dialek: semurup
kalu "" { citak "ada isi" } nge_lain { citak "teks kosong dianggap salah" }
kalu "halo" { citak "teks berisi dianggap benar" }
kalu 0 { citak "x" } nge_lain { citak "nol dianggap salah" }
```

```hasil
teks kosong dianggap salah
teks berisi dianggap benar
nol dianggap salah
```

## Keputusan di dalam keputusan

```krc masukan=17
# dialek: semurup
citak "Umur?"
netapka_variabel umur = bilangan_bulat(masukka())
kalu umur lebih_gedang_atau_samu_nge 17 {
    kalu umur lebih_gedang_atau_samu_nge 60 {
        citak "Lansia"
    } nge_lain {
        citak "Dewasa"
    }
} nge_lain {
    citak "Anak-anak atau remaja"
}
```

```hasil
Umur?
Dewasa
```

## Ringkasan

- `kalu syarat { ... } nge_lain { ... }`; `nge_lain kalu` untuk pilihan tambahan.
- Perbandingan: `samu_nge`, `nyado_samu_nge`, `lebih_gedang_jak`, `lebih_kecik_jak`, `lebih_gedang_atau_samu_nge`, `lebih_kecik_atau_samu_nge`.
- Gabung syarat dengan `dan`, `atau`, `idak`.

## Latihan

1. Tanyakan sebuah bilangan; cetak "genap" atau "ganjil" (petunjuk: `%`).
2. Tanyakan umur; cetak "anak" (di bawah 13), "remaja" (13 sampai 17), atau "dewasa".
3. Tanyakan tiga bilangan dan cetak yang terbesar.

Jawaban: [jawaban.md](jawaban.md#pelajaran-5). Lanjut ke [Pelajaran 6](06-perulangan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
