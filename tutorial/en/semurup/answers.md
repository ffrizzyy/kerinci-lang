# Answers to the exercises

Try the exercises yourself first. There are many correct ways, so your answer may differ from the one here as long as the result is the same.

## Lesson 1

**Exercise 1.1: Print your name.**

```krc
# dialek: semurup
citak "Budi"
```

```hasil
Budi
```

**Exercise 1.2: Three lines of a poem with one `citak`.**

```krc
# dialek: semurup
citak "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Exercise 1.3: A sentence with quotation marks.**

```krc
# dialek: semurup
citak "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Lesson 2

**Exercise 2.1: The barang `nama` and `kota`.**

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

**Exercise 2.2: Balance.**

```krc
# dialek: semurup
netapka_variabel saldo = 100
saldo = saldo + 50
citak saldo
```

```hasil
150
```

**Exercise 2.3: The kinds of `"42"` and `42`.**

```krc
# dialek: semurup
citak mecom("42")
citak mecom(42)
```

```hasil
teks
bilangan_bulat
```

## Lesson 3

**Exercise 3.1: Area of a rectangle.**

```krc
# dialek: semurup
netapka_variabel p = 12
netapka_variabel l = 5
citak "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Exercise 3.2: Remainder of 100 divided by 7.**

```krc
# dialek: semurup
citak 100 % 7
```

```hasil
2
```

**Exercise 3.3: Celsius to Fahrenheit.**

```krc
# dialek: semurup
netapka_variabel celsius = 30
citak celsius * 9 / 5 + 32
```

```hasil
86
```

## Lesson 4

**Exercise 4.1: Name and city.**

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

**Exercise 4.2: Average of two numbers.**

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

**Exercise 4.3: Area of a square.**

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

## Lesson 5

**Exercise 5.1: Even or odd.**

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

**Exercise 5.2: Child, teenager or adult.**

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

**Exercise 5.3: The largest of three numbers.**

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

## Lesson 6

**Exercise 6.1: Countdown from 10 to 1.**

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

**Exercise 6.2: The 7 times table.**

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

**Exercise 6.3: Sum of the even numbers from 1 to 50.**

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

## Lesson 7

**Exercise 7.1: Five names with numbers.**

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

**Exercise 7.2: Sum and smallest value.**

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

**Exercise 7.3: Squares of 1 to 5.**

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

## Lesson 8

**Exercise 8.1: The function `genap`.**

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

**Exercise 8.2: The function `terbesar`.**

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

**Exercise 8.3: The function `balik_kata` without `tebalik`.**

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

## Lesson 9

**Exercise 9.1: Total price from a map.**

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

**Exercise 9.2: `nama_bulan` with `cucokka`.**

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

**Exercise 9.3: Counting the letters in "kerinci".**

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

## Lesson 10

**Exercise 10.1: Number of words.**

```krc
# dialek: semurup
citak panjang(pecah("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Exercise 10.2: Palindrome or not.**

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

**Exercise 10.3: "a,b,c" becomes "a-b-c".**

```krc
# dialek: semurup
citak gabung(pecah("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Lesson 11

**Exercise 11.1: Three names in a file.**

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

**Exercise 11.2: Counting lines.**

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

**Exercise 11.3: The numbers 1 to 5 in a file.**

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

## Lesson 12

**Exercise 12.1: Safe division.**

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

**Exercise 12.2: The function `periksa_umur`.**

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

**Exercise 12.3: A file that might not exist.**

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

## Lesson 13

The challenges in this lesson have no single answer. Here is an example for challenge 3 (refusing scores outside 0 to 100), which you can place as a function in the module:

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
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
