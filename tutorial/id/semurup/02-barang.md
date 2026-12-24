# Pelajaran 2: Barang, tempat menyimpan nilai

Program sering perlu mengingat sesuatu. Untuk itu kita membuat **barang** (variabel): wadah bernama yang berisi nilai.

```krc
# dialek: semurup
netapka_variabel umur = 20
citak umur
```

```hasil
20
```

Kata `netapka_variabel` membuat wadah baru bernama `umur` dan mengisinya dengan `20`.

## Mengubah isi

Setelah dibuat, isi barang boleh diganti. Tulis namanya saja, tanpa `netapka_variabel`.

```krc
# dialek: semurup
netapka_variabel umur = 20
umur = 21
citak umur
umur = umur + 1
citak umur
```

```hasil
21
22
```

Baris `umur = umur + 1` artinya: ambil isi `umur`, tambah 1, simpan lagi ke `umur`.

## Barang yang tidak berubah: `netapka_nilai_konstan`

Kalau nilainya tidak boleh berubah, pakai `netapka_nilai_konstan`.

```krc
# dialek: semurup
netapka_nilai_konstan pi = 3.14
citak pi
```

```hasil
3.14
```

Mengubahnya akan menimbulkan kesalahan:

```krc-error
# dialek: semurup
netapka_nilai_konstan pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' tu pasti ('netapka_nilai_konstan') dan dak bisa dituka
```

## Aturan nama

- Boleh berisi huruf, angka, dan `_`, tetapi tidak boleh diawali angka.
- Huruf besar dan kecil dianggap beda: `Umur` dan `umur` adalah dua barang.
- Nama tidak boleh sama dengan kata khusus seperti `kalu` atau `selamu`.
- Pilih nama yang menjelaskan isinya: `umur_budi` lebih jelas daripada `x`.

Barang harus dibuat dulu sebelum dipakai:

```krc-error
# dialek: semurup
citak jumlah
```

```hasil
Kesalahan: Gela lun didefinisi: jumlah
```

## Jenis nilai

Setiap nilai punya jenis. Fungsi `mecom` memberi tahu jenisnya.

| Contoh | Jenis | Artinya |
|---|---|---|
| `42` | `bilangan_bulat` | bilangan bulat |
| `3.5` | `bilangan_bekoma` | bilangan desimal |
| `"halo"` | `teks` | teks |
| `[1, 2]` | `daftar` | kumpulan berurutan (Pelajaran 7) |
| `{"a": 1}` | `kamus` | kumpulan berpasangan (Pelajaran 9) |
| `betul`, `salah` | `logika` | benar atau salah |
| `kosong` | `kosong` | tidak ada nilai |

```krc
# dialek: semurup
citak mecom(42)
citak mecom(3.5)
citak mecom("halo")
citak mecom([1, 2])
citak mecom({"a": 1})
citak mecom(betul)
citak mecom(kosong)
```

```hasil
bilangan_bulat
bilangan_bekoma
teks
daftar
kamus
logika
kosong
```

`betul` dan `salah` adalah nilai benar dan salah. `kosong` berarti "tidak ada isinya".

> Catatan: nama jenis untuk `betul` dan `salah` saat ini masih `logika`, kata sementara dari bahasa Inggris, sampai penutur Kerinci menyumbangkan kata yang tepat.

## Ringkasan

- `netapka_variabel nama = nilai` membuat barang; `nama = nilai` mengubahnya.
- `netapka_nilai_konstan` untuk nilai yang tidak boleh berubah.
- `mecom(x)` menyebut jenis nilai.

## Latihan

1. Buat barang `nama` dan `kota`, lalu cetak keduanya.
2. Buat barang `saldo` bernilai 100, tambah 50, lalu cetak.
3. Apa jenis nilai `"42"` dan `42`? Buktikan dengan `mecom`.

Jawaban: [jawaban.md](jawaban.md#pelajaran-2). Lanjut ke [Pelajaran 3](03-berhitung.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
