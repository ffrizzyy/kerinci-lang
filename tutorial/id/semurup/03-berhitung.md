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
# dialek: semurup
citak 7 + 3
citak 7 - 3
citak 7 * 3
citak 7 / 2
citak 7 % 3
citak 8 / 2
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
# dialek: semurup
citak 2 + 3 * 4
citak (2 + 3) * 4
citak 10 - 2 - 3
```

```hasil
14
20
5
```

## Menghitung dengan barang

```krc
# dialek: semurup
netapka_variabel harga = 15000
netapka_variabel jumlah = 3
netapka_variabel total = harga * jumlah
citak "Total: " + total
```

```hasil
Total: 45000
```

## Menyambung teks

Tanda `+` juga menyambung teks. Kalau salah satu sisinya teks, sisi lain otomatis diubah jadi teks.

```krc
# dialek: semurup
netapka_variabel depan = "Budi"
netapka_variabel belakang = "Santoso"
citak depan + " " + belakang
citak "Umur: " + 20
citak "Benar? " + betul
```

```hasil
Budi Santoso
Umur: 20
Benar? betul
```

Hati-hati: urutan penting. Kalau kedua sisinya bilangan, `+` menjumlahkan, bukan menyambung.

```krc
# dialek: semurup
citak 1 + 2 + "a"
citak "a" + 1 + 2
```

```hasil
3a
a12
```

`panjang` menghitung jumlah huruf dalam teks:

```krc
# dialek: semurup
citak panjang("kerinci")
```

```hasil
7
```

## Fungsi hitung

Setiap operator punya kata Kerinci sebagai fungsi: `tambah`, `kurang`, `kali`, dan `bagi`. Hasilnya sama dengan operator.

```krc
# dialek: semurup
citak tambah(2, 3)
citak kurang(10, 4)
citak kali(6, 7)
citak bagi(9, 2)
```

```hasil
5
6
42
4.5
```

## Kesalahan: membagi nol, jenis tidak cocok

```krc-error
# dialek: semurup
citak 10 / 0
```

```hasil
Kesalahan: Pembagian nge nol
```

```krc-error
# dialek: semurup
citak "a" - 1
```

```hasil
Kesalahan: Operator '-' nyendak dipakai kek "a" dan 1
```

## Ringkasan

- `+ - * / %` untuk berhitung; kurung mengatur urutan.
- `+` menyambung teks bila salah satu sisinya teks.
- `panjang(teks)` menghitung huruf.
- `tambah`, `kurang`, `kali`, `bagi` adalah versi fungsi.

## Latihan

1. Hitung luas persegi panjang 12 kali 5 dan cetak: `Luas: 60`.
2. Berapa sisa 100 dibagi 7?
3. Ubah suhu 30 derajat Celsius ke Fahrenheit dengan rumus `C * 9 / 5 + 32`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-3). Lanjut ke [Pelajaran 4](04-bertanya.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
