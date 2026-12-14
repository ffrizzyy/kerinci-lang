# Tutorial KerinciLang (bahasa Indonesia)

> **Tutorial hasil bangun:** kode dan kode sebaris di bawah memakai Rawang (status: approved). Teksnya berasal dari pelajaran bahasa Indonesia dialek Siulak.

*The main tutorial is in English: [../README.md](../../en/rawang/README.md). This folder is the same course in Indonesian.*

Belajar memprogram dengan kata-kata bahasa Kerinci. Tutorial ini ditulis dalam bahasa Indonesia; semua kode memakai kata Kerinci dialek Rawang.

**Edisi Koto Payang:** pelajaran yang sama dibuat dengan kode Koto Payang di `tutorial/en/koto-payang/` dan `tutorial/id/koto-payang/`. Koto Payang sudah `approved` dan memiliki semua ID, jadi setiap indeks hasil bangun memakai kata dialek itu sendiri tanpa kata dasar pinjaman.

## Daftar pelajaran

| # | Pelajaran | Kata baru |
|---|---|---|
| 0 | [Persiapan](00-persiapan.md) | cara menjalankan program |
| 1 | [Halo, dunia](01-halo-dunia.md) | `nyitek`, `#` |
| 2 | [Barang](02-barang.md) | `mendeklerasikan_ubeh`, `mendeklerasikan_konstanta`, `tipe` |
| 3 | [Berhitung dan menyambung teks](03-berhitung.md) | `+ - * / %`, `panjau`, `tambeh`, `kurang`, `kalui`, `bagui` |
| 4 | [Bertanya kepada pengguna](04-bertanya.md) | `tamek`, `bilange_bulauk`, `decimal`, `teks` |
| 5 | [Mengambil keputusan](05-keputusan.md) | `kalew`, `anu_laing`, `samiw_janggi`, `jangi`, `atau`, `idok`, `betoi`, `salauh` |
| 6 | [Mengulang](06-perulangan.md) | `bape_lamiw`, `ndek`, `dali`, `rentang`, `nto`, `terauh` |
| 7 | [Daftar](07-daftar.md) | `tambeh_baluik`, `meriseuh`, `tesusang`, `tebaleuk` |
| 8 | [Guno: fungsi](08-guno.md) | `artui`, `bageuh_baluik` |
| 9 | [Peta dan pilih](09-peta-dan-pilih.md) | `pemetaan`, `cuceukkan` |
| 10 | [Mengolah teks](10-teks.md) | `pecauh`, `selumpok` |
| 11 | [Berkas](11-berkas.md) | `bukek`, `baco`, `tuloh`, `tutangk`, `ngapuih_berkas` |
| 12 | [Menangani kesalahan](12-kesalahan.md) | `cube`, `selaing`, `tuok` |
| 13 | [Proyek buku nilai](13-proyek.md) | `impor`, semua yang dipelajari |

Pendukung: [jawaban latihan](jawaban.md) dan [glosarium](glosarium.md) (semua kata Kerinci dengan artinya).

## Semua contoh sudah diuji

Setiap contoh kode dalam tutorial dijalankan secara otomatis, dan hasil yang tertulis dibandingkan dengan hasil sebenarnya. Kalau kamu mengubah bahasanya, jalankan:

```bash
python3 tools/sinkron_tutorial.py           # memeriksa semua contoh
python3 tools/sinkron_tutorial.py --tulis   # memperbarui hasil yang tertulis
```

## Menulis contoh baru

Blok kode di tutorial memakai jenis khusus:

| Tulis di awal blok | Artinya |
|---|---|
| ` ```krc ` | program yang harus berjalan tanpa kesalahan |
| ` ```krc masukan=a\|b ` | sama, dengan `a` dan `b` diketik ndek `tanyo()` |
| ` ```krc-error ` | program yang harus gagal; pesannya ditulis di blok `hasil` |
| ` ```krc-berkas nama.krc ` | berkas pendukung (tidak dijalankan) yang dipakai blok berikutnya |
| ` ```hasil ` | hasil yang diharapkan dari blok di atasnya (diisi otomatis oleh `--tulis`) |

## Versi bahasa Kerinci

Teks tutorial dalam bahasa Kerinci sebaiknya ditulis oleh penutur. Petunjuknya ada di [kerinci/README.md](../../kerinci/README.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
