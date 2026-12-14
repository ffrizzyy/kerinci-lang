# Pelajaran 4: Bertanya kepada pengguna

`tamek()` menunggu pengguna mengetik sesuatu, lalu mengembalikannya sebagai teks.

```krc masukan=Budi
# dialek: rawang
nyitek "Siapa namamu?"
mendeklerasikan_ubeh nama = tamek()
nyitek "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(Contoh ini dijalankan dengan masukan `Budi`, seolah-olah pengguna mengetik "Budi".)

## Masukan selalu berupa teks

Walau pengguna mengetik angka, `tamek()` memberikan **teks**. Ini jebakan umum:

```krc masukan=20
# dialek: rawang
nyitek "Umur?"
mendeklerasikan_ubeh umur = tamek()
nyitek tipe(umur)
nyitek umur + 1
```

```hasil
Umur?
teks
201
```

`"20" + 1` menyambung teks, hasilnya `"201"`. Untuk menghitung, ubah dulu jadi bilangan dengan `bilange_bulauk`.

```krc masukan=20
# dialek: rawang
nyitek "Umur?"
mendeklerasikan_ubeh umur = bilange_bulauk(tamek())
nyitek tipe(umur)
nyitek "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilange_bulauk
Tahun depan: 21
```

## Fungsi pengubah jenis

| Fungsi | Mengubah menjadi | Contoh | Hasil |
|---|---|---|---|
| `bilange_bulauk(x)` | bilangan bulat | `bilange_bulauk("42")` | `42` |
| `bilange_bulauk(x)` | (desimal dipotong) | `bilange_bulauk(3.7)` | `3` |
| `decimal(x)` | desimal | `decimal("2.5")` | `2.5` |
| `teks(x)` | teks | `teks(12)` | `"12"` |

```krc
# dialek: rawang
nyitek bilange_bulauk("42") + 1
nyitek bilange_bulauk(3.7)
nyitek decimal("2.5") * 2
nyitek teks(12) + "!"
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
# dialek: rawang
mendeklerasikan_ubeh umur = bilange_bulauk(tamek())
nyitek umur
```

```hasil
Kesalahan: Ndok di ubeh "dua puluh" jadiu bilange_bulauk
```

Di [Pelajaran 12](12-kesalahan.md) kamu akan belajar menangani kesalahan seperti ini dengan baik.

## Contoh: kalkulator kecil

```krc masukan=8|5
# dialek: rawang
nyitek "Bilangan pertama?"
mendeklerasikan_ubeh a = bilange_bulauk(tamek())
nyitek "Bilangan kedua?"
mendeklerasikan_ubeh b = bilange_bulauk(tamek())
nyitek a + " + " + b + " = " + (a + b)
nyitek a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Ringkasan

- `tamek()` membaca satu baris sebagai teks.
- `bilange_bulauk`, `decimal`, dan `teks` mengubah jenis.
- Ubah masukan sebelum menghitung.

## Latihan

1. Tanyakan nama dan kota, lalu cetak: `Budi tinggal di Sungai Penuh`.
2. Tanyakan dua bilangan dan cetak rata-ratanya.
3. Tanyakan panjang sisi persegi, cetak luasnya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-4). Lanjut ke [Pelajaran 5](05-keputusan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
