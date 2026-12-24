# Pelajaran 13: Proyek buku nilai

Saatnya menggabungkan semuanya: peta, daftar, fungsi, `cucokka`, berkas, teks, dan penanganan kesalahan menjadi satu program yang berguna.

Programnya adalah buku nilai: menambah nilai siswa, melihat semuanya dengan huruf mutu dan rata-rata, dan menyimpannya ke berkas supaya ada saat program dijalankan lagi.

## Bagian 1: modul

Fungsi-fungsi kita taruh di berkas sendiri, `buku_nilai.krc`, supaya program utama rapi. Nanti program utama memuatnya dengan `impor`.

```krc-berkas buku_nilai.krc
# dialek: semurup
# buku_nilai.krc: fungsi untuk menyimpan dan menghitung nilai siswa

# memuat data dari berkas; kalau berkas belum ada, mulai dari data kosong
jlehka muat(nama_berkas) {
    netapka_variabel data = {}
    cubo {
        ntuk baris dalom bukak(nama_berkas) {
            kalu panjang(baris) lebih_gedang_jak 0 {
                netapka_variabel bagian = pecah(baris, ",")
                data[bagian[0]] = bilangan_bulat(bagian[1])
            }
        }
    } kecuali {
        # berkas belum ada, tidak apa-apa
    }
    balikka data
}

# menyimpan: satu siswa per baris, "nama,nilai"
jlehka simpan(nama_berkas, data) {
    netapka_variabel baris = []
    ntuk nama dalom data {
        tambahka(baris, nama + "," + data[nama])
    }
    tulih(nama_berkas, gabung(baris, "\n"))
}

jlehka rata_rata(data) {
    kalu panjang(data) samu_nge 0 { balikka 0 }
    netapka_variabel total = 0
    ntuk nama dalom data { total = total + data[nama] }
    balikka bagi(total, panjang(data))
}

jlehka huruf(nilai) {
    cucokka bilangan_bulat(bagi(nilai, 10)) {
        kalu 10, 9 { balikka "A" }
        kalu 8 { balikka "B" }
        kalu 7 { balikka "C" }
        nge_lain { balikka "D" }
    }
}
```

Perhatikan bahwa setiap fungsi melakukan satu hal saja. Itu membuat program mudah dipahami dan diperbaiki.

## Bagian 2: program utama

```krc masukan=1|Budi|80|1|Sari|92|1|Dewi|abc|2|3
# dialek: semurup
impor "buku_nilai"

netapka_nilai_konstan berkas_nilai = "nilai.txt"
netapka_variabel data = muat(berkas_nilai)

selamu betul {
    citak "--- Buku Nilai ---"
    citak "1. Tambah nilai"
    citak "2. Lihat semua"
    citak "3. Simpan dan keluar"
    netapka_variabel pilihan = masukka()
    cucokka pilihan {
        kalu "1" {
            citak "Nama?"
            netapka_variabel nama = masukka()
            citak "Nilai?"
            cubo {
                data[nama] = bilangan_bulat(masukka())
                citak "Tersimpan: " + nama
            } kecuali {
                citak "Nilai harus bilangan bulat."
            }
        }
        kalu "2" {
            ntuk nama dalom data {
                citak nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            citak "Rata-rata: " + rata_rata(data)
        }
        kalu "3" {
            simpan(berkas_nilai, data)
            citak "Data disimpan. Sampai jumpa!"
            benti
        }
        nge_lain {
            citak "Pilihan tidak dikenal."
        }
    }
}
```

```hasil
--- Buku Nilai ---
1. Tambah nilai
2. Lihat semua
3. Simpan dan keluar
Nama?
Nilai?
Tersimpan: Budi
--- Buku Nilai ---
1. Tambah nilai
2. Lihat semua
3. Simpan dan keluar
Nama?
Nilai?
Tersimpan: Sari
--- Buku Nilai ---
1. Tambah nilai
2. Lihat semua
3. Simpan dan keluar
Nama?
Nilai?
Nilai harus bilangan bulat.
--- Buku Nilai ---
1. Tambah nilai
2. Lihat semua
3. Simpan dan keluar
Budi: 80 (B)
Sari: 92 (A)
Rata-rata: 86
--- Buku Nilai ---
1. Tambah nilai
2. Lihat semua
3. Simpan dan keluar
Data disimpan. Sampai jumpa!
```

Contoh ini dijalankan dengan masukan: tambah Budi 80, tambah Sari 92, tambah Dewi dengan nilai "abc" (ditolak oleh `cubo`/`kecuali`), lihat semua, lalu simpan dan keluar.

## Bagian 3: data tersimpan

Kalau `nilai.txt` sudah ada dari penggunaan sebelumnya, program memuatnya. Misalkan isi berkasnya:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

Program yang sama langsung menampilkan data itu:

```krc masukan=2|3
# dialek: semurup
impor "buku_nilai"

netapka_nilai_konstan berkas_nilai = "nilai.txt"
netapka_variabel data = muat(berkas_nilai)

selamu betul {
    citak "1. Tambah nilai  2. Lihat semua  3. Simpan dan keluar"
    netapka_variabel pilihan = masukka()
    cucokka pilihan {
        kalu "2" {
            ntuk nama dalom data {
                citak nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            citak "Rata-rata: " + rata_rata(data)
        }
        kalu "3" { benti }
        nge_lain { citak "Pilihan tidak dikenal." }
    }
}
citak "Selesai"
```

```hasil
1. Tambah nilai  2. Lihat semua  3. Simpan dan keluar
Budi: 80 (B)
Sari: 92 (A)
Rata-rata: 86
1. Tambah nilai  2. Lihat semua  3. Simpan dan keluar
Selesai
```

## Tantangan

Kembangkan sendiri buku nilai ini:

1. Tambah menu "4. Cari nilai seorang siswa" yang memeriksa dengan `merikso` apakah namanya ada.
2. Tampilkan juga siswa dengan nilai tertinggi.
3. Tolak nilai di luar 0 sampai 100 dengan `angkatka`.
4. Pisahkan lebih banyak fungsi ke dalam modul.

## Selamat!

Kamu sudah mempelajari seluruh KerinciLang: tampilan dan masukan, barang dan jenis nilai, keputusan dan perulangan, daftar dan peta, fungsi, teks, berkas, kesalahan, dan modul. Dengan bahan itu kamu bisa menulis program yang berguna.

Untuk menemukan kata Kerinci apa pun, buka [glosarium](glosarium.md). Kalau kamu penutur Kerinci dan menemukan kata yang kurang tepat, ceritakan lewat petunjuk di [CONTRIBUTING.md](../../../CONTRIBUTING.md). Bahasa ini milik penuturnya.

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
