# Pelajaran 7: Daftar

Satu barang bisa menyimpan banyak nilai sekaligus dalam sebuah **daftar**.

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel", "jeruk"]
nyitek buah
nyitek panjau(buah)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

## Mengambil anggota

Setiap anggota punya nomor urut, dan **dimulai dari 0**.

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel", "jeruk"]
nyitek buah[0]
nyitek buah[2]
```

```hasil
pisang
jeruk
```

Anggota terakhir ada di nomor `panjau(buah) - 1`. Nomor di luar daftar adalah kesalahan:

```krc-error
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel"]
nyitek buah[5]
```

```hasil
Kesalahan: Indeks kok luo jangkauan: 5 (panjau 2)
```

## Mengubah dan menambah

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel"]
buah[0] = "mangga"
tambeh_baluik(buah, "jeruk")
nyitek buah
```

```hasil
["mangga", "apel", "jeruk"]
```

`tambeh_baluik(daftar, nilai)` menambahkan nilai di **ujung** daftar dan mengubah daftar itu sendiri.

## Alat-alat daftar

| Tulis | Fungsinya |
|---|---|
| `panjau(d)` | jumlah anggota |
| `tambeh_baluik(d, x)` | tambah `x` di ujung (mengubah `d`) |
| `meriseuh(d, x)` | apakah `x` ada di `d`? (`betoi`/`salauh`) |
| `tesusang(d)` | salinan yang **terurut** (`d` tidak berubah) |
| `tebaleuk(d)` | salinan yang **terbalik** (`d` tidak berubah) |
| `d1 + d2` | gabungan dua daftar (daftar baru) |

```krc
# dialek: rawang
mendeklerasikan_ubeh angka = [5, 2, 9, 1]
nyitek tesusang(angka)
nyitek tebaleuk(angka)
nyitek angka
nyitek meriseuh(angka, 9)
nyitek meriseuh(angka, 7)
nyitek angka + [100, 200]
```

```hasil
[1, 2, 5, 9]
[1, 9, 2, 5]
[5, 2, 9, 1]
betoi
salauh
[5, 2, 9, 1, 100, 200]
```

## Daftar dan perulangan

```krc
# dialek: rawang
mendeklerasikan_ubeh nilai = [80, 65, 90, 55, 75]
mendeklerasikan_ubeh total = 0
ndek n dali nilai {
    total = total + n
}
nyitek "Rata-rata: " + bagui(total, panjau(nilai))

mendeklerasikan_ubeh tertinggi = nilai[0]
ndek n dali nilai {
    kalew n lebuih_gedo_jangi tertinggi { tertinggi = n }
}
nyitek "Tertinggi: " + tertinggi
```

```hasil
Rata-rata: 73
Tertinggi: 90
```

Kalau butuh nomor urutnya, ulangi `rentang(panjau(daftar))`:

```krc
# dialek: rawang
mendeklerasikan_ubeh nama = ["Budi", "Sari", "Dewi"]
ndek i dali rentang(panjau(nama)) {
    nyitek (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
```

## Daftar di dalam daftar

```krc
# dialek: rawang
mendeklerasikan_ubeh papan = [[1, 2, 3], [4, 5, 6]]
nyitek papan[1][0]
papan[0][2] = 99
nyitek papan
```

```hasil
4
[[1, 2, 99], [4, 5, 6]]
```

## Hati-hati: daftar dibagi, bukan disalin

`mendeklerasikan_ubeh b = a` tidak membuat salinan; `a` dan `b` menunjuk daftar yang sama.

```krc
# dialek: rawang
mendeklerasikan_ubeh a = [1, 2, 3]
mendeklerasikan_ubeh b = a
b[0] = 100
nyitek a

mendeklerasikan_ubeh c = a + []
c[0] = 5
nyitek a
nyitek c
```

```hasil
[100, 2, 3]
[100, 2, 3]
[5, 2, 3]
```

`a + []` membuat daftar baru, jadi itu cara menyalin.

## Ringkasan

- `[a, b, c]` membuat daftar; `d[0]` mengambil anggota pertama.
- `tambeh_baluik`, `meriseuh`, `tesusang`, `tebaleuk`, `panjau`.
- Nomor mulai dari 0.
- `mendeklerasikan_ubeh b = a` berbagi daftar yang sama.

## Latihan

1. Buat daftar lima nama, cetak tiap nama dengan nomornya.
2. Buat daftar bilangan dan cetak jumlah serta nilai terkecilnya.
3. Buat daftar baru yang berisi kuadrat dari 1 sampai 5.

Jawaban: [jawaban.md](jawaban.md#pelajaran-7). Lanjut ke [Pelajaran 8](08-guno.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
