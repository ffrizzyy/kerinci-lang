# Pelajaran 4: Bertanya kepada pengguna

`masukan()` menunggu pengguna mengetik sesuatu, lalu mengembalikannya sebagai teks.

```krc masukan=Budi
# dialek: sungai-liuk
cetak "Siapa namamu?"
jeloehkan_variable nama = masukan()
cetak "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(Contoh ini dijalankan dengan masukan `Budi`, seolah-olah pengguna mengetik "Budi".)

## Masukan selalu berupa teks

Walau pengguna mengetik angka, `masukan()` memberikan **teks**. Ini jebakan umum:

```krc masukan=20
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = masukan()
cetak tipe(umur)
cetak umur + 1
```

```hasil
Umur?
katu
201
```

`"20" + 1` menyambung teks, hasilnya `"201"`. Untuk menghitung, ubah dulu jadi bilangan dengan `bilangan_buloik`.

```krc masukan=20
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = bilangan_buloik(masukan())
cetak tipe(umur)
cetak "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilangan_buloik
Tahun depan: 21
```

## Fungsi pengubah jenis

| Fungsi | Mengubah menjadi | Contoh | Hasil |
|---|---|---|---|
| `bilangan_buloik(x)` | bilangan bulat | `bilangan_buloik("42")` | `42` |
| `bilangan_buloik(x)` | (desimal dipotong) | `bilangan_buloik(3.7)` | `3` |
| `desimal(x)` | desimal | `desimal("2.5")` | `2.5` |
| `katu(x)` | teks | `katu(12)` | `"12"` |

```krc
# dialek: sungai-liuk
cetak bilangan_buloik("42") + 1
cetak bilangan_buloik(3.7)
cetak desimal("2.5") * 2
cetak katu(12) + "!"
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
# dialek: sungai-liuk
jeloehkan_variable umur = bilangan_buloik(masukan())
cetak umur
```

```hasil
Kesalahan: Ideak bisa ngubah "dua puluh" jadi bilangan_buloik
```

Di [Pelajaran 12](12-kesalahan.md) kamu akan belajar menangani kesalahan seperti ini dengan baik.

## Contoh: kalkulator kecil

```krc masukan=8|5
# dialek: sungai-liuk
cetak "Bilangan pertama?"
jeloehkan_variable a = bilangan_buloik(masukan())
cetak "Bilangan kedua?"
jeloehkan_variable b = bilangan_buloik(masukan())
cetak a + " + " + b + " = " + (a + b)
cetak a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Ringkasan

- `masukan()` membaca satu baris sebagai teks.
- `bilangan_buloik`, `desimal`, dan `katu` mengubah jenis.
- Ubah masukan sebelum menghitung.

## Latihan

1. Tanyakan nama dan kota, lalu cetak: `Budi tinggal di Sungai Penuh`.
2. Tanyakan dua bilangan dan cetak rata-ratanya.
3. Tanyakan panjang sisi persegi, cetak luasnya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-4). Lanjut ke [Pelajaran 5](05-keputusan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
