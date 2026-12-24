# Pelajaran 13: Proyek buku nilai

Saatnya menggabungkan semuanya: peta, daftar, fungsi, `pilih`, berkas, teks, dan penanganan kesalahan menjadi satu program yang berguna.

Programnya adalah buku nilai: menambah nilai siswa, melihat semuanya dengan huruf mutu dan rata-rata, dan menyimpannya ke berkas supaya ada saat program dijalankan lagi.

## Bagian 1: modul

Fungsi-fungsi kita taruh di berkas sendiri, `buku_nilai.krc`, supaya program utama rapi. Nanti program utama memuatnya dengan `ambaik`.

```krc-berkas buku_nilai.krc
# dialek: sungai-liuk
# buku_nilai.krc: fungsi untuk menyimpan dan menghitung nilai siswa

# memuat data dari berkas; kalau berkas belum ada, mulai dari data kosong
jeloeh muat(nama_berkas) {
    jeloehkan_variable data = {}
    cubeo {
        untuk baris dalong bukeak(nama_berkas) {
            kalu panjong(baris) lebih_gedea_daripadu 0 {
                jeloehkan_variable bagian = pisah(baris, ",")
                data[bagian[0]] = bilangan_buloik(bagian[1])
            }
        }
    } kecuali {
        # berkas belum ada, tidak apa-apa
    }
    baloik data
}

# menyimpan: satu siswa per baris, "nama,nilai"
jeloeh simpan(nama_berkas, data) {
    jeloehkan_variable baris = []
    untuk nama dalong data {
        tambuh(baris, nama + "," + data[nama])
    }
    tulas(nama_berkas, disatu(baris, "\n"))
}

jeloeh rata_rata(data) {
    kalu panjong(data) samu_dengu 0 { baloik 0 }
    jeloehkan_variable total = 0
    untuk nama dalong data { total = total + data[nama] }
    baloik bagi(total, panjong(data))
}

jeloeh huruf(nilai) {
    pilih bilangan_buloik(bagi(nilai, 10)) {
        kalu 10, 9 { baloik "A" }
        kalu 8 { baloik "B" }
        kalu 7 { baloik "C" }
        laing { baloik "D" }
    }
}
```

Perhatikan bahwa setiap fungsi melakukan satu hal saja. Itu membuat program mudah dipahami dan diperbaiki.

## Bagian 2: program utama

```krc masukan=1|Budi|80|1|Sari|92|1|Dewi|abc|2|3
# dialek: sungai-liuk
ambaik "buku_nilai"

jeloehkan_konstan berkas_nilai = "nilai.txt"
jeloehkan_variable data = muat(berkas_nilai)

selamu betew {
    cetak "--- Buku Nilai ---"
    cetak "1. Tambah nilai"
    cetak "2. Lihat semua"
    cetak "3. Simpan dan keluar"
    jeloehkan_variable pilihan = masukan()
    pilih pilihan {
        kalu "1" {
            cetak "Nama?"
            jeloehkan_variable nama = masukan()
            cetak "Nilai?"
            cubeo {
                data[nama] = bilangan_buloik(masukan())
                cetak "Tersimpan: " + nama
            } kecuali {
                cetak "Nilai harus bilangan bulat."
            }
        }
        kalu "2" {
            untuk nama dalong data {
                cetak nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            cetak "Rata-rata: " + rata_rata(data)
        }
        kalu "3" {
            simpan(berkas_nilai, data)
            cetak "Data disimpan. Sampai jumpa!"
            sudeah
        }
        laing {
            cetak "Pilihan tidak dikenal."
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

Contoh ini dijalankan dengan masukan: tambah Budi 80, tambah Sari 92, tambah Dewi dengan nilai "abc" (ditolak oleh `cubeo`/`kecuali`), lihat semua, lalu simpan dan keluar.

## Bagian 3: data tersimpan

Kalau `nilai.txt` sudah ada dari penggunaan sebelumnya, program memuatnya. Misalkan isi berkasnya:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

Program yang sama langsung menampilkan data itu:

```krc masukan=2|3
# dialek: sungai-liuk
ambaik "buku_nilai"

jeloehkan_konstan berkas_nilai = "nilai.txt"
jeloehkan_variable data = muat(berkas_nilai)

selamu betew {
    cetak "1. Tambah nilai  2. Lihat semua  3. Simpan dan keluar"
    jeloehkan_variable pilihan = masukan()
    pilih pilihan {
        kalu "2" {
            untuk nama dalong data {
                cetak nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            cetak "Rata-rata: " + rata_rata(data)
        }
        kalu "3" { sudeah }
        laing { cetak "Pilihan tidak dikenal." }
    }
}
cetak "Selesai"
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

1. Tambah menu "4. Cari nilai seorang siswa" yang memeriksa dengan `isi` apakah namanya ada.
2. Tampilkan juga siswa dengan nilai tertinggi.
3. Tolak nilai di luar 0 sampai 100 dengan `muncul`.
4. Pisahkan lebih banyak fungsi ke dalam modul.

## Selamat!

Kamu sudah mempelajari seluruh KerinciLang: tampilan dan masukan, barang dan jenis nilai, keputusan dan perulangan, daftar dan peta, fungsi, teks, berkas, kesalahan, dan modul. Dengan bahan itu kamu bisa menulis program yang berguna.

Untuk menemukan kata Kerinci apa pun, buka [glosarium](glosarium.md). Kalau kamu penutur Kerinci dan menemukan kata yang kurang tepat, ceritakan lewat petunjuk di [CONTRIBUTING.md](../../../CONTRIBUTING.md). Bahasa ini milik penuturnya.

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
