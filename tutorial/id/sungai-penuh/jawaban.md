# Jawaban latihan

Cobalah mengerjakan sendiri dulu. Ada banyak cara benar, jadi jawabanmu boleh berbeda dari di sini selama hasilnya sama.

## Pelajaran 1

**Latihan 1.1: Cetak namamu.**

```krc
# dialek: sungai-penuh
bniakan "Budi"
```

```hasil
Budi
```

**Latihan 1.2: Tiga baris puisi dengan satu `bniakan`.**

```krc
# dialek: sungai-penuh
bniakan "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Latihan 1.3: Kalimat dengan tanda kutip.**

```krc
# dialek: sungai-penuh
bniakan "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Pelajaran 2

**Latihan 2.1: Barang `nama` dan `kota`.**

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

**Latihan 2.2: Saldo.**

```krc
# dialek: sungai-penuh
adot saldo = 100
saldo = saldo + 50
bniakan saldo
```

```hasil
150
```

**Latihan 2.3: Jenis `"42"` dan `42`.**

```krc
# dialek: sungai-penuh
bniakan ntuk("42")
bniakan ntuk(42)
```

```hasil
tulih
bilangan_buliak
```

## Pelajaran 3

**Latihan 3.1: Luas persegi panjang.**

```krc
# dialek: sungai-penuh
adot p = 12
adot l = 5
bniakan "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Latihan 3.2: Sisa 100 dibagi 7.**

```krc
# dialek: sungai-penuh
bniakan 100 % 7
```

```hasil
2
```

**Latihan 3.3: Celsius ke Fahrenheit.**

```krc
# dialek: sungai-penuh
adot celsius = 30
bniakan celsius * 9 / 5 + 32
```

```hasil
86
```

## Pelajaran 4

**Latihan 4.1: Nama dan kota.**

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

**Latihan 4.2: Rata-rata dua bilangan.**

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

**Latihan 4.3: Luas persegi.**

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

## Pelajaran 5

**Latihan 5.1: Genap atau ganjil.**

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

**Latihan 5.2: Anak, remaja, atau dewasa.**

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

**Latihan 5.3: Yang terbesar dari tiga bilangan.**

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

## Pelajaran 6

**Latihan 6.1: Hitung mundur 10 sampai 1.**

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

**Latihan 6.2: Tabel kali 7.**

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

**Latihan 6.3: Jumlah bilangan genap 1 sampai 50.**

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

## Pelajaran 7

**Latihan 7.1: Lima nama dengan nomor.**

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

**Latihan 7.2: Jumlah dan nilai terkecil.**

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

**Latihan 7.3: Kuadrat 1 sampai 5.**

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

## Pelajaran 8

**Latihan 8.1: Fungsi `genap`.**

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

**Latihan 8.2: Fungsi `terbesar`.**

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

**Latihan 8.3: Fungsi `balik_kata` tanpa `tabalik`.**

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

## Pelajaran 9

**Latihan 9.1: Total harga dari peta.**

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

**Latihan 9.2: `nama_bulan` dengan `kirokan`.**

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

**Latihan 9.3: Menghitung huruf dalam "kerinci".**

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

## Pelajaran 10

**Latihan 10.1: Jumlah kata.**

```krc
# dialek: sungai-penuh
bniakan panjan(pcah("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Latihan 10.2: Palindrom atau bukan.**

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

**Latihan 10.3: "a,b,c" menjadi "a-b-c".**

```krc
# dialek: sungai-penuh
bniakan gabun(pcah("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Pelajaran 11

**Latihan 11.1: Tiga nama ke berkas.**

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

**Latihan 11.2: Menghitung baris.**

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

**Latihan 11.3: Bilangan 1 sampai 5 ke berkas.**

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

## Pelajaran 12

**Latihan 12.1: Pembagian aman.**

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

**Latihan 12.2: Fungsi `periksa_umur`.**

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

**Latihan 12.3: Berkas yang mungkin tidak ada.**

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

## Pelajaran 13

Tantangan di pelajaran ini tidak punya jawaban tunggal. Contoh untuk tantangan 3 (menolak nilai di luar 0 sampai 100), yang bisa kamu taruh sebagai fungsi di modul:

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
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
