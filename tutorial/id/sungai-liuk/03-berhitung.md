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
# dialek: sungai-liuk
cetak 7 + 3
cetak 7 - 3
cetak 7 * 3
cetak 7 / 2
cetak 7 % 3
cetak 8 / 2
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
# dialek: sungai-liuk
cetak 2 + 3 * 4
cetak (2 + 3) * 4
cetak 10 - 2 - 3
```

```hasil
14
20
5
```

## Menghitung dengan barang

```krc
# dialek: sungai-liuk
jeloehkan_variable harga = 15000
jeloehkan_variable jumlah = 3
jeloehkan_variable total = harga * jumlah
cetak "Total: " + total
```

```hasil
Total: 45000
```

## Menyambung teks

Tanda `+` juga menyambung teks. Kalau salah satu sisinya teks, sisi lain otomatis diubah jadi teks.

```krc
# dialek: sungai-liuk
jeloehkan_variable depan = "Budi"
jeloehkan_variable belakang = "Santoso"
cetak depan + " " + belakang
cetak "Umur: " + 20
cetak "Benar? " + betew
```

```hasil
Budi Santoso
Umur: 20
Benar? betew
```

Hati-hati: urutan penting. Kalau kedua sisinya bilangan, `+` menjumlahkan, bukan menyambung.

```krc
# dialek: sungai-liuk
cetak 1 + 2 + "a"
cetak "a" + 1 + 2
```

```hasil
3a
a12
```

`panjong` menghitung jumlah huruf dalam teks:

```krc
# dialek: sungai-liuk
cetak panjong("kerinci")
```

```hasil
7
```

## Fungsi hitung

Setiap operator punya kata Kerinci sebagai fungsi: `tambah`, `kuhang`, `kali`, dan `bagi`. Hasilnya sama dengan operator.

```krc
# dialek: sungai-liuk
cetak tambah(2, 3)
cetak kuhang(10, 4)
cetak kali(6, 7)
cetak bagi(9, 2)
```

```hasil
5
6
42
4.5
```

## Kesalahan: membagi nol, jenis tidak cocok

```krc-error
# dialek: sungai-liuk
cetak 10 / 0
```

```hasil
Kesalahan: Pembagian dengu nol
```

```krc-error
# dialek: sungai-liuk
cetak "a" - 1
```

```hasil
Kesalahan: Operator ''-'' ideak bisa dipaki dengu "a" dengu 1
```

## Ringkasan

- `+ - * / %` untuk berhitung; kurung mengatur urutan.
- `+` menyambung teks bila salah satu sisinya teks.
- `panjong(teks)` menghitung huruf.
- `tambah`, `kuhang`, `kali`, `bagi` adalah versi fungsi.

## Latihan

1. Hitung luas persegi panjang 12 kali 5 dan cetak: `Luas: 60`.
2. Berapa sisa 100 dibagi 7?
3. Ubah suhu 30 derajat Celsius ke Fahrenheit dengan rumus `C * 9 / 5 + 32`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-3). Lanjut ke [Pelajaran 4](04-bertanya.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
