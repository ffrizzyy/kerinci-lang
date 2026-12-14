# Pelajaran 13: Proyek buku nilai

Saatnya menggabungkan semuanya: peta, daftar, fungsi, `cuceukkan`, berkas, teks, dan penanganan kesalahan menjadi satu program yang berguna.

Programnya adalah buku nilai: menambah nilai siswa, melihat semuanya dengan huruf mutu dan rata-rata, dan menyimpannya ke berkas supaya ada saat program dijalankan lagi.

## Bagian 1: modul

Fungsi-fungsi kita taruh di berkas sendiri, `buku_nilai.krc`, supaya program utama rapi. Nanti program utama memuatnya dengan `impor`.

```krc-berkas buku_nilai.krc
# dialek: rawang
# buku_nilai.krc: fungsi untuk menyimpan dan menghitung nilai siswa

# memuat data dari berkas; kalau berkas belum ada, mulai dari data kosong
artui muat(nama_berkas) {
    mendeklerasikan_ubeh data = {}
    cube {
        ndek baris dali bukek(nama_berkas) {
            kalew panjau(baris) lebuih_gedo_jangi 0 {
                mendeklerasikan_ubeh bagian = pecauh(baris, ",")
                data[bagian[0]] = bilange_bulauk(bagian[1])
            }
        }
    } selaing {
        # berkas belum ada, tidak apa-apa
    }
    bageuh_baluik data
}

# menyimpan: satu siswa per baris, "nama,nilai"
artui simpan(nama_berkas, data) {
    mendeklerasikan_ubeh baris = []
    ndek nama dali data {
        tambeh_baluik(baris, nama + "," + data[nama])
    }
    tuloh(nama_berkas, selumpok(baris, "\n"))
}

artui rata_rata(data) {
    kalew panjau(data) samiw_janggi 0 { bageuh_baluik 0 }
    mendeklerasikan_ubeh total = 0
    ndek nama dali data { total = total + data[nama] }
    bageuh_baluik bagui(total, panjau(data))
}

artui huruf(nilai) {
    cuceukkan bilange_bulauk(bagui(nilai, 10)) {
        kalew 10, 9 { bageuh_baluik "A" }
        kalew 8 { bageuh_baluik "B" }
        kalew 7 { bageuh_baluik "C" }
        anu_laing { bageuh_baluik "D" }
    }
}
```

Perhatikan bahwa setiap fungsi melakukan satu hal saja. Itu membuat program mudah dipahami dan diperbaiki.

## Bagian 2: program utama

```krc masukan=1|Budi|80|1|Sari|92|1|Dewi|abc|2|3
# dialek: rawang
impor "buku_nilai"

mendeklerasikan_konstanta berkas_nilai = "nilai.txt"
mendeklerasikan_ubeh data = muat(berkas_nilai)

bape_lamiw betoi {
    nyitek "--- Buku Nilai ---"
    nyitek "1. Tambah nilai"
    nyitek "2. Lihat semua"
    nyitek "3. Simpan dan keluar"
    mendeklerasikan_ubeh pilihan = tamek()
    cuceukkan pilihan {
        kalew "1" {
            nyitek "Nama?"
            mendeklerasikan_ubeh nama = tamek()
            nyitek "Nilai?"
            cube {
                data[nama] = bilange_bulauk(tamek())
                nyitek "Tersimpan: " + nama
            } selaing {
                nyitek "Nilai harus bilangan bulat."
            }
        }
        kalew "2" {
            ndek nama dali data {
                nyitek nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            nyitek "Rata-rata: " + rata_rata(data)
        }
        kalew "3" {
            simpan(berkas_nilai, data)
            nyitek "Data disimpan. Sampai jumpa!"
            nto
        }
        anu_laing {
            nyitek "Pilihan tidak dikenal."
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

Contoh ini dijalankan dengan masukan: tambah Budi 80, tambah Sari 92, tambah Dewi dengan nilai "abc" (ditolak oleh `cube`/`selaing`), lihat semua, lalu simpan dan keluar.

## Bagian 3: data tersimpan

Kalau `nilai.txt` sudah ada dari penggunaan sebelumnya, program memuatnya. Misalkan isi berkasnya:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

Program yang sama langsung menampilkan data itu:

```krc masukan=2|3
# dialek: rawang
impor "buku_nilai"

mendeklerasikan_konstanta berkas_nilai = "nilai.txt"
mendeklerasikan_ubeh data = muat(berkas_nilai)

bape_lamiw betoi {
    nyitek "1. Tambah nilai  2. Lihat semua  3. Simpan dan keluar"
    mendeklerasikan_ubeh pilihan = tamek()
    cuceukkan pilihan {
        kalew "2" {
            ndek nama dali data {
                nyitek nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            nyitek "Rata-rata: " + rata_rata(data)
        }
        kalew "3" { nto }
        anu_laing { nyitek "Pilihan tidak dikenal." }
    }
}
nyitek "Selesai"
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

1. Tambah menu "4. Cari nilai seorang siswa" yang memeriksa dengan `meriseuh` apakah namanya ada.
2. Tampilkan juga siswa dengan nilai tertinggi.
3. Tolak nilai di luar 0 sampai 100 dengan `tuok`.
4. Pisahkan lebih banyak fungsi ke dalam modul.

## Selamat!

Kamu sudah mempelajari seluruh KerinciLang: tampilan dan masukan, barang dan jenis nilai, keputusan dan perulangan, daftar dan peta, fungsi, teks, berkas, kesalahan, dan modul. Dengan bahan itu kamu bisa menulis program yang berguna.

Untuk menemukan kata Kerinci apa pun, buka [glosarium](glosarium.md). Kalau kamu penutur Kerinci dan menemukan kata yang kurang tepat, ceritakan lewat petunjuk di [CONTRIBUTING.md](../../../CONTRIBUTING.md). Bahasa ini milik penuturnya.

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
