# Pelajaran 6: Mengulang

Komputer paling hebat dalam mengerjakan hal yang sama berkali-kali tanpa bosan.

## `selamu`: ulangi selama syarat benar

```krc
# dialek: sungai-liuk
jeloehkan_variable i = 1
selamu i lebih_nik_atau_samu_dengu 5 {
    cetak i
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

`selamu` memeriksa syarat. Kalau benar, isi `{ }` dijalankan, lalu syarat diperiksa lagi. Kalau lupa mengubah `i`, perulangan tidak akan pernah berhenti!

## `untuk ... dalong`: untuk setiap anggota

`untuk x dalong sesuatu { ... }` mengerjakan isi `{ }` sekali untuk tiap anggota. `dalong` berarti "dalam".

```krc
# dialek: sungai-liuk
untuk buah dalong ["pisang", "apel", "jeruk"] {
    cetak "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Teks juga bisa diulang huruf demi huruf:

```krc
# dialek: sungai-liuk
untuk huruf dalong "kerinci" {
    cetak huruf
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

## `jarak`: menghitung

`jarak` membuat daftar bilangan, dan sangat cocok dipakai dengan `untuk`.

| Tulis | Hasil |
|---|---|
| `jarak(5)` | `[0, 1, 2, 3, 4]` |
| `jarak(2, 6)` | `[2, 3, 4, 5]` |
| `jarak(0, 10, 3)` | `[0, 3, 6, 9]` |

Perhatikan: bilangan terakhir **tidak** ikut. `jarak(5)` mulai dari 0 dan berhenti sebelum 5.

```krc
# dialek: sungai-liuk
untuk i dalong jarak(1, 6) {
    cetak "Hitungan " + i
}
cetak jarak(0, 10, 3)
cetak jarak(5, 0, 0 - 1)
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

## `sudeah` dan `lanjut`

- `sudeah` menghentikan perulangan sekarang juga.
- `lanjut` melewati sisa isi perulangan dan langsung ke putaran berikutnya.

```krc
# dialek: sungai-liuk
untuk i dalong jarak(1, 11) {
    kalu i % 2 samu_dengu 0 { lanjut }
    kalu i lebih_gedea_daripadu 7 { sudeah }
    cetak i
}
```

```hasil
1
3
5
7
```

Ini mencetak bilangan ganjil dan berhenti setelah lewat 7.

> Hati-hati memakai `lanjut` di dalam `selamu`: kalau penambahan `i = i + 1` ada **setelah** `lanjut`, penambahan itu terlewati dan perulangan tidak pernah berhenti. Taruh penambahan di awal isi perulangan.

## Perulangan di dalam perulangan

```krc
# dialek: sungai-liuk
untuk baris dalong jarak(1, 4) {
    jeloehkan_variable garis = ""
    untuk kolom dalong jarak(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    cetak garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Contoh: menjumlahkan dan menebak

```krc
# dialek: sungai-liuk
jeloehkan_variable total = 0
untuk angka dalong jarak(1, 101) {
    total = total + angka
}
cetak "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: sungai-liuk
jeloehkan_konstan rahasia = 77
jeloehkan_variable tebakan = 0
jeloehkan_variable percobaan = 0
selamu tebakan ideak_samu_dengu rahasia {
    cetak "Tebak angka (1-100):"
    tebakan = bilangan_buloik(masukan())
    percobaan = percobaan + 1
    kalu tebakan lebih_nik_daripadu rahasia {
        cetak "Terlalu kecil"
    } laing kalu tebakan lebih_gedea_daripadu rahasia {
        cetak "Terlalu besar"
    }
}
cetak "Benar! Percobaan: " + percobaan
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

- `selamu syarat { }` mengulang selama syarat benar.
- `untuk x dalong daftar { }` mengulang untuk setiap anggota.
- `jarak(a, b)` menghasilkan bilangan dari a sampai sebelum b.
- `sudeah` berhenti; `lanjut` melompat ke putaran berikutnya.

## Latihan

1. Cetak bilangan 10 sampai 1 (hitung mundur).
2. Cetak tabel kali 7, dari 7 x 1 sampai 7 x 10.
3. Jumlahkan semua bilangan genap dari 1 sampai 50.

Jawaban: [jawaban.md](jawaban.md#pelajaran-6). Lanjut ke [Pelajaran 7](07-daftar.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
