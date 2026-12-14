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
# dialek: rawang
nyitek 7 + 3
nyitek 7 - 3
nyitek 7 * 3
nyitek 7 / 2
nyitek 7 % 3
nyitek 8 / 2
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
# dialek: rawang
nyitek 2 + 3 * 4
nyitek (2 + 3) * 4
nyitek 10 - 2 - 3
```

```hasil
14
20
5
```

## Menghitung dengan barang

```krc
# dialek: rawang
mendeklerasikan_ubeh harga = 15000
mendeklerasikan_ubeh jumlah = 3
mendeklerasikan_ubeh total = harga * jumlah
nyitek "Total: " + total
```

```hasil
Total: 45000
```

## Menyambung teks

Tanda `+` juga menyambung teks. Kalau salah satu sisinya teks, sisi lain otomatis diubah jadi teks.

```krc
# dialek: rawang
mendeklerasikan_ubeh depan = "Budi"
mendeklerasikan_ubeh belakang = "Santoso"
nyitek depan + " " + belakang
nyitek "Umur: " + 20
nyitek "Benar? " + betoi
```

```hasil
Budi Santoso
Umur: 20
Benar? betoi
```

Hati-hati: urutan penting. Kalau kedua sisinya bilangan, `+` menjumlahkan, bukan menyambung.

```krc
# dialek: rawang
nyitek 1 + 2 + "a"
nyitek "a" + 1 + 2
```

```hasil
3a
a12
```

`panjau` menghitung jumlah huruf dalam teks:

```krc
# dialek: rawang
nyitek panjau("kerinci")
```

```hasil
7
```

## Fungsi hitung

Setiap operator punya kata Kerinci sebagai fungsi: `tambeh`, `kurang`, `kalui`, dan `bagui`. Hasilnya sama dengan operator.

```krc
# dialek: rawang
nyitek tambeh(2, 3)
nyitek kurang(10, 4)
nyitek kalui(6, 7)
nyitek bagui(9, 2)
```

```hasil
5
6
42
4.5
```

## Kesalahan: membagi nol, jenis tidak cocok

```krc-error
# dialek: rawang
nyitek 10 / 0
```

```hasil
Kesalahan: Baguy jangi nol
```

```krc-error
# dialek: rawang
nyitek "a" - 1
```

```hasil
Kesalahan: Operator '-' idok bise dipake kok "a" janggi 1
```

## Ringkasan

- `+ - * / %` untuk berhitung; kurung mengatur urutan.
- `+` menyambung teks bila salah satu sisinya teks.
- `panjau(teks)` menghitung huruf.
- `tambeh`, `kurang`, `kalui`, `bagui` adalah versi fungsi.

## Latihan

1. Hitung luas persegi panjang 12 kali 5 dan cetak: `Luas: 60`.
2. Berapa sisa 100 dibagi 7?
3. Ubah suhu 30 derajat Celsius ke Fahrenheit dengan rumus `C * 9 / 5 + 32`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-3). Lanjut ke [Pelajaran 4](04-bertanya.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
