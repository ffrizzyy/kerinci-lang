# Pelajaran 7: Daftar

Satu barang bisa menyimpan banyak nilai sekaligus dalam sebuah **daftar**.

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel", "jeruk"]
cetak buah
cetak panjong(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Mengambil anggota

Setiap anggota punya nomor urut, dan **dimulai dari 0**.

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel", "jeruk"]
cetak buah[0]
cetak buah[2]
```

```hasil
pisang
jeruk
```

Anggota terakhir ada di nomor `panjong(buah) - 1`. Nomor di luar daftar adalah kesalahan:

```krc-error
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel"]
cetak buah[5]
```

```hasil
Kesalahan: Indeks di luoa jangku: 5 (panjoa 2)
```

## Mengubah dan menambah

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel"]
buah[0] = "mangga"
tambuh(buah, "jeruk")
cetak buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambuh(daftar, nilai)` menambahkan nilai di **ujung** daftar dan mengubah daftar itu sendiri.

## Alat-alat daftar

| Tulis | Fungsinya |
|---|---|
| `panjong(d)` | jumlah anggota |
| `tambuh(d, x)` | tambah `x` di ujung (mengubah `d`) |
| `isi(d, x)` | apakah `x` ada di `d`? (`betew`/`saloah`) |
| `tesusun(d)` | salinan yang **terurut** (`d` tidak berubah) |
| `tebaloik(d)` | salinan yang **terbalik** (`d` tidak berubah) |
| `d1 + d2` | gabungan dua daftar (daftar baru) |

```krc
# dialek: sungai-liuk
jeloehkan_variable angka = [5, 2, 9, 1]
cetak tesusun(angka)
cetak tebaloik(angka)
cetak angka
cetak isi(angka, 9)
cetak isi(angka, 7)
cetak angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
betew
saloah
[5, 2, 9, 1, 100, 200]
```

## Daftar dan perulangan

```krc
# dialek: sungai-liuk
jeloehkan_variable nilai = [80, 65, 90, 55, 75]
jeloehkan_variable total = 0
untuk n dalong nilai {
    total = total + n
}
cetak "Rata-rata: " + bagi(total, panjong(nilai))

jeloehkan_variable tertinggi = nilai[0]
untuk n dalong nilai {
    kalu n lebih_gedea_daripadu tertinggi { tertinggi = n }
}
cetak "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

Kalau butuh nomor urutnya, ulangi `jarak(panjong(daftar))`:

```krc
# dialek: sungai-liuk
jeloehkan_variable nama = ["Budi", "Sari", "Dewi"]
untuk i dalong jarak(panjong(nama)) {
    cetak (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Daftar di dalam daftar

```krc
# dialek: sungai-liuk
jeloehkan_variable papan = [[1, 2, 3], [4, 5, 6]]
cetak papan[1][0]
papan[0][2] = 99
cetak papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Hati-hati: daftar dibagi, bukan disalin

`jeloehkan_variable b = a` tidak membuat salinan; `a` dan `b` menunjuk daftar yang sama.

```krc
# dialek: sungai-liuk
jeloehkan_variable a = [1, 2, 3]
jeloehkan_variable b = a
b[0] = 100
cetak a

jeloehkan_variable c = a + []
c[0] = 5
cetak a
cetak c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` membuat daftar baru, jadi itu cara menyalin.

## Ringkasan

- `[a, b, c]` membuat daftar; `d[0]` mengambil anggota pertama.
- `tambuh`, `isi`, `tesusun`, `tebaloik`, `panjong`.
- Nomor mulai dari 0.
- `jeloehkan_variable b = a` berbagi daftar yang sama.

## Latihan

1. Buat daftar lima nama, cetak tiap nama dengan nomornya.
2. Buat daftar bilangan dan cetak jumlah serta nilai terkecilnya.
3. Buat daftar baru yang berisi kuadrat dari 1 sampai 5.

Jawaban: [jawaban.md](jawaban.md#pelajaran-7). Lanjut ke [Pelajaran 8](08-guno.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
