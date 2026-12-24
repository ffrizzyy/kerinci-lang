# Jawaban latihan

Cobalah mengerjakan sendiri dulu. Ada banyak cara benar, jadi jawabanmu boleh berbeda dari di sini selama hasilnya sama.

## Pelajaran 1

**Latihan 1.1: Cetak namamu.**

```krc
# dialek: semurup
citak "Budi"
```

```hasil
Budi
```

**Latihan 1.2: Tiga baris puisi dengan satu `citak`.**

```krc
# dialek: semurup
citak "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Latihan 1.3: Kalimat dengan tanda kutip.**

```krc
# dialek: semurup
citak "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Pelajaran 2

**Latihan 2.1: Barang `nama` dan `kota`.**

```krc
# dialek: semurup
netapka_variabel nama = "Budi"
netapka_variabel kota = "Sungai Penuh"
citak nama
citak kota
```

```hasil
Budi
Sungai Penuh
```

**Latihan 2.2: Saldo.**

```krc
# dialek: semurup
netapka_variabel saldo = 100
saldo = saldo + 50
citak saldo
```

```hasil
150
```

**Latihan 2.3: Jenis `"42"` dan `42`.**

```krc
# dialek: semurup
citak mecom("42")
citak mecom(42)
```

```hasil
teks
bilangan_bulat
```

## Pelajaran 3

**Latihan 3.1: Luas persegi panjang.**

