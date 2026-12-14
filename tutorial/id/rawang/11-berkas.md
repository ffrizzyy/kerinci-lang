# Pelajaran 11: Berkas

Sejauh ini, semua yang diingat programmu hilang saat program selesai. Dengan **berkas**, program bisa menyimpan data di disk dan membacanya lagi nanti.

## Cara tercepat: `tuloh` dan `baco`

```krc
# dialek: rawang
tuloh("catatan.txt", "Belajar KerinciLang\nHari ini membuat program\n")
nyitek baco("catatan.txt")
```

```hasil
Belajar KerinciLang
Hari ini membuat program
```

- `tuloh(nama, teks)` membuat berkas, atau **mengganti seluruh isinya** kalau sudah ada.
- `baco(nama)` membaca seluruh isi berkas sebagai satu teks.

## Membuka berkas: `bukek`, `tutangk`

Untuk menulis sedikit-sedikit atau menambah di ujung, buka berkasnya dulu dengan `bukek(nama, mode)`. Selesai? `tutangk(berkas)`.

| Mode | Arti |
|---|---|
| `"baco"` (bawaan) | membaca |
| `"tulis"` | menulis dari awal (isi lama hilang) |
| `"nambahkah"` | menulis di ujung (isi lama tetap) |

```krc
# dialek: rawang
mendeklerasikan_ubeh f = bukek("log.txt", "nuloh")
tuloh(f, "baris 1\n")
tuloh(f, "baris 2\n")
tutangk(f)

mendeklerasikan_ubeh g = bukek("log.txt", "tambeh")
tuloh(g, "baris 3\n")
tutangk(g)

nyitek baco("log.txt")
```

```hasil
baris 1
baris 2
baris 3
```

Biasakan menutup berkas dengan `tutangk`, terutama sebelum membacanya kembali. (Berkas yang lupa ditutup akan ditutup otomatis saat program berakhir.)

## Membaca baris demi baris

`ndek ... dali` pada berkas yang dibuka memberikan satu baris sekali jalan, tanpa tanda baris barunya.

```krc
# dialek: rawang
tuloh("data.txt", "satu\ndua\ntiga\n")
mendeklerasikan_ubeh nomor = 1
ndek baris dali bukek("data.txt") {
    nyitek nomor + ". " + baris
    nomor = nomor + 1
}
```

```hasil
1. satu
2. dua
3. tiga
```

## Menyimpan dan memuat daftar

Gabungkan dengan `selumpok` dan `pecauh` dari Pelajaran 10:

```krc
# dialek: rawang
mendeklerasikan_ubeh buah = ["pisang", "apel", "jeruk"]
tuloh("buah.txt", selumpok(buah, "\n"))

mendeklerasikan_ubeh dibaca = pecauh(baco("buah.txt"), "\n")
nyitek dibaca
nyitek panjau(dibaca)
```

```hasil
["pisang", "apel", "jeruk"]
3
```

Hati-hati: kalau teks berakhir dengan `\n`, `pecauh(teks, "\n")` menghasilkan satu anggota kosong di ujung. Untuk berkas yang berakhir dengan baris baru, lebih aman memakai `ndek baris dali bukek(...)`.

## Menghapus berkas

```krc
# dialek: rawang
tuloh("sementara.txt", "x")
ngapuih_berkas("sementara.txt")
nyitek "Terhapus"
```

```hasil
Terhapus
```

`ngapuih_berkas` hanya menghapus berkas, bukan folder.

## Kalau berkasnya tidak ada

```krc-error
# dialek: rawang
nyitek baco("tidak-ada.txt")
```

```hasil
Kesalahan: Berkas sduik basubeuk: tidak-ada.txt
```

Di Pelajaran 12 kamu akan belajar menangani kesalahan ini sehingga program tidak berhenti.

## Hal-hal penting

- Berkas adalah teks UTF-8.
- Nama berkas relatif terhadap folder tempat program dijalankan. Di Windows, tulis pemisah folder sebagai `/` (`"data/nilai.txt"`) atau ganda (`"data\\nilai.txt"`).
- `tuloh(berkas, nilai)` menulis bilangan dan daftar juga, dengan tampilan seperti `nyitek`.
- Berkas hanya bisa dipakai selama terbuka. Memakai berkas yang sudah ditutup adalah kesalahan.

## Ringkasan

- `tuloh(nama, teks)` dan `baco(nama)` untuk cara cepat.
- `bukek(nama, mode)` dengan mode `"baco"`, `"tulis"`, `"nambahkah"`, lalu `tutangk`.
- `ndek baris dali bukek(nama)` untuk membaca per baris.
- `ngapuih_berkas(nama)` menghapus berkas.

## Latihan

1. Tulis tiga nama ke berkas, satu per baris, lalu baca dan cetak.
2. Hitung jumlah baris dalam sebuah berkas.
3. Tambahkan bilangan 1 sampai 5 ke berkas, satu per baris, memakai perulangan, lalu cetak isinya.

Jawaban: [jawaban.md](jawaban.md#pelajaran-11). Lanjut ke [Pelajaran 12](12-kesalahan.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
