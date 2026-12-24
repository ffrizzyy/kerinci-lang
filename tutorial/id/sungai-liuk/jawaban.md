# Jawaban latihan

Cobalah mengerjakan sendiri dulu. Ada banyak cara benar, jadi jawabanmu boleh berbeda dari di sini selama hasilnya sama.

## Pelajaran 1

**Latihan 1.1: Cetak namamu.**

```krc
# dialek: sungai-liuk
cetak "Budi"
```

```hasil
Budi
```

**Latihan 1.2: Tiga baris puisi dengan satu `cetak`.**

```krc
# dialek: sungai-liuk
cetak "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Latihan 1.3: Kalimat dengan tanda kutip.**

```krc
# dialek: sungai-liuk
cetak "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Pelajaran 2

**Latihan 2.1: Barang `nama` dan `kota`.**

```krc
# dialek: sungai-liuk
jeloehkan_variable nama = "Budi"
jeloehkan_variable kota = "Sungai Penuh"
cetak nama
cetak kota
```

```hasil
Budi
Sungai Penuh
```

**Latihan 2.2: Saldo.**

```krc
# dialek: sungai-liuk
jeloehkan_variable saldo = 100
saldo = saldo + 50
cetak saldo
```

```hasil
150
```

**Latihan 2.3: Jenis `"42"` dan `42`.**

```krc
# dialek: sungai-liuk
cetak tipe("42")
cetak tipe(42)
```

```hasil
katu
bilangan_buloik
```

## Pelajaran 3

**Latihan 3.1: Luas persegi panjang.**