```krc
# dialek: semurup
netapka_variabel p = 12
netapka_variabel l = 5
citak "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Latihan 3.2: Sisa 100 dibagi 7.**

```krc
# dialek: semurup
citak 100 % 7
```

```hasil
2
```

**Latihan 3.3: Celsius ke Fahrenheit.**

```krc
# dialek: semurup
netapka_variabel celsius = 30
citak celsius * 9 / 5 + 32
```

```hasil
86
```

## Pelajaran 4

**Latihan 4.1: Nama dan kota.**

```krc masukan=Budi|Sungai Penuh
# dialek: semurup
citak "Nama?"
netapka_variabel nama = masukka()
citak "Kota?"
netapka_variabel kota = masukka()
citak nama + " tinggal di " + kota
```

```hasil
Nama?
Kota?
Budi tinggal di Sungai Penuh
```

**Latihan 4.2: Rata-rata dua bilangan.**

```krc masukan=7|10
# dialek: semurup
citak "Bilangan pertama?"
netapka_variabel a = bilangan_bulat(masukka())
citak "Bilangan kedua?"
netapka_variabel b = bilangan_bulat(masukka())
citak "Rata-rata: " + bagi(a + b, 2)
```

```hasil
Bilangan pertama?
Bilangan kedua?
Rata-rata: 8.5
```

**Latihan 4.3: Luas persegi.**

```krc masukan=6
# dialek: semurup
citak "Panjang sisi?"
netapka_variabel sisi = bilangan_bulat(masukka())
citak "Luas: " + (sisi * sisi)
```

```hasil
Panjang sisi?
Luas: 36
```

## Pelajaran 5

**Latihan 5.1: Genap atau ganjil.**

```krc masukan=7
# dialek: semurup
citak "Bilangan?"
netapka_variabel n = bilangan_bulat(masukka())
kalu n % 2 samu_nge 0 {
    citak "genap"
} nge_lain {
    citak "ganjil"
}
```

```hasil
Bilangan?
ganjil
```

**Latihan 5.2: Anak, remaja, atau dewasa.**

```krc masukan=15
# dialek: semurup
citak "Umur?"
netapka_variabel umur = bilangan_bulat(masukka())
kalu umur lebih_kecik_jak 13 {
    citak "anak"
} nge_lain kalu umur lebih_kecik_atau_samu_nge 17 {
    citak "remaja"
} nge_lain {
    citak "dewasa"
}
```

```hasil
Umur?
remaja
```

**Latihan 5.3: Yang terbesar dari tiga bilangan.**

```krc masukan=4|9|6
# dialek: semurup
netapka_variabel a = bilangan_bulat(masukka())
netapka_variabel b = bilangan_bulat(masukka())
netapka_variabel c = bilangan_bulat(masukka())
netapka_variabel terbesar = a
kalu b lebih_gedang_jak terbesar { terbesar = b }
kalu c lebih_gedang_jak terbesar { terbesar = c }
citak "Terbesar: " + terbesar
```

```hasil
Terbesar: 9
```

## Pelajaran 6

**Latihan 6.1: Hitung mundur 10 sampai 1.**

```krc
# dialek: semurup
ntuk i dalom rentang(10, 0, 0 - 1) {
    citak i
}
```

```hasil
10
9
8
7
6
5
4
3
2
1
```

**Latihan 6.2: Tabel kali 7.**

```krc
# dialek: semurup
ntuk i dalom rentang(1, 11) {
    citak "7 x " + i + " = " + (7 * i)
}
```

```hasil
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
```

**Latihan 6.3: Jumlah bilangan genap 1 sampai 50.**

```krc
# dialek: semurup
netapka_variabel total = 0
ntuk i dalom rentang(2, 51, 2) {
    total = total + i
}
citak total
```

```hasil
650
```

## Pelajaran 7

**Latihan 7.1: Lima nama dengan nomor.**

```krc
# dialek: semurup
netapka_variabel nama = ["Budi", "Sari", "Dewi", "Andi", "Rina"]
ntuk i dalom rentang(panjang(nama)) {
    citak (i + 1) + ". " + nama[i]
}
```

```hasil
1. Budi
2. Sari
3. Dewi
4. Andi
5. Rina
```

**Latihan 7.2: Jumlah dan nilai terkecil.**

```krc
# dialek: semurup
netapka_variabel angka = [14, 3, 27, 9, 21]
netapka_variabel jumlah = 0
netapka_variabel terkecil = angka[0]
ntuk a dalom angka {
    jumlah = jumlah + a
    kalu a lebih_kecik_jak terkecil { terkecil = a }
}
citak "Jumlah: " + jumlah
citak "Terkecil: " + terkecil
```

```hasil
Jumlah: 74
Terkecil: 3
```

**Latihan 7.3: Kuadrat 1 sampai 5.**

```krc
# dialek: semurup
netapka_variabel kuadrat = []
ntuk i dalom rentang(1, 6) {
    tambahka(kuadrat, i * i)
}
citak kuadrat
```

```hasil
[1, 4, 9, 16, 25]
```

## Pelajaran 8

**Latihan 8.1: Fungsi `genap`.**

```krc
# dialek: semurup
jlehka genap(n) {
    balikka n % 2 samu_nge 0
}
citak genap(4)
citak genap(7)
```

```hasil
betul
salah
```

**Latihan 8.2: Fungsi `terbesar`.**

```krc
# dialek: semurup
jlehka terbesar(daftar_angka) {
    netapka_variabel hasil = daftar_angka[0]
    ntuk a dalom daftar_angka {
        kalu a lebih_gedang_jak hasil { hasil = a }
    }
    balikka hasil
}
citak terbesar([3, 9, 4])
```

```hasil
9
```

**Latihan 8.3: Fungsi `balik_kata` tanpa `tebalik`.**

```krc
# dialek: semurup
jlehka balik_kata(nilai_teks) {
    netapka_variabel hasil = ""
    ntuk huruf dalom nilai_teks {
        hasil = huruf + hasil
    }
    balikka hasil
}
citak balik_kata("kerinci")
```

```hasil
icnirek
```

## Pelajaran 9

**Latihan 9.1: Total harga dari peta.**

```krc
# dialek: semurup
netapka_variabel harga = {"kopi": 12000, "teh": 8000, "roti": 15000}
netapka_variabel total = 0
ntuk barang_ini dalom harga {
    total = total + harga[barang_ini]
}
citak "Total: " + total
```

```hasil
Total: 35000
```

**Latihan 9.2: `nama_bulan` dengan `cucokka`.**

```krc
# dialek: semurup
jlehka nama_bulan(n) {
    cucokka n {
        kalu 1 { balikka "Januari" }
        kalu 2 { balikka "Februari" }
        kalu 3 { balikka "Maret" }
        nge_lain { balikka "tidak dikenal" }
    }
}
citak nama_bulan(2)
citak nama_bulan(9)
```

```hasil
Februari
tidak dikenal
```

**Latihan 9.3: Menghitung huruf dalam "kerinci".**

```krc
# dialek: semurup
netapka_variabel jumlah = {}
ntuk huruf dalom "kerinci" {
    kalu merikso(jumlah, huruf) {
        jumlah[huruf] = jumlah[huruf] + 1
    } nge_lain {
        jumlah[huruf] = 1
    }
}
citak jumlah
```

```hasil
{"k": 1, "e": 1, "r": 1, "i": 2, "n": 1, "c": 1}
```

## Pelajaran 10

**Latihan 10.1: Jumlah kata.**

```krc
# dialek: semurup
citak panjang(pecah("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Latihan 10.2: Palindrom atau bukan.**

```krc
# dialek: semurup
jlehka kabar_palindrom(kata) {
    kalu kata samu_nge tebalik(kata) {
        citak kata + ": palindrom"
    } nge_lain {
        citak kata + ": bukan"
    }
}
kabar_palindrom("malam")
kabar_palindrom("kerinci")
```

```hasil
malam: palindrom
kerinci: bukan
```

**Latihan 10.3: "a,b,c" menjadi "a-b-c".**

```krc
# dialek: semurup
citak gabung(pecah("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Pelajaran 11

**Latihan 11.1: Tiga nama ke berkas.**

```krc
# dialek: semurup
tulih("nama.txt", gabung(["Budi", "Sari", "Dewi"], "\n") + "\n")
citak baco("nama.txt")
```

```hasil
Budi
Sari
Dewi
```

**Latihan 11.2: Menghitung baris.**

```krc
# dialek: semurup
tulih("data.txt", "satu\ndua\ntiga\nempat\n")
netapka_variabel jumlah = 0
ntuk baris dalom bukak("data.txt") {
    jumlah = jumlah + 1
}
citak "Jumlah baris: " + jumlah
```

```hasil
Jumlah baris: 4
```

**Latihan 11.3: Bilangan 1 sampai 5 ke berkas.**

```krc
# dialek: semurup
netapka_variabel f = bukak("angka.txt", "tulih")
ntuk i dalom rentang(1, 6) {
    tulih(f, i + "\n")
}
tutup(f)
citak baco("angka.txt")
```

```hasil
1
2
3
4
5
```

## Pelajaran 12

**Latihan 12.1: Pembagian aman.**

```krc masukan=10|0
# dialek: semurup
netapka_variabel a = bilangan_bulat(masukka())
netapka_variabel b = bilangan_bulat(masukka())
cubo {
    citak a / b
} kecuali {
    citak "tidak bisa dibagi nol"
}
```

```hasil
tidak bisa dibagi nol
```

**Latihan 12.2: Fungsi `periksa_umur`.**

```krc
# dialek: semurup
jlehka periksa_umur(umur) {
    kalu umur lebih_kecik_jak 0 {
        angkatka "umur tidak boleh negatif"
    }
    balikka umur
}

cubo {
    citak periksa_umur(20)
    citak periksa_umur(0 - 5)
} kecuali pesan {
    citak "Ditolak: " + pesan
}
```

```hasil
20
Ditolak: umur tidak boleh negatif
```

**Latihan 12.3: Berkas yang mungkin tidak ada.**

```krc
# dialek: semurup
cubo {
    citak baco("tidak-ada.txt")
} kecuali {
    citak "kosong"
}
```

```hasil
kosong
```

## Pelajaran 13

Tantangan di pelajaran ini tidak punya jawaban tunggal. Contoh untuk tantangan 3 (menolak nilai di luar 0 sampai 100), yang bisa kamu taruh sebagai fungsi di modul:

```krc
# dialek: semurup
jlehka periksa_nilai(nilai) {
    kalu nilai lebih_kecik_jak 0 atau nilai lebih_gedang_jak 100 {
        angkatka "nilai harus antara 0 dan 100"
    }
    balikka nilai
}

cubo {
    citak periksa_nilai(85)
    citak periksa_nilai(120)
} kecuali pesan {
    citak "Ditolak: " + pesan
}
```

```hasil
85
Ditolak: nilai harus antara 0 dan 100
```

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
