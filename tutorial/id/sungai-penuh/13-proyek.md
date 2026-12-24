# Pelajaran 13: Proyek buku nilai

Saatnya menggabungkan semuanya: peta, daftar, fungsi, `kirokan`, berkas, teks, dan penanganan kesalahan menjadi satu program yang berguna.

Programnya adalah buku nilai: menambah nilai siswa, melihat semuanya dengan huruf mutu dan rata-rata, dan menyimpannya ke berkas supaya ada saat program dijalankan lagi.

## Bagian 1: modul

Fungsi-fungsi kita taruh di berkas sendiri, `buku_nilai.krc`, supaya program utama rapi. Nanti program utama memuatnya dengan `impor`.

```krc-berkas buku_nilai.krc
# dialek: sungai-penuh
# buku_nilai.krc: fungsi untuk menyimpan dan menghitung nilai siswa

# memuat data dari berkas; kalau berkas belum ada, mulai dari data kosong
arti muat(nama_berkas) {
    adot data = {}
    cubo {
        ndok baris dalon bukiak(nama_berkas) {
            kalo panjan(baris) lbih_gdiang 0 {
                adot bagian = pcah(baris, ",")
                data[bagian[0]] = bulangan_buliak(bagian[1])
            }
        }
    } tangkak {
        # berkas belum ada, tidak apa-apa
    }
    balikkan data
}

# menyimpan: satu siswa per baris, "nama,nilai"
arti simpan(nama_berkas, data) {
    adot baris = []
    ndok nama dalon data {
        tambohkan(baris, nama + "," + data[nama])
    }
    tulih(nama_berkas, gabun(baris, "\n"))
}

arti rata_rata(data) {
    kalo panjan(data) samang_ntuk 0 { balikkan 0 }
    adot total = 0
    ndok nama dalon data { total = total + data[nama] }
    balikkan bagi(total, panjan(data))
}

arti huruf(nilai) {
    kirokan bulangan_buliak(bagi(nilai, 10)) {
        kalo 10, 9 { balikkan "A" }
        kalo 8 { balikkan "B" }
        kalo 7 { balikkan "C" }
        laingnyo { balikkan "D" }
    }
}
```

Perhatikan bahwa setiap fungsi melakukan satu hal saja. Itu membuat program mudah dipahami dan diperbaiki.

## Bagian 2: program utama

```krc masukan=1|Budi|80|1|Sari|92|1|Dewi|abc|2|3
# dialek: sungai-penuh
impor "buku_nilai"

adot_konstanta berkas_nilai = "nilai.txt"
adot data = muat(berkas_nilai)

salamo bnia {
    bniakan "--- Buku Nilai ---"
    bniakan "1. Tambah nilai"
    bniakan "2. Lihat semua"
    bniakan "3. Simpan dan keluar"
    adot pilihan = tamokkan()
    kirokan pilihan {
        kalo "1" {
            bniakan "Nama?"
            adot nama = tamokkan()
            bniakan "Nilai?"
            cubo {
                data[nama] = bulangan_buliak(tamokkan())
                bniakan "Tersimpan: " + nama
            } tangkak {
                bniakan "Nilai harus bilangan bulat."
            }
        }
        kalo "2" {
            ndok nama dalon data {
                bniakan nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            bniakan "Rata-rata: " + rata_rata(data)
        }
        kalo "3" {
            simpan(berkas_nilai, data)
            bniakan "Data disimpan. Sampai jumpa!"
            ntai
        }
        laingnyo {
            bniakan "Pilihan tidak dikenal."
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

Contoh ini dijalankan dengan masukan: tambah Budi 80, tambah Sari 92, tambah Dewi dengan nilai "abc" (ditolak oleh `cubo`/`tangkak`), lihat semua, lalu simpan dan keluar.

## Bagian 3: data tersimpan

Kalau `nilai.txt` sudah ada dari penggunaan sebelumnya, program memuatnya. Misalkan isi berkasnya:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

Program yang sama langsung menampilkan data itu:

```krc masukan=2|3
# dialek: sungai-penuh
impor "buku_nilai"

adot_konstanta berkas_nilai = "nilai.txt"
adot data = muat(berkas_nilai)

salamo bnia {
    bniakan "1. Tambah nilai  2. Lihat semua  3. Simpan dan keluar"
    adot pilihan = tamokkan()
    kirokan pilihan {
        kalo "2" {
            ndok nama dalon data {
                bniakan nama + ": " + data[nama] + " (" + huruf(data[nama]) + ")"
            }
            bniakan "Rata-rata: " + rata_rata(data)
        }
        kalo "3" { ntai }
        laingnyo { bniakan "Pilihan tidak dikenal." }
    }
}
bniakan "Selesai"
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

1. Tambah menu "4. Cari nilai seorang siswa" yang memeriksa dengan `adea_dalon` apakah namanya ada.
2. Tampilkan juga siswa dengan nilai tertinggi.
3. Tolak nilai di luar 0 sampai 100 dengan `imbehkan`.
4. Pisahkan lebih banyak fungsi ke dalam modul.

## Selamat!

Kamu sudah mempelajari seluruh KerinciLang: tampilan dan masukan, barang dan jenis nilai, keputusan dan perulangan, daftar dan peta, fungsi, teks, berkas, kesalahan, dan modul. Dengan bahan itu kamu bisa menulis program yang berguna.

Untuk menemukan kata Kerinci apa pun, buka [glosarium](glosarium.md). Kalau kamu penutur Kerinci dan menemukan kata yang kurang tepat, ceritakan lewat petunjuk di [CONTRIBUTING.md](../../../CONTRIBUTING.md). Bahasa ini milik penuturnya.

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
