# Pelajaran 2: Barang, tempat menyimpan nilai

Program sering perlu mengingat sesuatu. Untuk itu kita membuat **barang** (variabel): wadah bernama yang berisi nilai.

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 20
cetak umur
```

```hasil
20
```

Kata `jeloehkan_variable` membuat wadah baru bernama `umur` dan mengisinya dengan `20`.

## Mengubah isi

Setelah dibuat, isi barang boleh diganti. Tulis namanya saja, tanpa `jeloehkan_variable`.

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 20
umur = 21
cetak umur
umur = umur + 1
cetak umur
```

```hasil
21
22
```

Baris `umur = umur + 1` artinya: ambil isi `umur`, tambah 1, simpan lagi ke `umur`.

## Barang yang tidak berubah: `jeloehkan_konstan`

Kalau nilainya tidak boleh berubah, pakai `jeloehkan_konstan`.

```krc
# dialek: sungai-liuk
jeloehkan_konstan pi = 3.14
cetak pi
```

```hasil
3.14
```

Mengubahnya akan menimbulkan kesalahan:

```krc-error
# dialek: sungai-liuk
jeloehkan_konstan pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' adalah konstanta ('jeloehkan_konstan'), dan tidak pandai diubah
```

## Aturan nama

- Boleh berisi huruf, angka, dan `_`, tetapi tidak boleh diawali angka.
- Huruf besar dan kecil dianggap beda: `Umur` dan `umur` adalah dua barang.
- Nama tidak boleh sama dengan kata khusus seperti `kalu` atau `selamu`.
- Pilih nama yang menjelaskan isinya: `umur_budi` lebih jelas daripada `x`.

Barang harus dibuat dulu sebelum dipakai:

```krc-error
# dialek: sungai-liuk
cetak jumlah
```

```hasil
Kesalahan: Namu lau dijeloahkan: jumlah
```

## Jenis nilai

Setiap nilai punya jenis. Fungsi `tipe` memberi tahu jenisnya.

| Contoh | Jenis | Artinya |
|---|---|---|
| `42` | `bilangan_buloik` | bilangan bulat |
| `3.5` | `bilangan_desimal` | bilangan desimal |
| `"halo"` | `katu` | teks |
| `[1, 2]` | `daftar` | kumpulan berurutan (Pelajaran 7) |
| `{"a": 1}` | `kamus` | kumpulan berpasangan (Pelajaran 9) |
| `betew`, `saloah` | `boolean` | benar atau salah |
| `kusaw` | `kusaw` | tidak ada nilai |

```krc
# dialek: sungai-liuk
cetak tipe(42)
cetak tipe(3.5)
cetak tipe("halo")
cetak tipe([1, 2])
cetak tipe({"a": 1})
cetak tipe(betew)
cetak tipe(kusaw)
```

```hasil
bilangan_buloik
bilangan_desimal
katu
daftar
kamus
boolean
kusaw
```

`betew` dan `saloah` adalah nilai benar dan salah. `kusaw` berarti "tidak ada isinya".

> Catatan: nama jenis untuk `betew` dan `saloah` saat ini masih `boolean`, kata sementara dari bahasa Inggris, sampai penutur Kerinci menyumbangkan kata yang tepat.

## Ringkasan

- `jeloehkan_variable nama = nilai` membuat barang; `nama = nilai` mengubahnya.
- `jeloehkan_konstan` untuk nilai yang tidak boleh berubah.
- `tipe(x)` menyebut jenis nilai.

## Latihan

1. Buat barang `nama` dan `kota`, lalu cetak keduanya.
2. Buat barang `saldo` bernilai 100, tambah 50, lalu cetak.
3. Apa jenis nilai `"42"` dan `42`? Buktikan dengan `tipe`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-2). Lanjut ke [Pelajaran 3](03-berhitung.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
