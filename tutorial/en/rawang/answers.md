# Answers to the exercises

Try the exercises yourself first. There are many correct ways, so your answer may differ from the one here as long as the result is the same.

## Lesson 1

**Exercise 1.1: Print your name.**

```krc
# dialek: rawang
nyitek "Budi"
```

```hasil
Budi
```

**Exercise 1.2: Three lines of a poem with one `nyitek`.**

```krc
# dialek: rawang
nyitek "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Exercise 1.3: A sentence with quotation marks.**

```krc
# dialek: rawang
nyitek "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Lesson 2

**Exercise 2.1: The barang `nama` and `kota`.**

```krc
# dialek: rawang
mendeklerasikan_ubeh nama = "Budi"
mendeklerasikan_ubeh kota = "Sungai Penuh"
nyitek nama
nyitek kota
```

```hasil
Budi
Sungai Penuh
```

**Exercise 2.2: Balance.**

```krc
# dialek: rawang
mendeklerasikan_ubeh saldo = 100
saldo = saldo + 50
nyitek saldo
```

```hasil
150
```

**Exercise 2.3: The kinds of `"42"` and `42`.**

```krc
# dialek: rawang
nyitek tipe("42")
nyitek tipe(42)
```

```hasil
teks
bilange_bulauk
```

## Lesson 3

**Exercise 3.1: Area of a rectangle.**

