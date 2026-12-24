# Pelajaran 3: Berhitung dan menyambung teks

## Operator hitung

| Operator | Arti | Contoh | Hasil |
|---|---|---|---|
| `+` | tambah | `7 + 3` | `10` |
| `-` | kurang | `7 - 3` | `4` |
| `*` | kali | `7 * 3` | `21` |
| `/` | bagi | `7 / 2` | `3.5` |
| `%` | sisa bagi | `7 % 3` | `1` |

```krc
# dialek: sungai-penuh
bniakan 7 + 3
bniakan 7 - 3
bniakan 7 * 3
bniakan 7 / 2
bniakan 7 % 3
bniakan 8 / 2
```

```hasil
10
4
21
3.5
1
4
```

Pembagian yang habis dibagi menghasilkan bilangan bulat (`8 / 2` adalah `4`). Kalau tidak habis, hasilnya desimal.

## Urutan perhitungan

Kali, bagi, dan sisa dikerjakan sebelum tambah dan kurang. Kurung `( )` mengubah urutan.

```krc
# dialek: sungai-penuh
bniakan 2 + 3 * 4
bniakan (2 + 3) * 4
bniakan 10 - 2 - 3
```

```hasil
14
20
5
```

## Menghitung dengan barang

```krc
# dialek: sungai-penuh
adot harga = 15000
adot jumlah = 3
adot total = harga * jumlah
bniakan "Total: " + total
```

```hasil
Total: 45000
```

## Menyambung teks

Tanda `+` juga menyambung teks. Kalau salah satu sisinya teks, sisi lain otomatis diubah jadi teks.

```krc
# dialek: sungai-penuh
adot depan = "Budi"
adot belakang = "Santoso"
bniakan depan + " " + belakang
bniakan "Umur: " + 20
bniakan "Benar? " + bnia
```

```hasil
Budi Santoso
Umur: 20
Benar? bnia
```

Hati-hati: urutan penting. Kalau kedua sisinya bilangan, `+` menjumlahkan, bukan menyambung.

```krc
# dialek: sungai-penuh
bniakan 1 + 2 + "a"
bniakan "a" + 1 + 2
```

```hasil
3a
a12
```

`panjan` menghitung jumlah huruf dalam teks:

```krc
# dialek: sungai-penuh
bniakan panjan("kerinci")
```

```hasil
7
```

## Fungsi hitung

Setiap operator punya kata Kerinci sebagai fungsi: `tamboh`, `kurang`, `kali`, dan `bagi`. Hasilnya sama dengan operator.

```krc
# dialek: sungai-penuh
bniakan tamboh(2, 3)
bniakan kurang(10, 4)
bniakan kali(6, 7)
bniakan bagi(9, 2)
```

```hasil
5
6
42
4.5
```

## Kesalahan: membagi nol, jenis tidak cocok

```krc-error
# dialek: sungai-penuh
bniakan 10 / 0
```

```hasil
Kesalahan: Dibagi dengan nol
```

```krc-error
# dialek: sungai-penuh
bniakan "a" - 1
```

```hasil
Kesalahan: Operator ''-'' idiak isea dipake ke "a" dan 1
```

## Ringkasan

- `+ - * / %` untuk berhitung; kurung mengatur urutan.
- `+` menyambung teks bila salah satu sisinya teks.
- `panjan(teks)` menghitung huruf.
- `tamboh`, `kurang`, `kali`, `bagi` adalah versi fungsi.

## Latihan

1. Hitung luas persegi panjang 12 kali 5 dan cetak: `Luas: 60`.
2. Berapa sisa 100 dibagi 7?
3. Ubah suhu 30 derajat Celsius ke Fahrenheit dengan rumus `C * 9 / 5 + 32`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-3). Lanjut ke [Pelajaran 4](04-bertanya.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
