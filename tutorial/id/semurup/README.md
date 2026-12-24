# Tutorial KerinciLang (bahasa Indonesia)

> **Tutorial hasil bangun:** kode dan kode sebaris di bawah memakai Semurup (status: approved). Teksnya berasal dari pelajaran bahasa Indonesia dialek Siulak.

*The main tutorial is in English: [../README.md](../../en/semurup/README.md). This folder is the same course in Indonesian.*

Belajar memprogram dengan kata-kata bahasa Kerinci. Tutorial ini ditulis dalam bahasa Indonesia; semua kode memakai kata Kerinci dialek Semurup.

**Edisi hasil bangun:** pelajaran yang sama dibuat untuk setiap dialek yang sudah `approved` di `tutorial/en/` dan `tutorial/id/`, satu folder per kode dialek. Setiap indeks hasil bangun memakai kata dialek itu sendiri dan menyebutkan kata dasar yang masih dipinjam, jika ada.

## Daftar pelajaran

| # | Pelajaran | Kata baru |
|---|---|---|
| 0 | [Persiapan](00-persiapan.md) | cara menjalankan program |
| 1 | [Halo, dunia](01-halo-dunia.md) | `citak`, `#` |
| 2 | [Barang](02-barang.md) | `netapka_variabel`, `netapka_nilai_konstan`, `mecom` |
| 3 | [Berhitung dan menyambung teks](03-berhitung.md) | `+ - * / %`, `panjang`, `tambah`, `kurang`, `kali`, `bagi` |
| 4 | [Bertanya kepada pengguna](04-bertanya.md) | `masukka`, `bilangan_bulat`, `desimal`, `tek` |
| 5 | [Mengambil keputusan](05-keputusan.md) | `kalu`, `nge_lain`, `samu_nge`, `dan`, `atau`, `idak`, `betul`, `salah` |
| 6 | [Mengulang](06-perulangan.md) | `selamu`, `ntuk`, `dalom`, `rentang`, `benti`, `lanjutka` |
| 7 | [Daftar](07-daftar.md) | `tambahka`, `merikso`, `trurut`, `tebalik` |
| 8 | [Guno: fungsi](08-guno.md) | `jlehka`, `balikka` |
| 9 | [Peta dan pilih](09-peta-dan-pilih.md) | `pemetaan`, `cucokka` |
| 10 | [Mengolah teks](10-teks.md) | `pecah`, `gabung` |
| 11 | [Berkas](11-berkas.md) | `bukak`, `baco`, `tulih`, `tutup`, `ngapus_berkas` |
| 12 | [Menangani kesalahan](12-kesalahan.md) | `cubo`, `kecuali`, `angkatka` |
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
| ` ```krc masukan=a\|b ` | sama, dengan `a` dan `b` diketik ntuk `tanyo()` |
| ` ```krc-error ` | program yang harus gagal; pesannya ditulis di blok `hasil` |
| ` ```krc-berkas nama.krc ` | berkas pendukung (tidak dijalankan) yang dipakai blok berikutnya |
| ` ```hasil ` | hasil yang diharapkan dari blok di atasnya (diisi otomatis oleh `--tulis`) |

## Versi bahasa Kerinci

Teks tutorial dalam bahasa Kerinci sebaiknya ditulis oleh penutur. Petunjuknya ada di [kerinci/README.md](../../kerinci/README.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
