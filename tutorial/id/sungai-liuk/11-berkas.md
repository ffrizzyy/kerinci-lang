# Pelajaran 11: Berkas

Sejauh ini, semua yang diingat programmu hilang saat program selesai. Dengan **berkas**, program bisa menyimpan data di disk dan membacanya lagi nanti.

## Cara tercepat: `tulas` dan `bacew`

```krc
# dialek: sungai-liuk
tulas("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
cetak bacew("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tulas(nama, teks)` membuat berkas, atau **mengganti seluruh isinya** kalau sudah ada.
- `bacew(nama)` membaca seluruh isi berkas sebagai satu teks.

## Membuka berkas: `bukeak`, `tutamp`

Untuk menulis sedikit-sedikit atau menambah di ujung, buka berkasnya dulu dengan `bukeak(nama, mode)`. Selesai? `tutamp(berkas)`.

| Mode | Arti |
|---|---|
| `"baco"` (bawaan) | membaca |
| `"tulis"` | menulis dari awal (isi lama hilang) |
| `"nambahkah"` | menulis di ujung (isi lama tetap) |

```krc
# dialek: sungai-liuk
jeloehkan_variable f = bukeak("log.txt", "tulas")
tulas(f, "baris 1\n")
tulas(f, "baris 2\n")
tutamp(f)

jeloehkan_variable g = bukeak("log.txt", "tambuh")
tulas(g, "baris 3\n")
tutamp(g)

cetak bacew("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Biasakan menutup berkas dengan `tutamp`, terutama sebelum membacanya kembali. (Berkas yang lupa ditutup akan ditutup otomatis saat program berakhir.)

## Membaca baris demi baris

`untuk ... dalong` pada berkas yang dibuka memberikan satu baris sekali jalan, tanpa tanda baris barunya.

```krc
# dialek: sungai-liuk
tulas("data.txt", "satu\ndua\ntiga\n")
jeloehkan_variable nomor = 1
untuk baris dalong bukeak("data.txt") {
    cetak nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Menyimpan dan memuat daftar

Gabungkan dengan `disatu` dan `pisah` dari Pelajaran 10:

```krc
# dialek: sungai-liuk
jeloehkan_variable buah = ["pisang", "apel", "jeruk"]
tulas("buah.txt", disatu(buah, "\n"))

jeloehkan_variable dibaca = pisah(bacew("buah.txt"), "\n")
cetak dibaca
cetak panjong(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Hati-hati: kalau teks berakhir dengan `\n`, `pisah(teks, "\n")` menghasilkan satu anggota kosong di ujung. Untuk berkas yang berakhir dengan baris baru, lebih aman memakai `untuk baris dalong bukeak(...)`.

## Menghapus berkas

```krc
# dialek: sungai-liuk
tulas("sementara.txt", "x")
ngapus_berkas("sementara.txt")
cetak "Terhapus"
```

```hasil
Terhapus
```

`ngapus_berkas` hanya menghapus berkas, bukan folder.

## Kalau berkasnya tidak ada

```krc-error
# dialek: sungai-liuk
cetak bacew("tidak-ada.txt")
```

```hasil
Kesalahan: Berkas sidik basobok: tidak-ada.txt
```

Di Pelajaran 12 kamu akan belajar menangani kesalahan ini sehingga program tidak berhenti.

## Hal-hal penting

- Berkas adalah teks UTF-8.
- Nama berkas relatif terhadap folder tempat program dijalankan. Di Windows, tulis pemisah folder sebagai `/` (`"data/nilai.txt"`) atau ganda (`"data\\nilai.txt"`).
- `tulas(berkas, nilai)` menulis bilangan dan daftar juga, dengan tampilan seperti `cetak`.
- Berkas hanya bisa dipakai selama terbuka. Memakai berkas yang sudah ditutup adalah kesalahan.

## Ringkasan

- `tulas(nama, teks)` dan `bacew(nama)` untuk cara cepat.
- `bukeak(nama, mode)` dengan mode `"baco"`, `"tulis"`, `"nambahkah"`, lalu `tutamp`.
- `untuk baris dalong bukeak(nama)` untuk membaca per baris.
- `ngapus_berkas(nama)` menghapus berkas.

## Latihan

1. Tulis tiga nama ke berkas, satu per baris, lalu baca dan cetak.
2. Hitung jumlah baris dalam sebuah berkas.
3. Tambahkan bilangan 1 sampai 5 ke berkas, satu per baris, memakai perulangan, lalu cetak isinya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-11). Lanjut ke [Pelajaran 12](12-kesalahan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
