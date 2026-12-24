# Lesson 13: Project: a gradebook

Time to combine everything: maps, lists, functions, `kirokan`, files, text and error handling in one useful program.

The program is a gradebook (*buku nilai*): it adds students' scores, shows everything with letter grades and the average, and saves to a file so the data is there the next time the program runs.

## Part 1: the module

We put the functions in a file of their own, `buku_nilai.krc`, to keep the main program tidy. The main program will load it with `impor`.

```krc-berkas buku_nilai.krc
# dialek: sungai-penuh
# buku_nilai.krc: functions for saving and calculating student scores

# load the data from the file; if the file does not exist yet, start with empty data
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
        # the file does not exist yet, that is fine
    }
    balikkan data
}

# save: one student per line, "name,score"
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

Notice that every function does one thing only. That makes a program easy to understand and to fix.

## Part 2: the main program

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

This example was run with these inputs: add Budi 80, add Sari 92, add Dewi with the score "abc" (refused by `cubo`/`tangkak`), show everything, then save and exit.

## Part 3: saved data

If `nilai.txt` already exists from earlier use, the program loads it. Suppose its contents are:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

The same program immediately shows that data:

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

## Challenges

Extend this gradebook yourself:

1. Add a menu "4. Cari nilai seorang siswa" (look up one student's score) that checks with `adea_dalon` whether the name exists.
2. Also show the student with the highest score.
3. Refuse scores outside 0 to 100 with `imbehkan`.
4. Move more functions into the module.

## Congratulations!

You have now learned the whole of KerinciLang: displaying and input, barang and kinds of values, decisions and loops, lists and maps, functions, text, files, errors and modules. With these you can write useful programs.

To find any Kerinci word, open the [glossary](glossary.md). If you are a Kerinci speaker and you find a word that does not feel right, tell us using the instructions in [CONTRIBUTING.md](../../../CONTRIBUTING.md). This language belongs to its speakers.

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
