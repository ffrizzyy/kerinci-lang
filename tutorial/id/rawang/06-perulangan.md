# Pelajaran 6: Mengulang

Komputer paling hebat dalam mengerjakan hal yang sama berkali-kali tanpa bosan.

## `bape_lamiw`: ulangi selama syarat benar

```krc
# dialek: rawang
mendeklerasikan_ubeh i = 1
bape_lamiw i lebuih_nek_atau_samiu_jangi 5 {
    nyitek i
    i = i + 1
}
```

```hasil
1
2
3
4
5
```

`bape_lamiw` memeriksa syarat. Kalau benar, isi `{ }` dijalankan, lalu syarat diperiksa lagi. Kalau lupa mengubah `i`, perulangan tidak akan pernah berhenti!

## `ndek ... dali`: untuk setiap anggota

`ndek x dali sesuatu { ... }` mengerjakan isi `{ }` sekali untuk tiap anggota. `dali` berarti "dalam".

```krc
# dialek: rawang
ndek buah dali ["pisang", "apel", "jeruk"] {
    nyitek "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Teks juga bisa diulang huruf demi huruf:

```krc
# dialek: rawang
ndek huruf dali "kerinci" {
    nyitek huruf
}
```

```hasil
k
e
r
i
n
c
i
```

## `rentang`: menghitung

`rentang` membuat daftar bilangan, dan sangat cocok dipakai dengan `ndek`.

| Tulis | Hasil |
|---|---|
| `rentang(5)` | `[0, 1, 2, 3, 4]` |
| `rentang(2, 6)` | `[2, 3, 4, 5]` |
| `rentang(0, 10, 3)` | `[0, 3, 6, 9]` |

Perhatikan: bilangan terakhir **tidak** ikut. `rentang(5)` mulai dari 0 dan berhenti sebelum 5.

```krc
# dialek: rawang
ndek i dali rentang(1, 6) {
    nyitek "Hitungan " + i
}
nyitek rentang(0, 10, 3)
nyitek rentang(5, 0, 0 - 1)
```

```hasil
Hitungan 1
Hitungan 2
Hitungan 3
Hitungan 4
Hitungan 5
[0, 3, 6, 9]
[5, 4, 3, 2, 1]
```

## `nto` dan `terauh`

- `nto` menghentikan perulangan sekarang juga.
- `terauh` melewati sisa isi perulangan dan langsung ke putaran berikutnya.

```krc
# dialek: rawang
ndek i dali rentang(1, 11) {
    kalew i % 2 samiw_janggi 0 { terauh }
    kalew i lebuih_gedo_jangi 7 { nto }
    nyitek i
}
```

```hasil
1
3
5
7
```

Ini mencetak bilangan ganjil dan berhenti setelah lewat 7.

> Hati-hati memakai `terauh` di dalam `bape_lamiw`: kalau penambahan `i = i + 1` ada **setelah** `terauh`, penambahan itu terlewati dan perulangan tidak pernah berhenti. Taruh penambahan di awal isi perulangan.

## Perulangan di dalam perulangan

```krc
# dialek: rawang
ndek baris dali rentang(1, 4) {
    mendeklerasikan_ubeh garis = ""
    ndek kolom dali rentang(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    nyitek garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Contoh: menjumlahkan dan menebak

```krc
# dialek: rawang
mendeklerasikan_ubeh total = 0
ndek angka dali rentang(1, 101) {
    total = total + angka
}
nyitek "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: rawang
mendeklerasikan_konstanta rahasia = 77
mendeklerasikan_ubeh tebakan = 0
mendeklerasikan_ubeh percobaan = 0
bape_lamiw tebakan idok_samiw_jangi rahasia {
    nyitek "Tebak angka (1-100):"
    tebakan = bilange_bulauk(tamek())
    percobaan = percobaan + 1
    kalew tebakan lebuih_nek_jangi rahasia {
        nyitek "Terlalu kecil"
    } anu_laing kalew tebakan lebuih_gedo_jangi rahasia {
        nyitek "Terlalu besar"
    }
}
nyitek "Benar! Percobaan: " + percobaan
```

```hasil
Tebak angka (1-100):
Terlalu kecil
Tebak angka (1-100):
Terlalu besar
Tebak angka (1-100):
Benar! Percobaan: 3
```

## Ringkasan

- `bape_lamiw syarat { }` mengulang selama syarat benar.
- `ndek x dali daftar { }` mengulang untuk setiap anggota.
- `rentang(a, b)` menghasilkan bilangan dari a sampai sebelum b.
- `nto` berhenti; `terauh` melompat ke putaran berikutnya.

## Latihan

1. Cetak bilangan 10 sampai 1 (hitung mundur).
2. Cetak tabel kali 7, dari 7 x 1 sampai 7 x 10.
3. Jumlahkan semua bilangan genap dari 1 sampai 50.

Jawaban: [jawaban.md](jawaban.md#pelajaran-6). Lanjut ke [Pelajaran 7](07-daftar.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