```krc
# dialek: rawang
mendeklerasikan_ubeh p = 12
mendeklerasikan_ubeh l = 5
nyitek "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Exercise 3.2: Remainder of 100 divided by 7.**

```krc
# dialek: rawang
nyitek 100 % 7
```

```hasil
2
```

**Exercise 3.3: Celsius to Fahrenheit.**

```krc
# dialek: rawang
mendeklerasikan_ubeh celsius = 30
nyitek celsius * 9 / 5 + 32
```

```hasil
86
```

## Lesson 4

**Exercise 4.1: Name and city.**

```krc masukan=Budi|Sungai Penuh
# dialek: rawang
nyitek "Nama?"
mendeklerasikan_ubeh nama = tamek()
nyitek "Kota?"
mendeklerasikan_ubeh kota = tamek()
nyitek nama + " tinggal di " + kota
```

```hasil
Nama?
Kota?
Budi tinggal di Sungai Penuh
```

**Exercise 4.2: Average of two numbers.**

```krc masukan=7|10
# dialek: rawang
nyitek "Bilangan pertama?"
mendeklerasikan_ubeh a = bilange_bulauk(tamek())
nyitek "Bilangan kedua?"
mendeklerasikan_ubeh b = bilange_bulauk(tamek())
nyitek "Rata-rata: " + bagui(a + b, 2)
```

```hasil
Bilangan pertama?
Bilangan kedua?
Rata-rata: 8.5
```

**Exercise 4.3: Area of a square.**

```krc masukan=6
# dialek: rawang
nyitek "Panjang sisi?"
mendeklerasikan_ubeh sisi = bilange_bulauk(tamek())
nyitek "Luas: " + (sisi * sisi)
```

```hasil
Panjang sisi?
Luas: 36
```

## Lesson 5

**Exercise 5.1: Even or odd.**

```krc masukan=7
# dialek: rawang
nyitek "Bilangan?"
mendeklerasikan_ubeh n = bilange_bulauk(tamek())
kalew n % 2 samiw_janggi 0 {
    nyitek "genap"
} anu_laing {
    nyitek "ganjil"
}
```

```hasil
Bilangan?
ganjil
```

**Exercise 5.2: Child, teenager or adult.**

```krc masukan=15
# dialek: rawang
nyitek "Umur?"
mendeklerasikan_ubeh umur = bilange_bulauk(tamek())
kalew umur lebuih_nek_jangi 13 {
    nyitek "anak"
} anu_laing kalew umur lebuih_nek_atau_samiu_jangi 17 {
    nyitek "remaja"
} anu_laing {
    nyitek "dewasa"
}
```

```hasil
Umur?
remaja
```

**Exercise 5.3: The largest of three numbers.**

```krc masukan=4|9|6
# dialek: rawang
mendeklerasikan_ubeh a = bilange_bulauk(tamek())
mendeklerasikan_ubeh b = bilange_bulauk(tamek())
mendeklerasikan_ubeh c = bilange_bulauk(tamek())
mendeklerasikan_ubeh terbesar = a
kalew b lebuih_gedo_jangi terbesar { terbesar = b }
kalew c lebuih_gedo_jangi terbesar { terbesar = c }
nyitek "Terbesar: " + terbesar
```

```hasil
Terbesar: 9
```

## Lesson 6

**Exercise 6.1: Countdown from 10 to 1.**

```krc
# dialek: rawang
ndek i dali rentang(10, 0, 0 - 1) {
    nyitek i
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
# dialek: rawang
ndek i dali rentang(1, 11) {
    nyitek "7 x " + i + " = " + (7 * i)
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
# dialek: rawang
mendeklerasikan_ubeh total = 0
ndek i dali rentang(2, 51, 2) {
    total = total + i
}
nyitek total
```

```hasil
650
```

## Lesson 7

**Exercise 7.1: Five names with numbers.**

```krc
# dialek: rawang
mendeklerasikan_ubeh nama = ["Budi", "Sari", "Dewi", "Andi", "Rina"]
ndek i dali rentang(panjau(nama)) {
    nyitek (i + 1) + ". " + nama[i]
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
# dialek: rawang
mendeklerasikan_ubeh angka = [14, 3, 27, 9, 21]
mendeklerasikan_ubeh jumlah = 0
mendeklerasikan_ubeh terkecil = angka[0]
ndek a dali angka {
    jumlah = jumlah + a
    kalew a lebuih_nek_jangi terkecil { terkecil = a }
}
nyitek "Jumlah: " + jumlah
nyitek "Terkecil: " + terkecil
```

```hasil
Jumlah: 74
Terkecil: 3
```

**Exercise 7.3: Squares of 1 to 5.**

```krc
# dialek: rawang
mendeklerasikan_ubeh kuadrat = []
ndek i dali rentang(1, 6) {
    tambeh_baluik(kuadrat, i * i)
}
nyitek kuadrat
```

```hasil
[1, 4, 9, 16, 25]
```

## Lesson 8

**Exercise 8.1: The function `genap`.**

```krc
# dialek: rawang
artui genap(n) {
    bageuh_baluik n % 2 samiw_janggi 0
}
nyitek genap(4)
nyitek genap(7)
```

```hasil
betoi
salauh
```

**Exercise 8.2: The function `terbesar`.**

```krc
# dialek: rawang
artui terbesar(daftar_angka) {
    mendeklerasikan_ubeh hasil = daftar_angka[0]
    ndek a dali daftar_angka {
        kalew a lebuih_gedo_jangi hasil { hasil = a }
    }
    bageuh_baluik hasil
}
nyitek terbesar([3, 9, 4])
```

```hasil
9
```

**Exercise 8.3: The function `balik_kata` without `tebaleuk`.**

```krc
# dialek: rawang
artui balik_kata(nilai_teks) {
    mendeklerasikan_ubeh hasil = ""
    ndek huruf dali nilai_teks {
        hasil = huruf + hasil
    }
    bageuh_baluik hasil
}
nyitek balik_kata("kerinci")
```

```hasil
icnirek
```

## Lesson 9

**Exercise 9.1: Total price from a map.**

```krc
# dialek: rawang
mendeklerasikan_ubeh harga = {"kopi": 12000, "teh": 8000, "roti": 15000}
mendeklerasikan_ubeh total = 0
ndek barang_ini dali harga {
    total = total + harga[barang_ini]
}
nyitek "Total: " + total
```

```hasil
Total: 35000
```

**Exercise 9.2: `nama_bulan` with `cuceukkan`.**

```krc
# dialek: rawang
artui nama_bulan(n) {
    cuceukkan n {
        kalew 1 { bageuh_baluik "Januari" }
        kalew 2 { bageuh_baluik "Februari" }
        kalew 3 { bageuh_baluik "Maret" }
        anu_laing { bageuh_baluik "tidak dikenal" }
    }
}
nyitek nama_bulan(2)
nyitek nama_bulan(9)
```

```hasil
Februari
tidak dikenal
```

**Exercise 9.3: Counting the letters in "kerinci".**

```krc
# dialek: rawang
mendeklerasikan_ubeh jumlah = {}
ndek huruf dali "kerinci" {
    kalew meriseuh(jumlah, huruf) {
        jumlah[huruf] = jumlah[huruf] + 1
    } anu_laing {
        jumlah[huruf] = 1
    }
}
nyitek jumlah
```

```hasil
{"k": 1, "e": 1, "r": 1, "i": 2, "n": 1, "c": 1}
```

## Lesson 10

**Exercise 10.1: Number of words.**

```krc
# dialek: rawang
nyitek panjau(pecauh("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Exercise 10.2: Palindrome or not.**

```krc
# dialek: rawang
artui kabar_palindrom(kata) {
    kalew kata samiw_janggi tebaleuk(kata) {
        nyitek kata + ": palindrom"
    } anu_laing {
        nyitek kata + ": bukan"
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
# dialek: rawang
nyitek selumpok(pecauh("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Lesson 11

**Exercise 11.1: Three names in a file.**

```krc
# dialek: rawang
tuloh("nama.txt", selumpok(["Budi", "Sari", "Dewi"], "\n") + "\n")
nyitek baco("nama.txt")
```

```hasil
Budi
Sari
Dewi
```

**Exercise 11.2: Counting lines.**

```krc
# dialek: rawang
tuloh("data.txt", "satu\ndua\ntiga\nempat\n")
mendeklerasikan_ubeh jumlah = 0
ndek baris dali bukek("data.txt") {
    jumlah = jumlah + 1
}
nyitek "Jumlah baris: " + jumlah
```

```hasil
Jumlah baris: 4
```

**Exercise 11.3: The numbers 1 to 5 in a file.**

```krc
# dialek: rawang
mendeklerasikan_ubeh f = bukek("angka.txt", "nuloh")
ndek i dali rentang(1, 6) {
    tuloh(f, i + "\n")
}
tutangk(f)
nyitek baco("angka.txt")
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
# dialek: rawang
mendeklerasikan_ubeh a = bilange_bulauk(tamek())
mendeklerasikan_ubeh b = bilange_bulauk(tamek())
cube {
    nyitek a / b
} selaing {
    nyitek "tidak bisa dibagi nol"
}
```

```hasil
tidak bisa dibagi nol
```

**Exercise 12.2: The function `periksa_umur`.**

```krc
# dialek: rawang
artui periksa_umur(umur) {
    kalew umur lebuih_nek_jangi 0 {
        tuok "umur tidak boleh negatif"
    }
    bageuh_baluik umur
}

cube {
    nyitek periksa_umur(20)
    nyitek periksa_umur(0 - 5)
} selaing pesan {
    nyitek "Ditolak: " + pesan
}
```

```hasil
20
Ditolak: umur tidak boleh negatif
```

**Exercise 12.3: A file that might not exist.**

```krc
# dialek: rawang
cube {
    nyitek baco("tidak-ada.txt")
} selaing {
    nyitek "kosong"
}
```

```hasil
kosong
```

## Lesson 13

The challenges in this lesson have no single answer. Here is an example for challenge 3 (refusing scores outside 0 to 100), which you can place as a function in the module:

```krc
# dialek: rawang
artui periksa_nilai(nilai) {
    kalew nilai lebuih_nek_jangi 0 atau nilai lebuih_gedo_jangi 100 {
        tuok "nilai harus antara 0 dan 100"
    }
    bageuh_baluik nilai
}

cube {
    nyitek periksa_nilai(85)
    nyitek periksa_nilai(120)
} selaing pesan {
    nyitek "Ditolak: " + pesan
}
```

```hasil
85
Ditolak: nilai harus antara 0 dan 100
```

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
