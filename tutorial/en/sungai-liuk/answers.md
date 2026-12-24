# Answers to the exercises

Try the exercises yourself first. There are many correct ways, so your answer may differ from the one here as long as the result is the same.

## Lesson 1

**Exercise 1.1: Print your name.**

```krc
# dialek: sungai-liuk
cetak "Budi"
```

```hasil
Budi
```

**Exercise 1.2: Three lines of a poem with one `cetak`.**

```krc
# dialek: sungai-liuk
cetak "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Exercise 1.3: A sentence with quotation marks.**

```krc
# dialek: sungai-liuk
cetak "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Lesson 2

**Exercise 2.1: The barang `nama` and `kota`.**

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

**Exercise 2.2: Balance.**

```krc
# dialek: sungai-liuk
jeloehkan_variable saldo = 100
saldo = saldo + 50
cetak saldo
```

```hasil
150
```

**Exercise 2.3: The kinds of `"42"` and `42`.**

```krc
# dialek: sungai-liuk
cetak tipe("42")
cetak tipe(42)
```

```hasil
katu
bilangan_buloik
```

## Lesson 3

**Exercise 3.1: Area of a rectangle.**

```krc
# dialek: sungai-liuk
jeloehkan_variable p = 12
jeloehkan_variable l = 5
cetak "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Exercise 3.2: Remainder of 100 divided by 7.**

```krc
# dialek: sungai-liuk
cetak 100 % 7
```

```hasil
2
```

**Exercise 3.3: Celsius to Fahrenheit.**

```krc
# dialek: sungai-liuk
jeloehkan_variable celsius = 30
cetak celsius * 9 / 5 + 32
```

```hasil
86
```

## Lesson 4

**Exercise 4.1: Name and city.**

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

**Exercise 4.2: Average of two numbers.**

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

**Exercise 4.3: Area of a square.**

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

## Lesson 5

**Exercise 5.1: Even or odd.**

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

**Exercise 5.2: Child, teenager or adult.**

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

**Exercise 5.3: The largest of three numbers.**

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

## Lesson 6

**Exercise 6.1: Countdown from 10 to 1.**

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

**Exercise 6.2: The 7 times table.**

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

**Exercise 6.3: Sum of the even numbers from 1 to 50.**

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

## Lesson 7

**Exercise 7.1: Five names with numbers.**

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

**Exercise 7.2: Sum and smallest value.**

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

**Exercise 7.3: Squares of 1 to 5.**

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

## Lesson 8

**Exercise 8.1: The function `genap`.**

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

**Exercise 8.2: The function `terbesar`.**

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

**Exercise 8.3: The function `balik_kata` without `tebaloik`.**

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

## Lesson 9

**Exercise 9.1: Total price from a map.**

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

**Exercise 9.2: `nama_bulan` with `pilih`.**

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

**Exercise 9.3: Counting the letters in "kerinci".**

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

## Lesson 10

**Exercise 10.1: Number of words.**

```krc
# dialek: sungai-liuk
cetak panjong(pisah("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Exercise 10.2: Palindrome or not.**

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

**Exercise 10.3: "a,b,c" becomes "a-b-c".**

```krc
# dialek: sungai-liuk
cetak disatu(pisah("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Lesson 11

**Exercise 11.1: Three names in a file.**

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

**Exercise 11.2: Counting lines.**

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

**Exercise 11.3: The numbers 1 to 5 in a file.**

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

## Lesson 12

**Exercise 12.1: Safe division.**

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

**Exercise 12.2: The function `periksa_umur`.**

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

**Exercise 12.3: A file that might not exist.**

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

## Lesson 13

The challenges in this lesson have no single answer. Here is an example for challenge 3 (refusing scores outside 0 to 100), which you can place as a function in the module:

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
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
