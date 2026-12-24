# Pelajaran 8: Guno, membuat fungsi sendiri

Kalau satu potongan program dipakai berkali-kali, bungkus dalam sebuah **guno** (fungsi), beri nama, lalu panggil kapan pun.

```krc
# dialek: sungai-penuh
arti sapa(nama) {
    bniakan "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`arti sapa(nama) { ... }` membuat fungsi bernama `sapa` yang menerima satu bahan (**parameter**) bernama `nama`. `sapa("Budi")` memanggilnya.

## `balikkan`: mengembalikan hasil

`balikkan` mengirim sebuah nilai kembali kepada pemanggil dan mengakhiri fungsi.

```krc
# dialek: sungai-penuh
arti kuadrat(x) {
    balikkan x * x
}

bniakan kuadrat(5)
adot hasil = kuadrat(3) + kuadrat(4)
bniakan hasil
```

```hasil
25
25
```

Fungsi tanpa `balikkan` menghasilkan `kuso`.

```krc
# dialek: sungai-penuh
arti diam() {
    adot x = 1
}
bniakan diam()
```

```hasil
kuso
```

## Banyak parameter

```krc
# dialek: sungai-penuh
arti luas_persegi_panjang(panjang_sisi, lebar) {
    balikkan panjang_sisi * lebar
}
bniakan luas_persegi_panjang(12, 5)
```

```hasil
60
```

Jumlah bahan yang diberikan harus sama dengan jumlah parameter:

```krc-error
# dialek: sungai-penuh
arti tambah_dua(a, b) { balikkan a + b }
bniakan tambah_dua(1)
```

```hasil
Kesalahan: Fugsi butuh 2 argumen, di bagih 1
```

## Keputusan di dalam fungsi

```krc
# dialek: sungai-penuh
arti huruf_nilai(nilai) {
    kalo nilai lbih_gdiang_atau_suman_ntuk 90 { balikkan "A" }
    kalo nilai lbih_gdiang_atau_suman_ntuk 80 { balikkan "B" }
    kalo nilai lbih_gdiang_atau_suman_ntuk 70 { balikkan "C" }
    balikkan "D"
}

bniakan huruf_nilai(95)
bniakan huruf_nilai(72)
bniakan huruf_nilai(40)
```

```hasil
A
C
D
```

## Fungsi dan daftar

```krc
# dialek: sungai-penuh
arti rata_rata(daftar_nilai) {
    kalo panjan(daftar_nilai) samang_ntuk 0 { balikkan 0 }
    adot total = 0
    ndok n dalon daftar_nilai { total = total + n }
    balikkan bagi(total, panjan(daftar_nilai))
}

bniakan rata_rata([80, 70, 90])
bniakan rata_rata([])
```

```hasil
80
0
```

## Ruang lingkup

Barang yang dibuat **di dalam** fungsi hanya hidup di dalam fungsi itu. Fungsi bisa membaca dan mengubah barang dari luar yang sudah dibuat sebelumnya.

```krc
# dialek: sungai-penuh
adot hitungan = 0

arti tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
bniakan hitungan
```

```hasil
2
```

```krc-error
# dialek: sungai-penuh
arti buat() {
    adot rahasia = 42
}
buat()
bniakan rahasia
```

```hasil
Kesalahan: Namo long didefinisikan: rahasia
```

## Fungsi memanggil dirinya (rekursi)

Fungsi boleh memanggil dirinya sendiri, asal ada titik berhenti.

```krc
# dialek: sungai-penuh
arti faktorial(n) {
    kalo n lbih_nek_atau_sumang_ntuk 1 { balikkan 1 }
    balikkan n * faktorial(n - 1)
}

bniakan faktorial(5)
bniakan faktorial(10)
```

```hasil
120
3628800
```

Tanpa titik berhenti, fungsi memanggil dirinya tanpa henti, dan KerinciLang menghentikannya dengan pesan kesalahan.

```krc-error
# dialek: sungai-penuh
arti tak_berhenti() {
    balikkan tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Di panggon fungsi teralu Daliang (lebih dari 400)
```

## Ringkasan

- `arti nama(bahan) { ... }` membuat fungsi; `nama(nilai)` memanggilnya.
- `balikkan nilai` mengembalikan hasil.
- Barang di dalam fungsi hanya hidup di dalamnya.
- Fungsi boleh memanggil dirinya (rekursi) dengan titik berhenti.

## Latihan

1. Buat fungsi `genap(n)` yang mengembalikan `bnia` kalau `n` genap.
2. Buat fungsi `terbesar(daftar)` yang mengembalikan anggota terbesar.
3. Buat fungsi `balik_kata(nilai_teks)` yang mengembalikan teks terbalik tanpa memakai `tabalik` (petunjuk: perulangan).

Jawaban: [jawaban.md](jawaban.md#pelajaran-8). Lanjut ke [Pelajaran 9](09-peta-dan-pilih.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