```krc
# dialek: sungai-liuk
jeloehkan_variable p = 12
jeloehkan_variable l = 5
cetak "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Latihan 3.2: Sisa 100 dibagi 7.**

```krc
# dialek: sungai-liuk
cetak 100 % 7
```

```hasil
2
```

**Latihan 3.3: Celsius ke Fahrenheit.**

```krc
# dialek: sungai-liuk
jeloehkan_variable celsius = 30
cetak celsius * 9 / 5 + 32
```

```hasil
86
```

## Pelajaran 4

**Latihan 4.1: Nama dan kota.**

```krc masukan=Budi|Sungai Penuh
# dialek: sungai-liuk
cetak "Nama?"
jeloehkan_variable nama = masukan()
cetak "Kota?"
jeloehkan_variable kota = masukan()
cetak nama + " tinggal di " + kota
```

```hasil
Nama?
Kota?
Budi tinggal di Sungai Penuh
```

**Latihan 4.2: Rata-rata dua bilangan.**

```krc masukan=7|10
# dialek: sungai-liuk
cetak "Bilangan pertama?"
jeloehkan_variable a = bilangan_buloik(masukan())
cetak "Bilangan kedua?"
jeloehkan_variable b = bilangan_buloik(masukan())
cetak "Rata-rata: " + bagi(a + b, 2)
```

```hasil
Bilangan pertama?
Bilangan kedua?
Rata-rata: 8.5
```

**Latihan 4.3: Luas persegi.**

```krc masukan=6
# dialek: sungai-liuk
cetak "Panjang sisi?"
jeloehkan_variable sisi = bilangan_buloik(masukan())
cetak "Luas: " + (sisi * sisi)
```

```hasil
Panjang sisi?
Luas: 36
```

## Pelajaran 5

**Latihan 5.1: Genap atau ganjil.**

```krc masukan=7
# dialek: sungai-liuk
cetak "Bilangan?"
jeloehkan_variable n = bilangan_buloik(masukan())
kalu n % 2 samu_dengu 0 {
    cetak "genap"
} laing {
    cetak "ganjil"
}
```

```hasil
Bilangan?
ganjil
```

**Latihan 5.2: Anak, remaja, atau dewasa.**

```krc masukan=15
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = bilangan_buloik(masukan())
kalu umur lebih_nik_daripadu 13 {
    cetak "anak"
} laing kalu umur lebih_nik_atau_samu_dengu 17 {
    cetak "remaja"
} laing {
    cetak "dewasa"
}
```

```hasil
Umur?
remaja
```

**Latihan 5.3: Yang terbesar dari tiga bilangan.**

```krc masukan=4|9|6
# dialek: sungai-liuk
jeloehkan_variable a = bilangan_buloik(masukan())
jeloehkan_variable b = bilangan_buloik(masukan())
jeloehkan_variable c = bilangan_buloik(masukan())
jeloehkan_variable terbesar = a
kalu b lebih_gedea_daripadu terbesar { terbesar = b }
kalu c lebih_gedea_daripadu terbesar { terbesar = c }
cetak "Terbesar: " + terbesar
```

```hasil
Terbesar: 9
```

## Pelajaran 6

**Latihan 6.1: Hitung mundur 10 sampai 1.**

```krc
# dialek: sungai-liuk
untuk i dalong jarak(10, 0, 0 - 1) {
    cetak i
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
# dialek: sungai-liuk
untuk i dalong jarak(1, 11) {
    cetak "7 x " + i + " = " + (7 * i)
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
# dialek: sungai-liuk
jeloehkan_variable total = 0
untuk i dalong jarak(2, 51, 2) {
    total = total + i
}
cetak total
```

```hasil
650
```

## Pelajaran 7

**Latihan 7.1: Lima nama dengan nomor.**

```krc
# dialek: sungai-liuk
jeloehkan_variable nama = ["Budi", "Sari", "Dewi", "Andi", "Rina"]
untuk i dalong jarak(panjong(nama)) {
    cetak (i + 1) + ". " + nama[i]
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
# dialek: sungai-liuk
jeloehkan_variable angka = [14, 3, 27, 9, 21]
jeloehkan_variable jumlah = 0
jeloehkan_variable terkecil = angka[0]
untuk a dalong angka {
    jumlah = jumlah + a
    kalu a lebih_nik_daripadu terkecil { terkecil = a }
}
cetak "Jumlah: " + jumlah
cetak "Terkecil: " + terkecil
```

```hasil
Jumlah: 74
Terkecil: 3
```

**Latihan 7.3: Kuadrat 1 sampai 5.**

```krc
# dialek: sungai-liuk
jeloehkan_variable kuadrat = []
untuk i dalong jarak(1, 6) {
    tambuh(kuadrat, i * i)
}
cetak kuadrat
```

```hasil
[1, 4, 9, 16, 25]
```

## Pelajaran 8

**Latihan 8.1: Fungsi `genap`.**

```krc
# dialek: sungai-liuk
jeloeh genap(n) {
    baloik n % 2 samu_dengu 0
}
cetak genap(4)
cetak genap(7)
```

```hasil
betew
saloah
```

**Latihan 8.2: Fungsi `terbesar`.**

```krc
# dialek: sungai-liuk
jeloeh terbesar(daftar_angka) {
    jeloehkan_variable hasil = daftar_angka[0]
    untuk a dalong daftar_angka {
        kalu a lebih_gedea_daripadu hasil { hasil = a }
    }
    baloik hasil
}
cetak terbesar([3, 9, 4])
```

```hasil
9
```

**Latihan 8.3: Fungsi `balik_kata` tanpa `tebaloik`.**

```krc
# dialek: sungai-liuk
jeloeh balik_kata(nilai_teks) {
    jeloehkan_variable hasil = ""
    untuk huruf dalong nilai_teks {
        hasil = huruf + hasil
    }
    baloik hasil
}
cetak balik_kata("kerinci")
```

```hasil
icnirek
```

## Pelajaran 9

**Latihan 9.1: Total harga dari peta.**

```krc
# dialek: sungai-liuk
jeloehkan_variable harga = {"kopi": 12000, "teh": 8000, "roti": 15000}
jeloehkan_variable total = 0
untuk barang_ini dalong harga {
    total = total + harga[barang_ini]
}
cetak "Total: " + total
```

```hasil
Total: 35000
```

**Latihan 9.2: `nama_bulan` dengan `pilih`.**

```krc
# dialek: sungai-liuk
jeloeh nama_bulan(n) {
    pilih n {
        kalu 1 { baloik "Januari" }
        kalu 2 { baloik "Februari" }
        kalu 3 { baloik "Maret" }
        laing { baloik "tidak dikenal" }
    }
}
cetak nama_bulan(2)
cetak nama_bulan(9)
```

```hasil
Februari
tidak dikenal
```

**Latihan 9.3: Menghitung huruf dalam "kerinci".**

```krc
# dialek: sungai-liuk
jeloehkan_variable jumlah = {}
untuk huruf dalong "kerinci" {
    kalu isi(jumlah, huruf) {
        jumlah[huruf] = jumlah[huruf] + 1
    } laing {
        jumlah[huruf] = 1
    }
}
cetak jumlah
```

```hasil
{"k": 1, "e": 1, "r": 1, "i": 2, "n": 1, "c": 1}
```

## Pelajaran 10

**Latihan 10.1: Jumlah kata.**

```krc
# dialek: sungai-liuk
cetak panjong(pisah("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Latihan 10.2: Palindrom atau bukan.**

```krc
# dialek: sungai-liuk
jeloeh kabar_palindrom(kata) {
    kalu kata samu_dengu tebaloik(kata) {
        cetak kata + ": palindrom"
    } laing {
        cetak kata + ": bukan"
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
# dialek: sungai-liuk
cetak disatu(pisah("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Pelajaran 11

**Latihan 11.1: Tiga nama ke berkas.**

```krc
# dialek: sungai-liuk
tulas("nama.txt", disatu(["Budi", "Sari", "Dewi"], "\n") + "\n")
cetak bacew("nama.txt")
```

```hasil
Budi
Sari
Dewi
```

**Latihan 11.2: Menghitung baris.**

```krc
# dialek: sungai-liuk
tulas("data.txt", "satu\ndua\ntiga\nempat\n")
jeloehkan_variable jumlah = 0
untuk baris dalong bukeak("data.txt") {
    jumlah = jumlah + 1
}
cetak "Jumlah baris: " + jumlah
```

```hasil
Jumlah baris: 4
```

**Latihan 11.3: Bilangan 1 sampai 5 ke berkas.**

```krc
# dialek: sungai-liuk
jeloehkan_variable f = bukeak("angka.txt", "tulas")
untuk i dalong jarak(1, 6) {
    tulas(f, i + "\n")
}
tutamp(f)
cetak bacew("angka.txt")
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
# dialek: sungai-liuk
jeloehkan_variable a = bilangan_buloik(masukan())
jeloehkan_variable b = bilangan_buloik(masukan())
cubeo {
    cetak a / b
} kecuali {
    cetak "tidak bisa dibagi nol"
}
```

```hasil
tidak bisa dibagi nol
```

**Latihan 12.2: Fungsi `periksa_umur`.**

```krc
# dialek: sungai-liuk
jeloeh periksa_umur(umur) {
    kalu umur lebih_nik_daripadu 0 {
        muncul "umur tidak boleh negatif"
    }
    baloik umur
}

cubeo {
    cetak periksa_umur(20)
    cetak periksa_umur(0 - 5)
} kecuali pesan {
    cetak "Ditolak: " + pesan
}
```

```hasil
20
Ditolak: umur tidak boleh negatif
```

**Latihan 12.3: Berkas yang mungkin tidak ada.**

```krc
# dialek: sungai-liuk
cubeo {
    cetak bacew("tidak-ada.txt")
} kecuali {
    cetak "kosong"
}
```

```hasil
kosong
```

## Pelajaran 13

Tantangan di pelajaran ini tidak punya jawaban tunggal. Contoh untuk tantangan 3 (menolak nilai di luar 0 sampai 100), yang bisa kamu taruh sebagai fungsi di modul:

```krc
# dialek: sungai-liuk
jeloeh periksa_nilai(nilai) {
    kalu nilai lebih_nik_daripadu 0 atu nilai lebih_gedea_daripadu 100 {
        muncul "nilai harus antara 0 dan 100"
    }
    baloik nilai
}

cubeo {
    cetak periksa_nilai(85)
    cetak periksa_nilai(120)
} kecuali pesan {
    cetak "Ditolak: " + pesan
}
```

```hasil
85
Ditolak: nilai harus antara 0 dan 100
```

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
