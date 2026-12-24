# Pelajaran 4: Bertanya kepada pengguna

`tamokkan()` menunggu pengguna mengetik sesuatu, lalu mengembalikannya sebagai teks.

```krc masukan=Budi
# dialek: sungai-penuh
bniakan "Siapa namamu?"
adot nama = tamokkan()
bniakan "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(Contoh ini dijalankan dengan masukan `Budi`, seolah-olah pengguna mengetik "Budi".)

## Masukan selalu berupa teks

Walau pengguna mengetik angka, `tamokkan()` memberikan **teks**. Ini jebakan umum:

```krc masukan=20
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = tamokkan()
bniakan ntuk(umur)
bniakan umur + 1
```

```hasil
Umur?
tulih
201
```

`"20" + 1` menyambung teks, hasilnya `"201"`. Untuk menghitung, ubah dulu jadi bilangan dengan `bulangan_buliak`.

```krc masukan=20
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = bulangan_buliak(tamokkan())
bniakan ntuk(umur)
bniakan "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilangan_buliak
Tahun depan: 21
```

## Fungsi pengubah jenis

| Fungsi | Mengubah menjadi | Contoh | Hasil |
|---|---|---|---|
| `bulangan_buliak(x)` | bilangan bulat | `bulangan_buliak("42")` | `42` |
| `bulangan_buliak(x)` | (desimal dipotong) | `bulangan_buliak(3.7)` | `3` |
| `desimal(x)` | desimal | `desimal("2.5")` | `2.5` |
| `teks(x)` | teks | `teks(12)` | `"12"` |

```krc
# dialek: sungai-penuh
bniakan bulangan_buliak("42") + 1
bniakan bulangan_buliak(3.7)
bniakan desimal("2.5") * 2
bniakan teks(12) + "!"
```

```hasil
43
3
5.0
12!
```

## Kalau masukan tidak bisa diubah

Mengubah "dua puluh" menjadi bilangan tidak mungkin, dan programmu berhenti dengan pesan kesalahan:

```krc-error masukan=dua puluh
# dialek: sungai-penuh
adot umur = bulangan_buliak(tamokkan())
bniakan umur
```

```hasil
Kesalahan: Idiak isea ngubiah "dua puluh" jadi bulangan_buliak
```

Di [Pelajaran 12](12-kesalahan.md) kamu akan belajar menangani kesalahan seperti ini dengan baik.

## Contoh: kalkulator kecil

```krc masukan=8|5
# dialek: sungai-penuh
bniakan "Bilangan pertama?"
adot a = bulangan_buliak(tamokkan())
bniakan "Bilangan kedua?"
adot b = bulangan_buliak(tamokkan())
bniakan a + " + " + b + " = " + (a + b)
bniakan a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Ringkasan

- `tamokkan()` membaca satu baris sebagai teks.
- `bulangan_buliak`, `desimal`, dan `teks` mengubah jenis.
- Ubah masukan sebelum menghitung.

## Latihan

1. Tanyakan nama dan kota, lalu cetak: `Budi tinggal di Sungai Penuh`.
2. Tanyakan dua bilangan dan cetak rata-ratanya.
3. Tanyakan panjang sisi persegi, cetak luasnya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-4). Lanjut ke [Pelajaran 5](05-keputusan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
