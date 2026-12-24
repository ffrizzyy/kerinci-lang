# Pelajaran 7: Daftar

Satu barang bisa menyimpan banyak nilai sekaligus dalam sebuah **daftar**.

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel", "jeruk"]
citak buah
citak panjang(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Mengambil anggota

Setiap anggota punya nomor urut, dan **dimulai dari 0**.

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel", "jeruk"]
citak buah[0]
citak buah[2]
```

```hasil
pisang
jeruk
```

Anggota terakhir ada di nomor `panjang(buah) - 1`. Nomor di luar daftar adalah kesalahan:

```krc-error
# dialek: semurup
netapka_variabel buah = ["pisang", "apel"]
citak buah[5]
```

```hasil
Kesalahan: Indeks nyado tejangka: 5 (panjang 2)
```

## Mengubah dan menambah

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel"]
buah[0] = "mangga"
tambahka(buah, "jeruk")
citak buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambahka(daftar, nilai)` menambahkan nilai di **ujung** daftar dan mengubah daftar itu sendiri.

## Alat-alat daftar

| Tulis | Fungsinya |
|---|---|
| `panjang(d)` | jumlah anggota |
| `tambahka(d, x)` | tambah `x` di ujung (mengubah `d`) |
| `merikso(d, x)` | apakah `x` ada di `d`? (`betul`/`salah`) |
| `trurut(d)` | salinan yang **terurut** (`d` tidak berubah) |
| `tebalik(d)` | salinan yang **terbalik** (`d` tidak berubah) |
| `d1 + d2` | gabungan dua daftar (daftar baru) |

```krc
# dialek: semurup
netapka_variabel angka = [5, 2, 9, 1]
citak trurut(angka)
citak tebalik(angka)
citak angka
citak merikso(angka, 9)
citak merikso(angka, 7)
citak angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
betul
salah
[5, 2, 9, 1, 100, 200]
```

## Daftar dan perulangan

```krc
# dialek: semurup
netapka_variabel nilai = [80, 65, 90, 55, 75]
netapka_variabel total = 0
ntuk n dalom nilai {
    total = total + n
}
citak "Rata-rata: " + bagi(total, panjang(nilai))

netapka_variabel tertinggi = nilai[0]
ntuk n dalom nilai {
    kalu n lebih_gedang_jak tertinggi { tertinggi = n }
}
citak "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

Kalau butuh nomor urutnya, ulangi `rentang(panjang(daftar))`:

```krc
# dialek: semurup
netapka_variabel nama = ["Budi", "Sari", "Dewi"]
ntuk i dalom rentang(panjang(nama)) {
    citak (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Daftar di dalam daftar

```krc
# dialek: semurup
netapka_variabel papan = [[1, 2, 3], [4, 5, 6]]
citak papan[1][0]
papan[0][2] = 99
citak papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Hati-hati: daftar dibagi, bukan disalin

`netapka_variabel b = a` tidak membuat salinan; `a` dan `b` menunjuk daftar yang sama.

```krc
# dialek: semurup
netapka_variabel a = [1, 2, 3]
netapka_variabel b = a
b[0] = 100
citak a

netapka_variabel c = a + []
c[0] = 5
citak a
citak c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` membuat daftar baru, jadi itu cara menyalin.

## Ringkasan

- `[a, b, c]` membuat daftar; `d[0]` mengambil anggota pertama.
- `tambahka`, `merikso`, `trurut`, `tebalik`, `panjang`.
- Nomor mulai dari 0.
- `netapka_variabel b = a` berbagi daftar yang sama.

## Latihan

1. Buat daftar lima nama, cetak tiap nama dengan nomornya.
2. Buat daftar bilangan dan cetak jumlah serta nilai terkecilnya.
3. Buat daftar baru yang berisi kuadrat dari 1 sampai 5.

Jawaban: [jawaban.md](jawaban.md#pelajaran-7). Lanjut ke [Pelajaran 8](08-guno.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
