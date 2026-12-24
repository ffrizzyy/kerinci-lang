# Pelajaran 2: Barang, tempat menyimpan nilai

Program sering perlu mengingat sesuatu. Untuk itu kita membuat **barang** (variabel): wadah bernama yang berisi nilai.

```krc
# dialek: sungai-penuh
adot umur = 20
bniakan umur
```

```hasil
20
```

Kata `adot` membuat wadah baru bernama `umur` dan mengisinya dengan `20`.

## Mengubah isi

Setelah dibuat, isi barang boleh diganti. Tulis namanya saja, tanpa `adot`.

```krc
# dialek: sungai-penuh
adot umur = 20
umur = 21
bniakan umur
umur = umur + 1
bniakan umur
```

```hasil
21
22
```

Baris `umur = umur + 1` artinya: ambil isi `umur`, tambah 1, simpan lagi ke `umur`.

## Barang yang tidak berubah: `adot_konstanta`

Kalau nilainya tidak boleh berubah, pakai `adot_konstanta`.

```krc
# dialek: sungai-penuh
adot_konstanta pi = 3.14
bniakan pi
```

```hasil
3.14
```

Mengubahnya akan menimbulkan kesalahan:

```krc-error
# dialek: sungai-penuh
adot_konstanta pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' adalah konstanta ('adot_konstanta') dan idak isea di ubiah
```

## Aturan nama

- Boleh berisi huruf, angka, dan `_`, tetapi tidak boleh diawali angka.
- Huruf besar dan kecil dianggap beda: `Umur` dan `umur` adalah dua barang.
- Nama tidak boleh sama dengan kata khusus seperti `kalo` atau `salamo`.
- Pilih nama yang menjelaskan isinya: `umur_budi` lebih jelas daripada `x`.

Barang harus dibuat dulu sebelum dipakai:

```krc-error
# dialek: sungai-penuh
bniakan jumlah
```

```hasil
Kesalahan: Namo long didefinisikan: jumlah
```

## Jenis nilai

Setiap nilai punya jenis. Fungsi `ntuk` memberi tahu jenisnya.

| Contoh | Jenis | Artinya |
|---|---|---|
| `42` | `bilangan_buliak` | bilangan bulat |
| `3.5` | `bilangan_desimal` | bilangan desimal |
| `"halo"` | `tulih` | teks |
| `[1, 2]` | `daftar` | kumpulan berurutan (Pelajaran 7) |
| `{"a": 1}` | `kamus` | kumpulan berpasangan (Pelajaran 9) |
| `bnia`, `salah` | `piki` | benar atau salah |
| `kuso` | `kuso` | tidak ada nilai |

```krc
# dialek: sungai-penuh
bniakan ntuk(42)
bniakan ntuk(3.5)
bniakan ntuk("halo")
bniakan ntuk([1, 2])
bniakan ntuk({"a": 1})
bniakan ntuk(bnia)
bniakan ntuk(kuso)
```

```hasil
bilangan_buliak
bilangan_desimal
tulih
daftar
kamus
piki
kuso
```

`bnia` dan `salah` adalah nilai benar dan salah. `kuso` berarti "tidak ada isinya".

> Catatan: nama jenis untuk `bnia` dan `salah` saat ini masih `piki`, kata sementara dari bahasa Inggris, sampai penutur Kerinci menyumbangkan kata yang tepat.

## Ringkasan

- `adot nama = nilai` membuat barang; `nama = nilai` mengubahnya.
- `adot_konstanta` untuk nilai yang tidak boleh berubah.
- `ntuk(x)` menyebut jenis nilai.

## Latihan

1. Buat barang `nama` dan `kota`, lalu cetak keduanya.
2. Buat barang `saldo` bernilai 100, tambah 50, lalu cetak.
3. Apa jenis nilai `"42"` dan `42`? Buktikan dengan `ntuk`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-2). Lanjut ke [Pelajaran 3](03-berhitung.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
