# Jawaban latihan

Cobalah mengerjakan sendiri dulu. Ada banyak cara benar, jadi jawabanmu boleh berbeda dari di sini selama hasilnya sama.

## Pelajaran 1

**Latihan 1.1: Cetak namamu.**

```krc
# dialek: rawang
nyitek "Budi"
```

```hasil
Budi
```

**Latihan 1.2: Tiga baris puisi dengan satu `nyitek`.**

```krc
# dialek: rawang
nyitek "Gunung tinggi\nLembah dalam\nAir mengalir"
```

```hasil
Gunung tinggi
Lembah dalam
Air mengalir
```

**Latihan 1.3: Kalimat dengan tanda kutip.**

```krc
# dialek: rawang
nyitek "Dia berkata \"selamat pagi\""
```

```hasil
Dia berkata "selamat pagi"
```

## Pelajaran 2

**Latihan 2.1: Barang `nama` dan `kota`.**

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

**Latihan 2.2: Saldo.**

```krc
# dialek: rawang
mendeklerasikan_ubeh saldo = 100
saldo = saldo + 50
nyitek saldo
```

```hasil
150
```

**Latihan 2.3: Jenis `"42"` dan `42`.**

```krc
# dialek: rawang
nyitek tipe("42")
nyitek tipe(42)
```

```hasil
teks
bilange_bulauk
```

## Pelajaran 3

**Latihan 3.1: Luas persegi panjang.**

```krc
# dialek: rawang
mendeklerasikan_ubeh p = 12
mendeklerasikan_ubeh l = 5
nyitek "Luas: " + (p * l)
```

```hasil
Luas: 60
```

**Latihan 3.2: Sisa 100 dibagi 7.**

```krc
# dialek: rawang
nyitek 100 % 7
```

```hasil
2
```

**Latihan 3.3: Celsius ke Fahrenheit.**

```krc
# dialek: rawang
mendeklerasikan_ubeh celsius = 30
nyitek celsius * 9 / 5 + 32
```

```hasil
86
```

## Pelajaran 4

**Latihan 4.1: Nama dan kota.**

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

**Latihan 4.2: Rata-rata dua bilangan.**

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

**Latihan 4.3: Luas persegi.**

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

## Pelajaran 5

**Latihan 5.1: Genap atau ganjil.**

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

**Latihan 5.2: Anak, remaja, atau dewasa.**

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

**Latihan 5.3: Yang terbesar dari tiga bilangan.**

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

## Pelajaran 6

**Latihan 6.1: Hitung mundur 10 sampai 1.**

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

**Latihan 6.2: Tabel kali 7.**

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

**Latihan 6.3: Jumlah bilangan genap 1 sampai 50.**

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

## Pelajaran 7

**Latihan 7.1: Lima nama dengan nomor.**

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

**Latihan 7.2: Jumlah dan nilai terkecil.**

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

**Latihan 7.3: Kuadrat 1 sampai 5.**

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

## Pelajaran 8

**Latihan 8.1: Fungsi `genap`.**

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

**Latihan 8.2: Fungsi `terbesar`.**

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

**Latihan 8.3: Fungsi `balik_kata` tanpa `tebaleuk`.**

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

## Pelajaran 9

**Latihan 9.1: Total harga dari peta.**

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

**Latihan 9.2: `nama_bulan` dengan `cuceukkan`.**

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

**Latihan 9.3: Menghitung huruf dalam "kerinci".**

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

## Pelajaran 10

**Latihan 10.1: Jumlah kata.**

```krc
# dialek: rawang
nyitek panjau(pecauh("saya belajar bahasa kerinci hari ini"))
```

```hasil
6
```

**Latihan 10.2: Palindrom atau bukan.**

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

**Latihan 10.3: "a,b,c" menjadi "a-b-c".**

```krc
# dialek: rawang
nyitek selumpok(pecauh("a,b,c", ","), "-")
```

```hasil
a-b-c
```

## Pelajaran 11

**Latihan 11.1: Tiga nama ke berkas.**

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

**Latihan 11.2: Menghitung baris.**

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

**Latihan 11.3: Bilangan 1 sampai 5 ke berkas.**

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

## Pelajaran 12

**Latihan 12.1: Pembagian aman.**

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

**Latihan 12.2: Fungsi `periksa_umur`.**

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

**Latihan 12.3: Berkas yang mungkin tidak ada.**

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

## Pelajaran 13

Tantangan di pelajaran ini tidak punya jawaban tunggal. Contoh untuk tantangan 3 (menolak nilai di luar 0 sampai 100), yang bisa kamu taruh sebagai fungsi di modul:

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
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
