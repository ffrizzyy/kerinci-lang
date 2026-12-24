# Answers to the exercises

Try the exercises yourself first. There are many correct ways, so your answer may differ from the one here as long as the result is the same.

## Lesson 1

**Exercise 1.1: Print your name.**

```krc
# dialek: sungai-penuh
bniakan "Budi"
```

```hasil
Budi
```

**Exercise 1.2: Three lines of a poem with one `bniakan`.**

```krc
# dialek: sungai-penuh
bniakan "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Exercise 1.3: A sentence with quotation marks.**

```krc
# dialek: sungai-penuh
bniakan "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Lesson 2

**Exercise 2.1: The barang `nama` and `kota`.**

```krc
# dialek: sungai-penuh
adot nama = "Budi"
adot kota = "Sungai Penuh"
bniakan nama
bniakan kota
```

```hasil
Budi
Sungai Penuh
```

**Exercise 2.2: Balance.**

```krc
# dialek: sungai-penuh
adot saldo = 100
saldo = saldo + 50
bniakan saldo
```

```hasil
150
```

**Exercise 2.3: The kinds of `"42"` and `42`.**

```krc
# dialek: sungai-penuh
bniakan ntuk("42")
bniakan ntuk(42)
```

```hasil
tulih
bilangan_buliak
```

## Lesson 3

**Exercise 3.1: Area of a rectangle.**

