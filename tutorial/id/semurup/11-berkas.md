# Pelajaran 11: Berkas

Sejauh ini, semua yang diingat programmu hilang saat program selesai. Dengan **berkas**, program bisa menyimpan data di disk dan membacanya lagi nanti.

## Cara tercepat: `tulih` dan `baco`

```krc
# dialek: semurup
tulih("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
citak baco("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tulih(nama, teks)` membuat berkas, atau **mengganti seluruh isinya** kalau sudah ada.
- `baco(nama)` membaca seluruh isi berkas sebagai satu teks.

## Membuka berkas: `bukak`, `tutup`

Untuk menulis sedikit-sedikit atau menambah di ujung, buka berkasnya dulu dengan `bukak(nama, mode)`. Selesai? `tutup(berkas)`.

| Mode | Arti |
|---|---|
| `"baco"` (bawaan) | membaca |
| `"tulis"` | menulis dari awal (isi lama hilang) |
| `"nambahkah"` | menulis di ujung (isi lama tetap) |

```krc
# dialek: semurup
netapka_variabel f = bukak("log.txt", "tulih")
tulih(f, "baris 1\n")
tulih(f, "baris 2\n")
tutup(f)

netapka_variabel g = bukak("log.txt", "tambah")
tulih(g, "baris 3\n")
tutup(g)

citak baco("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Biasakan menutup berkas dengan `tutup`, terutama sebelum membacanya kembali. (Berkas yang lupa ditutup akan ditutup otomatis saat program berakhir.)

## Membaca baris demi baris

`ntuk ... dalom` pada berkas yang dibuka memberikan satu baris sekali jalan, tanpa tanda baris barunya.

```krc
# dialek: semurup
tulih("data.txt", "satu\ndua\ntiga\n")
netapka_variabel nomor = 1
ntuk baris dalom bukak("data.txt") {
    citak nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Menyimpan dan memuat daftar

Gabungkan dengan `gabung` dan `pecah` dari Pelajaran 10:

```krc
# dialek: semurup
netapka_variabel buah = ["pisang", "apel", "jeruk"]
tulih("buah.txt", gabung(buah, "\n"))

netapka_variabel dibaca = pecah(baco("buah.txt"), "\n")
citak dibaca
citak panjang(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Hati-hati: kalau teks berakhir dengan `\n`, `pecah(teks, "\n")` menghasilkan satu anggota kosong di ujung. Untuk berkas yang berakhir dengan baris baru, lebih aman memakai `ntuk baris dalom bukak(...)`.

## Menghapus berkas

```krc
# dialek: semurup
tulih("sementara.txt", "x")
ngapus_berkas("sementara.txt")
citak "Terhapus"
```

```hasil
Terhapus
```

`ngapus_berkas` hanya menghapus berkas, bukan folder.

## Kalau berkasnya tidak ada

```krc-error
# dialek: semurup
citak baco("tidak-ada.txt")
```

```hasil
Kesalahan: Berkas nyado besubok: tidak-ada.txt
```

Di Pelajaran 12 kamu akan belajar menangani kesalahan ini sehingga program tidak berhenti.

## Hal-hal penting

- Berkas adalah teks UTF-8.
- Nama berkas relatif terhadap folder tempat program dijalankan. Di Windows, tulis pemisah folder sebagai `/` (`"data/nilai.txt"`) atau ganda (`"data\\nilai.txt"`).
- `tulih(berkas, nilai)` menulis bilangan dan daftar juga, dengan tampilan seperti `citak`.
- Berkas hanya bisa dipakai selama terbuka. Memakai berkas yang sudah ditutup adalah kesalahan.

## Ringkasan

- `tulih(nama, teks)` dan `baco(nama)` untuk cara cepat.
- `bukak(nama, mode)` dengan mode `"baco"`, `"tulis"`, `"nambahkah"`, lalu `tutup`.
- `ntuk baris dalom bukak(nama)` untuk membaca per baris.
- `ngapus_berkas(nama)` menghapus berkas.

## Latihan

1. Tulis tiga nama ke berkas, satu per baris, lalu baca dan cetak.
2. Hitung jumlah baris dalam sebuah berkas.
3. Tambahkan bilangan 1 sampai 5 ke berkas, satu per baris, memakai perulangan, lalu cetak isinya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-11). Lanjut ke [Pelajaran 12](12-kesalahan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
