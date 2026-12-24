# Pelajaran 7: Daftar

Satu barang bisa menyimpan banyak nilai sekaligus dalam sebuah **daftar**.

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel", "jeruk"]
bniakan buah
bniakan panjan(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Mengambil anggota

Setiap anggota punya nomor urut, dan **dimulai dari 0**.

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel", "jeruk"]
bniakan buah[0]
bniakan buah[2]
```

```hasil
pisang
jeruk
```

Anggota terakhir ada di nomor `panjan(buah) - 1`. Nomor di luar daftar adalah kesalahan:

```krc-error
# dialek: sungai-penuh
adot buah = ["pisang", "apel"]
bniakan buah[5]
```

```hasil
Kesalahan: Indeks di lua jangkauan: 5 (panjan 2)
```

## Mengubah dan menambah

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel"]
buah[0] = "mangga"
tambohkan(buah, "jeruk")
bniakan buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambohkan(daftar, nilai)` menambahkan nilai di **ujung** daftar dan mengubah daftar itu sendiri.

## Alat-alat daftar

| Tulis | Fungsinya |
|---|---|
| `panjan(d)` | jumlah anggota |
| `tambohkan(d, x)` | tambah `x` di ujung (mengubah `d`) |
| `adea_dalon(d, x)` | apakah `x` ada di `d`? (`bnia`/`salah`) |
| `tesusun(d)` | salinan yang **terurut** (`d` tidak berubah) |
| `tabalik(d)` | salinan yang **terbalik** (`d` tidak berubah) |
| `d1 + d2` | gabungan dua daftar (daftar baru) |

```krc
# dialek: sungai-penuh
adot angka = [5, 2, 9, 1]
bniakan tesusun(angka)
bniakan tabalik(angka)
bniakan angka
bniakan adea_dalon(angka, 9)
bniakan adea_dalon(angka, 7)
bniakan angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
bnia
salah
[5, 2, 9, 1, 100, 200]
```

## Daftar dan perulangan

```krc
# dialek: sungai-penuh
adot nilai = [80, 65, 90, 55, 75]
adot total = 0
ndok n dalon nilai {
    total = total + n
}
bniakan "Rata-rata: " + bagi(total, panjan(nilai))

adot tertinggi = nilai[0]
ndok n dalon nilai {
    kalo n lbih_gdiang tertinggi { tertinggi = n }
}
bniakan "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

Kalau butuh nomor urutnya, ulangi `rentan(panjan(daftar))`:

```krc
# dialek: sungai-penuh
adot nama = ["Budi", "Sari", "Dewi"]
ndok i dalon rentan(panjan(nama)) {
    bniakan (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Daftar di dalam daftar

```krc
# dialek: sungai-penuh
adot papan = [[1, 2, 3], [4, 5, 6]]
bniakan papan[1][0]
papan[0][2] = 99
bniakan papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Hati-hati: daftar dibagi, bukan disalin

`adot b = a` tidak membuat salinan; `a` dan `b` menunjuk daftar yang sama.

```krc
# dialek: sungai-penuh
adot a = [1, 2, 3]
adot b = a
b[0] = 100
bniakan a

adot c = a + []
c[0] = 5
bniakan a
bniakan c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` membuat daftar baru, jadi itu cara menyalin.

## Ringkasan

- `[a, b, c]` membuat daftar; `d[0]` mengambil anggota pertama.
- `tambohkan`, `adea_dalon`, `tesusun`, `tabalik`, `panjan`.
- Nomor mulai dari 0.
- `adot b = a` berbagi daftar yang sama.

## Latihan

1. Buat daftar lima nama, cetak tiap nama dengan nomornya.
2. Buat daftar bilangan dan cetak jumlah serta nilai terkecilnya.
3. Buat daftar baru yang berisi kuadrat dari 1 sampai 5.

Jawaban: [jawaban.md](jawaban.md#pelajaran-7). Lanjut ke [Pelajaran 8](08-guno.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
