# Pelajaran 6: Mengulang

Komputer paling hebat dalam mengerjakan hal yang sama berkali-kali tanpa bosan.

## `salamo`: ulangi selama syarat benar

```krc
# dialek: sungai-penuh
adot i = 1
salamo i lbih_nek_atau_sumang_ntuk 5 {
    bniakan i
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

`salamo` memeriksa syarat. Kalau benar, isi `{ }` dijalankan, lalu syarat diperiksa lagi. Kalau lupa mengubah `i`, perulangan tidak akan pernah berhenti!

## `ndok ... dalon`: untuk setiap anggota

`ndok x dalon sesuatu { ... }` mengerjakan isi `{ }` sekali untuk tiap anggota. `dalon` berarti "dalam".

```krc
# dialek: sungai-penuh
ndok buah dalon ["pisang", "apel", "jeruk"] {
    bniakan "Saya suka " + buah
}
```

```hasil
Saya suka pisang
Saya suka apel
Saya suka jeruk
```

Teks juga bisa diulang huruf demi huruf:

```krc
# dialek: sungai-penuh
ndok huruf dalon "kerinci" {
    bniakan huruf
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

## `rentan`: menghitung

`rentan` membuat daftar bilangan, dan sangat cocok dipakai dengan `ndok`.

| Tulis | Hasil |
|---|---|
| `rentan(5)` | `[0, 1, 2, 3, 4]` |
| `rentan(2, 6)` | `[2, 3, 4, 5]` |
| `rentan(0, 10, 3)` | `[0, 3, 6, 9]` |

Perhatikan: bilangan terakhir **tidak** ikut. `rentan(5)` mulai dari 0 dan berhenti sebelum 5.

```krc
# dialek: sungai-penuh
ndok i dalon rentan(1, 6) {
    bniakan "Hitungan " + i
}
bniakan rentan(0, 10, 3)
bniakan rentan(5, 0, 0 - 1)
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

## `ntai` dan `lanjauk`

- `ntai` menghentikan perulangan sekarang juga.
- `lanjauk` melewati sisa isi perulangan dan langsung ke putaran berikutnya.

```krc
# dialek: sungai-penuh
ndok i dalon rentan(1, 11) {
    kalo i % 2 samang_ntuk 0 { lanjauk }
    kalo i lbih_gdiang 7 { ntai }
    bniakan i
}
```

```hasil
1
3
5
7
```

Ini mencetak bilangan ganjil dan berhenti setelah lewat 7.

> Hati-hati memakai `lanjauk` di dalam `salamo`: kalau penambahan `i = i + 1` ada **setelah** `lanjauk`, penambahan itu terlewati dan perulangan tidak pernah berhenti. Taruh penambahan di awal isi perulangan.

## Perulangan di dalam perulangan

```krc
# dialek: sungai-penuh
ndok baris dalon rentan(1, 4) {
    adot garis = ""
    ndok kolom dalon rentan(1, 4) {
        garis = garis + (baris * kolom) + "\t"
    }
    bniakan garis
}
```

```hasil
1	2	3	
2	4	6	
3	6	9	
```

## Contoh: menjumlahkan dan menebak

```krc
# dialek: sungai-penuh
adot total = 0
ndok angka dalon rentan(1, 101) {
    total = total + angka
}
bniakan "Jumlah 1 sampai 100: " + total
```

```hasil
Jumlah 1 sampai 100: 5050
```

```krc masukan=50|80|77|25
# dialek: sungai-penuh
adot_konstanta rahasia = 77
adot tebakan = 0
adot percobaan = 0
salamo tebakan idak_suman_ntuk rahasia {
    bniakan "Tebak angka (1-100):"
    tebakan = bulangan_buliak(tamokkan())
    percobaan = percobaan + 1
    kalo tebakan lbih_nek rahasia {
        bniakan "Terlalu kecil"
    } laingnyo kalo tebakan lbih_gdiang rahasia {
        bniakan "Terlalu besar"
    }
}
bniakan "Benar! Percobaan: " + percobaan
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

- `salamo syarat { }` mengulang selama syarat benar.
- `ndok x dalon daftar { }` mengulang untuk setiap anggota.
- `rentan(a, b)` menghasilkan bilangan dari a sampai sebelum b.
- `ntai` berhenti; `lanjauk` melompat ke putaran berikutnya.

## Latihan

1. Cetak bilangan 10 sampai 1 (hitung mundur).
2. Cetak tabel kali 7, dari 7 x 1 sampai 7 x 10.
3. Jumlahkan semua bilangan genap dari 1 sampai 50.

Jawaban: [jawaban.md](jawaban.md#pelajaran-6). Lanjut ke [Pelajaran 7](07-daftar.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
