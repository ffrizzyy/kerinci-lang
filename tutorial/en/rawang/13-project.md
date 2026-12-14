# Lesson 13: Project: a gradebook

Time to combine everything: maps, lists, functions, `cuceukkan`, files, text and error handling in one useful program.

The program is a gradebook (*buku nilai*): it adds students' scores, shows everything with letter grades and the average, and saves to a file so the data is there the next time the program runs.

## Part 1: the module

We put the functions in a file of their own, `buku_nilai.krc`, to keep the main program tidy. The main program will load it with `impor`.

```krc-berkas buku_nilai.krc
# dialek: rawang
# buku_nilai.krc: functions for saving and calculating student scores

# load the data from the file; if the file does not exist yet, start with empty data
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
        # the file does not exist yet, that is fine
    }
    bageuh_baluik data
}

# save: one student per line, "name,score"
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

Notice that every function does one thing only. That makes a program easy to understand and to fix.

## Part 2: the main program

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

This example was run with these inputs: add Budi 80, add Sari 92, add Dewi with the score "abc" (refused by `cube`/`selaing`), show everything, then save and exit.

## Part 3: saved data

If `nilai.txt` already exists from earlier use, the program loads it. Suppose its contents are:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

The same program immediately shows that data:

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

## Challenges

Extend this gradebook yourself:

1. Add a menu "4. Cari nilai seorang siswa" (look up one student's score) that checks with `meriseuh` whether the name exists.
2. Also show the student with the highest score.
3. Refuse scores outside 0 to 100 with `tuok`.
4. Move more functions into the module.

## Congratulations!

You have now learned the whole of KerinciLang: displaying and input, barang and kinds of values, decisions and loops, lists and maps, functions, text, files, errors and modules. With these you can write useful programs.

To find any Kerinci word, open the [glossary](glossary.md). If you are a Kerinci speaker and you find a word that does not feel right, tell us using the instructions in [CONTRIBUTING.md](../../../CONTRIBUTING.md). This language belongs to its speakers.

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
