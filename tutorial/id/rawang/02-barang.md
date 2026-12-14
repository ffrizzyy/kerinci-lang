# Pelajaran 2: Barang, tempat menyimpan nilai

Program sering perlu mengingat sesuatu. Untuk itu kita membuat **barang** (variabel): wadah bernama yang berisi nilai.

```krc
# dialek: rawang
mendeklerasikan_ubeh umur = 20
nyitek umur
```

```hasil
20
```

Kata `mendeklerasikan_ubeh` membuat wadah baru bernama `umur` dan mengisinya dengan `20`.

## Mengubah isi

Setelah dibuat, isi barang boleh diganti. Tulis namanya saja, tanpa `mendeklerasikan_ubeh`.

```krc
# dialek: rawang
mendeklerasikan_ubeh umur = 20
umur = 21
nyitek umur
umur = umur + 1
nyitek umur
```

```hasil
21
22
```

Baris `umur = umur + 1` artinya: ambil isi `umur`, tambah 1, simpan lagi ke `umur`.

## Barang yang tidak berubah: `mendeklerasikan_konstanta`

Kalau nilainya tidak boleh berubah, pakai `mendeklerasikan_konstanta`.

```krc
# dialek: rawang
mendeklerasikan_konstanta pi = 3.14
nyitek pi
```

```hasil
3.14
```

Mengubahnya akan menimbulkan kesalahan:

```krc-error
# dialek: rawang
mendeklerasikan_konstanta pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' adaleh konstanta ('mendeklerasikan_konstanta') dan idok bise diubeh
```

## Aturan nama

- Boleh berisi huruf, angka, dan `_`, tetapi tidak boleh diawali angka.
- Huruf besar dan kecil dianggap beda: `Umur` dan `umur` adalah dua barang.
- Nama tidak boleh sama dengan kata khusus seperti `kalew` atau `bape_lamiw`.
- Pilih nama yang menjelaskan isinya: `umur_budi` lebih jelas daripada `x`.

Barang harus dibuat dulu sebelum dipakai:

```krc-error
# dialek: rawang
nyitek jumlah
```

```hasil
Kesalahan: Siduik ado namiu jumlah
```

## Jenis nilai

Setiap nilai punya jenis. Fungsi `tipe` memberi tahu jenisnya.

| Contoh | Jenis | Artinya |
|---|---|---|
| `42` | `bilange_bulauk` | bilangan bulat |
| `3.5` | `bilange_decimal` | bilangan desimal |
| `"halo"` | `teks` | teks |
| `[1, 2]` | `daftar` | kumpulan berurutan (Pelajaran 7) |
| `{"a": 1}` | `kamus` | kumpulan berpasangan (Pelajaran 9) |
| `betoi`, `salauh` | `betoi_salauh` | benar atau salah |
| `kusau` | `kusau` | tidak ada nilai |

```krc
# dialek: rawang
nyitek tipe(42)
nyitek tipe(3.5)
nyitek tipe("halo")
nyitek tipe([1, 2])
nyitek tipe({"a": 1})
nyitek tipe(betoi)
nyitek tipe(kusau)
```

```hasil
bilange_bulauk
bilange_decimal
teks
daftar
kamus
betoi_salauh
kusau
```

`betoi` dan `salauh` adalah nilai benar dan salah. `kusau` berarti "tidak ada isinya".

> Catatan: nama jenis untuk `betoi` dan `salauh` saat ini masih `betoi_salauh`, kata sementara dari bahasa Inggris, sampai penutur Kerinci menyumbangkan kata yang tepat.

## Ringkasan

- `mendeklerasikan_ubeh nama = nilai` membuat barang; `nama = nilai` mengubahnya.
- `mendeklerasikan_konstanta` untuk nilai yang tidak boleh berubah.
- `tipe(x)` menyebut jenis nilai.

## Latihan

1. Buat barang `nama` dan `kota`, lalu cetak keduanya.
2. Buat barang `saldo` bernilai 100, tambah 50, lalu cetak.
3. Apa jenis nilai `"42"` dan `42`? Buktikan dengan `tipe`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-2). Lanjut ke [Pelajaran 3](03-berhitung.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
