# Pelajaran 1: Halo, dunia

Program pertama hampir selalu menampilkan sapaan. Di KerinciLang, kata untuk "cetak" adalah `bniakan`.

```krc
# dialek: sungai-penuh
bniakan "Halo, dunia"
```

```hasil
Halo, dunia
```

Teks ditulis di antara tanda kutip ganda `"`. Angka ditulis tanpa tanda kutip.

## Beberapa baris

Setiap `bniakan` menulis satu baris. Program berjalan dari atas ke bawah.

```krc
# dialek: sungai-penuh
bniakan "Halo, dunia"
bniakan "Saya belajar KerinciLang"
bniakan 2026
```

```hasil
Halo, dunia
Saya belajar KerinciLang
2026
```

## Komentar

Tanda `#` membuat sisa baris menjadi komentar. Komputer mengabaikannya; komentar adalah catatan untuk manusia.

```krc
# dialek: sungai-penuh
# ini komentar, tidak dijalankan
bniakan "Halo"   # komentar boleh juga di akhir baris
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
# dialek: sungai-penuh
bniakan "baris satu\nbaris dua"
bniakan "nama\tumur"
bniakan "dia berkata \"halo\""
bniakan "C:\\folder\\berkas.txt"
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
# dialek: sungai-penuh
bniakan "Halo
```

```hasil
Kesalahan: Barih 2: Karakter idiak taaw '"'
```

Dan di sini `bniakan` tidak diberi apa pun untuk dicetak:

```krc-error
# dialek: sungai-penuh
bniakan
```

```hasil
Kesalahan: Barih 3: Idiak tentau ''
```

## Ringkasan

- `bniakan` menampilkan nilai.
- Teks memakai tanda kutip ganda; angka tidak.
- `#` membuat komentar.
- `\n` membuat baris baru dalam teks.

## Latihan

1. Cetak namamu.
2. Cetak tiga baris puisi pendek dengan satu `bniakan` saja (petunjuk: `\n`).
3. Cetak kalimat yang memuat tanda kutip, misalnya: Dia berkata "selamat pagi".

Jawaban: [jawaban.md](jawaban.md#pelajaran-1). Lanjut ke [Pelajaran 2](02-barang.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
