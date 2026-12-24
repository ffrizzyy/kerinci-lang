# Pelajaran 1: Halo, dunia

Program pertama hampir selalu menampilkan sapaan. Di KerinciLang, kata untuk "cetak" adalah `cetak`.

```krc
# dialek: sungai-liuk
cetak "Halo, dunia"
```

```hasil
Halo, dunia
```

Teks ditulis di antara tanda kutip ganda `"`. Angka ditulis tanpa tanda kutip.

## Beberapa baris

Setiap `cetak` menulis satu baris. Program berjalan dari atas ke bawah.

```krc
# dialek: sungai-liuk
cetak "Halo, dunia"
cetak "Saya belajar KerinciLang"
cetak 2026
```

```hasil
Halo, dunia
Saya belajar KerinciLang
2026
```

## Komentar

Tanda `#` membuat sisa baris menjadi komentar. Komputer mengabaikannya; komentar adalah catatan untuk manusia.

```krc
# dialek: sungai-liuk
# ini komentar, tidak dijalankan
cetak "Halo"   # komentar boleh juga di akhir baris
```

```hasil
Halo
```

## Karakter khusus dalam teks

Di dalam teks, tanda `\` punya arti khusus:

| Tulis | Hasil |
|---|---|
| `\n` | pindah ke baris baru |
| `\t` | tab (jarak lebar) |
| `\"` | tanda kutip |
| `\\` | satu tanda `\` |

```krc
# dialek: sungai-liuk
cetak "baris satu\nbaris dua"
cetak "nama\tumur"
cetak "dia berkata \"halo\""
cetak "C:\\folder\\berkas.txt"
```

```hasil
baris satu
baris dua
nama	umur
dia berkata "halo"
C:\folder\berkas.txt
```

## Kesalahan pertama

Semua orang membuat kesalahan. Pesan kesalahan memberi tahu apa yang perlu diperbaiki. Di sini tanda kutip penutup lupa ditulis:

```krc-error
# dialek: sungai-liuk
cetak "Halo
```

```hasil
Kesalahan: Baris 2: Sidik tau karakter inih '"'
```

Dan di sini `cetak` tidak diberi apa pun untuk dicetak:

```krc-error
# dialek: sungai-liuk
cetak
```

```hasil
Kesalahan: Baris 3: Ideak diduga ''
```

## Ringkasan

- `cetak` menampilkan nilai.
- Teks memakai tanda kutip ganda; angka tidak.
- `#` membuat komentar.
- `\n` membuat baris baru dalam teks.

## Latihan

1. Cetak namamu.
2. Cetak tiga baris puisi pendek dengan satu `cetak` saja (petunjuk: `\n`).
3. Cetak kalimat yang memuat tanda kutip, misalnya: Dia berkata "selamat pagi".

Jawaban: [jawaban.md](jawaban.md#pelajaran-1). Lanjut ke [Pelajaran 2](02-barang.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
