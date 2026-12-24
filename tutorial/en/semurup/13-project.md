# Lesson 13: Project: a gradebook

Time to combine everything: maps, lists, functions, `cucokka`, files, text and error handling in one useful program.

The program is a gradebook (*buku nilai*): it adds students' scores, shows everything with letter grades and the average, and saves to a file so the data is there the next time the program runs.

## Part 1: the module

We put the functions in a file of their own, `buku_nilai.krc`, to keep the main program tidy. The main program will load it with `impor`.

```krc-berkas buku_nilai.krc
# dialek: semurup
# buku_nilai.krc: functions for saving and calculating student scores

# load the data from the file; if the file does not exist yet, start with empty data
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
        # the file does not exist yet, that is fine
    }
    balikka data
}

# save: one student per line, "name,score"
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

Notice that every function does one thing only. That makes a program easy to understand and to fix.

## Part 2: the main program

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

This example was run with these inputs: add Budi 80, add Sari 92, add Dewi with the score "abc" (refused by `cubo`/`kecuali`), show everything, then save and exit.

## Part 3: saved data

If `nilai.txt` already exists from earlier use, the program loads it. Suppose its contents are:

```krc-berkas nilai.txt
Budi,80
Sari,92
```

The same program immediately shows that data:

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

## Challenges

Extend this gradebook yourself:

1. Add a menu "4. Cari nilai seorang siswa" (look up one student's score) that checks with `merikso` whether the name exists.
2. Also show the student with the highest score.
3. Refuse scores outside 0 to 100 with `angkatka`.
4. Move more functions into the module.

## Congratulations!

You have now learned the whole of KerinciLang: displaying and input, barang and kinds of values, decisions and loops, lists and maps, functions, text, files, errors and modules. With these you can write useful programs.

To find any Kerinci word, open the [glossary](glossary.md). If you are a Kerinci speaker and you find a word that does not feel right, tell us using the instructions in [CONTRIBUTING.md](../../../CONTRIBUTING.md). This language belongs to its speakers.

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
