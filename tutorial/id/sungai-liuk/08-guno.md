# Pelajaran 8: Guno, membuat fungsi sendiri

Kalau satu potongan program dipakai berkali-kali, bungkus dalam sebuah **guno** (fungsi), beri nama, lalu panggil kapan pun.

```krc
# dialek: sungai-liuk
jeloeh sapa(nama) {
    cetak "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`jeloeh sapa(nama) { ... }` membuat fungsi bernama `sapa` yang menerima satu bahan (**parameter**) bernama `nama`. `sapa("Budi")` memanggilnya.

## `baloik`: mengembalikan hasil

`baloik` mengirim sebuah nilai kembali kepada pemanggil dan mengakhiri fungsi.

```krc
# dialek: sungai-liuk
jeloeh kuadrat(x) {
    baloik x * x
}

cetak kuadrat(5)
jeloehkan_variable hasil = kuadrat(3) + kuadrat(4)
cetak hasil
```

```hasil
25
25
```

Fungsi tanpa `baloik` menghasilkan `kusaw`.

```krc
# dialek: sungai-liuk
jeloeh diam() {
    jeloehkan_variable x = 1
}
cetak diam()
```

```hasil
kusaw
```

## Banyak parameter

```krc
# dialek: sungai-liuk
jeloeh luas_persegi_panjang(panjang_sisi, lebar) {
    baloik panjang_sisi * lebar
}
cetak luas_persegi_panjang(12, 5)
```

```hasil
60
```

Jumlah bahan yang diberikan harus sama dengan jumlah parameter:

```krc-error
# dialek: sungai-liuk
jeloeh tambah_dua(a, b) { baloik a + b }
cetak tambah_dua(1)
```

```hasil
Kesalahan: Fungsi butuh 2 argument, dibagoih 1
```

## Keputusan di dalam fungsi

```krc
# dialek: sungai-liuk
jeloeh huruf_nilai(nilai) {
    kalu nilai lebih_gedea_atau_samu_dengu 90 { baloik "A" }
    kalu nilai lebih_gedea_atau_samu_dengu 80 { baloik "B" }
    kalu nilai lebih_gedea_atau_samu_dengu 70 { baloik "C" }
    baloik "D"
}

cetak huruf_nilai(95)
cetak huruf_nilai(72)
cetak huruf_nilai(40)
```

```hasil
A
C
D
```

## Fungsi dan daftar

```krc
# dialek: sungai-liuk
jeloeh rata_rata(daftar_nilai) {
    kalu panjong(daftar_nilai) samu_dengu 0 { baloik 0 }
    jeloehkan_variable total = 0
    untuk n dalong daftar_nilai { total = total + n }
    baloik bagi(total, panjong(daftar_nilai))
}

cetak rata_rata([80, 70, 90])
cetak rata_rata([])
```

```hasil
80
0
```

## Ruang lingkup

Barang yang dibuat **di dalam** fungsi hanya hidup di dalam fungsi itu. Fungsi bisa membaca dan mengubah barang dari luar yang sudah dibuat sebelumnya.

```krc
# dialek: sungai-liuk
jeloehkan_variable hitungan = 0

jeloeh tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
cetak hitungan
```

```hasil
2
```

```krc-error
# dialek: sungai-liuk
jeloeh buat() {
    jeloehkan_variable rahasia = 42
}
buat()
cetak rahasia
```

```hasil
Kesalahan: Namu lau dijeloahkan: rahasia
```

## Fungsi memanggil dirinya (rekursi)

Fungsi boleh memanggil dirinya sendiri, asal ada titik berhenti.

```krc
# dialek: sungai-liuk
jeloeh faktorial(n) {
    kalu n lebih_nik_atau_samu_dengu 1 { baloik 1 }
    baloik n * faktorial(n - 1)
}

cetak faktorial(5)
cetak faktorial(10)
```

```hasil
120
3628800
```

Tanpa titik berhenti, fungsi memanggil dirinya tanpa henti, dan KerinciLang menghentikannya dengan pesan kesalahan.

```krc-error
# dialek: sungai-liuk
jeloeh tak_berhenti() {
    baloik tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Panggilan fungsi terlalu dalong (leboih dari 400)
```

## Ringkasan

- `jeloeh nama(bahan) { ... }` membuat fungsi; `nama(nilai)` memanggilnya.
- `baloik nilai` mengembalikan hasil.
- Barang di dalam fungsi hanya hidup di dalamnya.
- Fungsi boleh memanggil dirinya (rekursi) dengan titik berhenti.

## Latihan

1. Buat fungsi `genap(n)` yang mengembalikan `betew` kalau `n` genap.
2. Buat fungsi `terbesar(daftar)` yang mengembalikan anggota terbesar.
3. Buat fungsi `balik_kata(nilai_teks)` yang mengembalikan teks terbalik tanpa memakai `tebaloik` (petunjuk: perulangan).

Jawaban: [jawaban.md](jawaban.md#pelajaran-8). Lanjut ke [Pelajaran 9](09-peta-dan-pilih.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