```krc
# dialek: sungai-penuh
adot p = 12
adot l = 5
bniakan "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Exercise 3.2: Remainder of 100 divided by 7.**

```krc
# dialek: sungai-penuh
bniakan 100 % 7
```

```hasil
2
```

**Exercise 3.3: Celsius to Fahrenheit.**

```krc
# dialek: sungai-penuh
adot celsius = 30
bniakan celsius * 9 / 5 + 32
```

```hasil
86
```

## Lesson 4

**Exercise 4.1: Name and city.**

```krc masukan=Budi|Sungai Penuh
# dialek: sungai-penuh
bniakan "Nama?"
adot nama = tamokkan()
bniakan "Kota?"
adot kota = tamokkan()
bniakan nama + " tinggal di " + kota
```

```hasil
Nama?
Kota?
Budi tinggal di Sungai Penuh
```

**Exercise 4.2: Average of two numbers.**

```krc masukan=7|10
# dialek: sungai-penuh
bniakan "Bilangan pertama?"
adot a = bulangan_buliak(tamokkan())
bniakan "Bilangan kedua?"
adot b = bulangan_buliak(tamokkan())
bniakan "Rata-rata: " + bagi(a + b, 2)
```

```hasil
Bilangan pertama?
Bilangan kedua?
Rata-rata: 8.5
```

**Exercise 4.3: Area of a square.**

```krc masukan=6
# dialek: sungai-penuh
bniakan "Panjang sisi?"
adot sisi = bulangan_buliak(tamokkan())
bniakan "Luas: " + (sisi * sisi)
```

```hasil
Panjang sisi?
Luas: 36
```

## Lesson 5

**Exercise 5.1: Even or odd.**

```krc masukan=7
# dialek: sungai-penuh
bniakan "Bilangan?"
adot n = bulangan_buliak(tamokkan())
kalo n % 2 samang_ntuk 0 {
    bniakan "genap"
} laingnyo {
    bniakan "ganjil"
}
```

```hasil
Bilangan?
ganjil
```

**Exercise 5.2: Child, teenager or adult.**

```krc masukan=15
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = bulangan_buliak(tamokkan())
kalo umur lbih_nek 13 {
    bniakan "anak"
} laingnyo kalo umur lbih_nek_atau_sumang_ntuk 17 {
    bniakan "remaja"
} laingnyo {
    bniakan "dewasa"
}
```

```hasil
Umur?
remaja
```

**Exercise 5.3: The largest of three numbers.**

```krc masukan=4|9|6
# dialek: sungai-penuh
adot a = bulangan_buliak(tamokkan())
adot b = bulangan_buliak(tamokkan())
adot c = bulangan_buliak(tamokkan())
adot terbesar = a
kalo b lbih_gdiang terbesar { terbesar = b }
kalo c lbih_gdiang terbesar { terbesar = c }
bniakan "Terbesar: " + terbesar
```

```hasil
Terbesar: 9
```

## Lesson 6

**Exercise 6.1: Countdown from 10 to 1.**

```krc
# dialek: sungai-penuh
ndok i dalon rentan(10, 0, 0 - 1) {
    bniakan i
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
# dialek: sungai-penuh
ndok i dalon rentan(1, 11) {
    bniakan "7 x " + i + " = " + (7 * i)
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
# dialek: sungai-penuh
adot total = 0
ndok i dalon rentan(2, 51, 2) {
    total = total + i
}
bniakan total
```

```hasil
650
```

## Lesson 7

**Exercise 7.1: Five names with numbers.**

```krc
# dialek: sungai-penuh
adot nama = ["Budi", "Sari", "Dewi", "Andi", "Rina"]
ndok i dalon rentan(panjan(nama)) {
    bniakan (i + 1) + ". " + nama[i]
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
# dialek: sungai-penuh
adot angka = [14, 3, 27, 9, 21]
adot jumlah = 0
adot terkecil = angka[0]
ndok a dalon angka {
    jumlah = jumlah + a
    kalo a lbih_nek terkecil { terkecil = a }
}
bniakan "Jumlah: " + jumlah
bniakan "Terkecil: " + terkecil
```

```hasil
Jumlah: 74
Terkecil: 3
```

**Exercise 7.3: Squares of 1 to 5.**

```krc
# dialek: sungai-penuh
adot kuadrat = []
ndok i dalon rentan(1, 6) {
    tambohkan(kuadrat, i * i)
}
bniakan kuadrat
```

```hasil
[1, 4, 9, 16, 25]
```

## Lesson 8

**Exercise 8.1: The function `genap`.**

```krc
# dialek: sungai-penuh
arti genap(n) {
    balikkan n % 2 samang_ntuk 0
}
bniakan genap(4)
bniakan genap(7)
```

```hasil
bnia
salah
```

**Exercise 8.2: The function `terbesar`.**

```krc
# dialek: sungai-penuh
arti terbesar(daftar_angka) {
    adot hasil = daftar_angka[0]
    ndok a dalon daftar_angka {
        kalo a lbih_gdiang hasil { hasil = a }
    }
    balikkan hasil
}
bniakan terbesar([3, 9, 4])
```

```hasil
9
```

**Exercise 8.3: The function `balik_kata` without `tabalik`.**

```krc
# dialek: sungai-penuh
arti balik_kata(nilai_teks) {
    adot hasil = ""
    ndok huruf dalon nilai_teks {
        hasil = huruf + hasil
    }
    balikkan hasil
}
bniakan balik_kata("kerinci")
```

```hasil
icnirek
```

## Lesson 9

**Exercise 9.1: Total price from a map.**

```krc
# dialek: sungai-penuh
adot harga = {"kopi": 12000, "teh": 8000, "roti": 15000}
adot total = 0
ndok barang_ini dalon harga {
    total = total + harga[barang_ini]
}
bniakan "Total: " + total
```

```hasil
Total: 35000
```

**Exercise 9.2: `nama_bulan` with `kirokan`.**

```krc
# dialek: sungai-penuh
arti nama_bulan(n) {
    kirokan n {
        kalo 1 { balikkan "Januari" }
        kalo 2 { balikkan "Februari" }
        kalo 3 { balikkan "Maret" }
        laingnyo { balikkan "tidak dikenal" }
    }
}
bniakan nama_bulan(2)
bniakan nama_bulan(9)
```

```hasil
Februari
tidak dikenal
```

**Exercise 9.3: Counting the letters in "kerinci".**

```krc
# dialek: sungai-penuh
adot jumlah = {}
ndok huruf dalon "kerinci" {
    kalo adea_dalon(jumlah, huruf) {
        jumlah[huruf] = jumlah[huruf] + 1
    } laingnyo {
        jumlah[huruf] = 1
    }
}
bniakan jumlah
```

```hasil
{"k": 1, "e": 1, "r": 1, "i": 2, "n": 1, "c": 1}
```

## Lesson 10

**Exercise 10.1: Number of words.**

```krc
# dialek: sungai-penuh
bniakan panjan(pcah("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Exercise 10.2: Palindrome or not.**

```krc
# dialek: sungai-penuh
arti kabar_palindrom(kata) {
    kalo kata samang_ntuk tabalik(kata) {
        bniakan kata + ": palindrom"
    } laingnyo {
        bniakan kata + ": bukan"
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
# dialek: sungai-penuh
bniakan gabun(pcah("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Lesson 11

**Exercise 11.1: Three names in a file.**

```krc
# dialek: sungai-penuh
tulih("nama.txt", gabun(["Budi", "Sari", "Dewi"], "\n") + "\n")
bniakan baco("nama.txt")
```

```hasil
Budi
Sari
Dewi
```

**Exercise 11.2: Counting lines.**

```krc
# dialek: sungai-penuh
tulih("data.txt", "satu\ndua\ntiga\nempat\n")
adot jumlah = 0
ndok baris dalon bukiak("data.txt") {
    jumlah = jumlah + 1
}
bniakan "Jumlah baris: " + jumlah
```

```hasil
Jumlah baris: 4
```

**Exercise 11.3: The numbers 1 to 5 in a file.**

```krc
# dialek: sungai-penuh
adot f = bukiak("angka.txt", "nulaih")
ndok i dalon rentan(1, 6) {
    tulih(f, i + "\n")
}
tutauk(f)
bniakan baco("angka.txt")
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
# dialek: sungai-penuh
adot a = bulangan_buliak(tamokkan())
adot b = bulangan_buliak(tamokkan())
cubo {
    bniakan a / b
} tangkak {
    bniakan "tidak bisa dibagi nol"
}
```

```hasil
tidak bisa dibagi nol
```

**Exercise 12.2: The function `periksa_umur`.**

```krc
# dialek: sungai-penuh
arti periksa_umur(umur) {
    kalo umur lbih_nek 0 {
        imbehkan "umur tidak boleh negatif"
    }
    balikkan umur
}

cubo {
    bniakan periksa_umur(20)
    bniakan periksa_umur(0 - 5)
} tangkak pesan {
    bniakan "Ditolak: " + pesan
}
```

```hasil
20
Ditolak: umur tidak boleh negatif
```

**Exercise 12.3: A file that might not exist.**

```krc
# dialek: sungai-penuh
cubo {
    bniakan baco("tidak-ada.txt")
} tangkak {
    bniakan "kosong"
}
```

```hasil
kosong
```

## Lesson 13

The challenges in this lesson have no single answer. Here is an example for challenge 3 (refusing scores outside 0 to 100), which you can place as a function in the module:

```krc
# dialek: sungai-penuh
arti periksa_nilai(nilai) {
    kalo nilai lbih_nek 0 atau nilai lbih_gdiang 100 {
        imbehkan "nilai harus antara 0 dan 100"
    }
    balikkan nilai
}

cubo {
    bniakan periksa_nilai(85)
    bniakan periksa_nilai(120)
} tangkak pesan {
    bniakan "Ditolak: " + pesan
}
```

```hasil
85
Ditolak: nilai harus antara 0 dan 100
```

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
