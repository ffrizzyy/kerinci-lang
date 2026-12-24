# Pelajaran 11: Berkas

Sejauh ini, semua yang diingat programmu hilang saat program selesai. Dengan **berkas**, program bisa menyimpan data di disk dan membacanya lagi nanti.

## Cara tercepat: `tulih` dan `baco`

```krc
# dialek: sungai-penuh
tulih("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
bniakan baco("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tulih(nama, teks)` membuat berkas, atau **mengganti seluruh isinya** kalau sudah ada.
- `baco(nama)` membaca seluruh isi berkas sebagai satu teks.

## Membuka berkas: `bukiak`, `tutauk`

Untuk menulis sedikit-sedikit atau menambah di ujung, buka berkasnya dulu dengan `bukiak(nama, mode)`. Selesai? `tutauk(berkas)`.

| Mode | Arti |
|---|---|
| `"baco"` (bawaan) | membaca |
| `"tulis"` | menulis dari awal (isi lama hilang) |
| `"nambahkah"` | menulis di ujung (isi lama tetap) |

```krc
# dialek: sungai-penuh
adot f = bukiak("log.txt", "nulaih")
tulih(f, "baris 1\n")
tulih(f, "baris 2\n")
tutauk(f)

adot g = bukiak("log.txt", "tamboh")
tulih(g, "baris 3\n")
tutauk(g)

bniakan baco("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Biasakan menutup berkas dengan `tutauk`, terutama sebelum membacanya kembali. (Berkas yang lupa ditutup akan ditutup otomatis saat program berakhir.)

## Membaca baris demi baris

`ndok ... dalon` pada berkas yang dibuka memberikan satu baris sekali jalan, tanpa tanda baris barunya.

```krc
# dialek: sungai-penuh
tulih("data.txt", "satu\ndua\ntiga\n")
adot nomor = 1
ndok baris dalon bukiak("data.txt") {
    bniakan nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Menyimpan dan memuat daftar

Gabungkan dengan `gabun` dan `pcah` dari Pelajaran 10:

```krc
# dialek: sungai-penuh
adot buah = ["pisang", "apel", "jeruk"]
tulih("buah.txt", gabun(buah, "\n"))

adot dibaca = pcah(baco("buah.txt"), "\n")
bniakan dibaca
bniakan panjan(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Hati-hati: kalau teks berakhir dengan `\n`, `pcah(teks, "\n")` menghasilkan satu anggota kosong di ujung. Untuk berkas yang berakhir dengan baris baru, lebih aman memakai `ndok baris dalon bukiak(...)`.

## Menghapus berkas

```krc
# dialek: sungai-penuh
tulih("sementara.txt", "x")
ngapuh_alak("sementara.txt")
bniakan "Terhapus"
```

```hasil
Terhapus
```

`ngapuh_alak` hanya menghapus berkas, bukan folder.

## Kalau berkasnya tidak ada

```krc-error
# dialek: sungai-penuh
bniakan baco("tidak-ada.txt")
```

```hasil
Kesalahan: Alak nio di suo: tidak-ada.txt
```

Di Pelajaran 12 kamu akan belajar menangani kesalahan ini sehingga program tidak berhenti.

## Hal-hal penting

- Berkas adalah teks UTF-8.
- Nama berkas relatif terhadap folder tempat program dijalankan. Di Windows, tulis pemisah folder sebagai `/` (`"data/nilai.txt"`) atau ganda (`"data\\nilai.txt"`).
- `tulih(berkas, nilai)` menulis bilangan dan daftar juga, dengan tampilan seperti `bniakan`.
- Berkas hanya bisa dipakai selama terbuka. Memakai berkas yang sudah ditutup adalah kesalahan.

## Ringkasan

- `tulih(nama, teks)` dan `baco(nama)` untuk cara cepat.
- `bukiak(nama, mode)` dengan mode `"baco"`, `"tulis"`, `"nambahkah"`, lalu `tutauk`.
- `ndok baris dalon bukiak(nama)` untuk membaca per baris.
- `ngapuh_alak(nama)` menghapus berkas.

## Latihan

1. Tulis tiga nama ke berkas, satu per baris, lalu baca dan cetak.
2. Hitung jumlah baris dalam sebuah berkas.
3. Tambahkan bilangan 1 sampai 5 ke berkas, satu per baris, memakai perulangan, lalu cetak isinya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-11). Lanjut ke [Pelajaran 12](12-kesalahan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
