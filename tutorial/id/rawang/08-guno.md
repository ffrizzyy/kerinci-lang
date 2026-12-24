# Pelajaran 8: Guno, membuat fungsi sendiri

Kalau satu potongan program dipakai berkali-kali, bungkus dalam sebuah **guno** (fungsi), beri nama, lalu panggil kapan pun.

```krc
# dialek: rawang
artui sapa(nama) {
    nyitek "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`artui sapa(nama) { ... }` membuat fungsi bernama `sapa` yang menerima satu bahan (**parameter**) bernama `nama`. `sapa("Budi")` memanggilnya.

## `bageuh_baluik`: mengembalikan hasil

`bageuh_baluik` mengirim sebuah nilai kembali kepada pemanggil dan mengakhiri fungsi.

```krc
# dialek: rawang
artui kuadrat(x) {
    bageuh_baluik x * x
}

nyitek kuadrat(5)
mendeklerasikan_ubeh hasil = kuadrat(3) + kuadrat(4)
nyitek hasil
```

```hasil
25
25
```

Fungsi tanpa `bageuh_baluik` menghasilkan `kusau`.

```krc
# dialek: rawang
artui diam() {
    mendeklerasikan_ubeh x = 1
}
nyitek diam()
```

```hasil
kusau
```

## Banyak parameter

```krc
# dialek: rawang
artui luas_persegi_panjang(panjang_sisi, lebar) {
    bageuh_baluik panjang_sisi * lebar
}
nyitek luas_persegi_panjang(12, 5)
```

```hasil
60
```

Jumlah bahan yang diberikan harus sama dengan jumlah parameter:

```krc-error
# dialek: rawang
artui tambah_dua(a, b) { bageuh_baluik a + b }
nyitek tambah_dua(1)
```

```hasil
Kesalahan: Fungsui butiuh 2 argument fungsui 1
```

## Keputusan di dalam fungsi

```krc
# dialek: rawang
artui huruf_nilai(nilai) {
    kalew nilai lebuih_gedo_atau_samiu_jangi 90 { bageuh_baluik "A" }
    kalew nilai lebuih_gedo_atau_samiu_jangi 80 { bageuh_baluik "B" }
    kalew nilai lebuih_gedo_atau_samiu_jangi 70 { bageuh_baluik "C" }
    bageuh_baluik "D"
}

nyitek huruf_nilai(95)
nyitek huruf_nilai(72)
nyitek huruf_nilai(40)
```

```hasil
A
C
D
```

## Fungsi dan daftar

```krc
# dialek: rawang
artui rata_rata(daftar_nilai) {
    kalew panjau(daftar_nilai) samiw_janggi 0 { bageuh_baluik 0 }
    mendeklerasikan_ubeh total = 0
    ndek n dali daftar_nilai { total = total + n }
    bageuh_baluik bagui(total, panjau(daftar_nilai))
}

nyitek rata_rata([80, 70, 90])
nyitek rata_rata([])
```

```hasil
80
0
```

## Ruang lingkup

Barang yang dibuat **di dalam** fungsi hanya hidup di dalam fungsi itu. Fungsi bisa membaca dan mengubah barang dari luar yang sudah dibuat sebelumnya.

```krc
# dialek: rawang
mendeklerasikan_ubeh hitungan = 0

artui tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
nyitek hitungan
```

```hasil
2
```

```krc-error
# dialek: rawang
artui buat() {
    mendeklerasikan_ubeh rahasia = 42
}
buat()
nyitek rahasia
```

```hasil
Kesalahan: Siduik ado namiu rahasia
```

## Fungsi memanggil dirinya (rekursi)

Fungsi boleh memanggil dirinya sendiri, asal ada titik berhenti.

```krc
# dialek: rawang
artui faktorial(n) {
    kalew n lebuih_nek_atau_samiu_jangi 1 { bageuh_baluik 1 }
    bageuh_baluik n * faktorial(n - 1)
}

nyitek faktorial(5)
nyitek faktorial(10)
```

```hasil
120
3628800
```

Tanpa titik berhenti, fungsi memanggil dirinya tanpa henti, dan KerinciLang menghentikannya dengan pesan kesalahan.

```krc-error
# dialek: rawang
artui tak_berhenti() {
    bageuh_baluik tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Panggile fungsui dalo niau (lebeuh darui 400)
```

## Ringkasan

- `artui nama(bahan) { ... }` membuat fungsi; `nama(nilai)` memanggilnya.
- `bageuh_baluik nilai` mengembalikan hasil.
- Barang di dalam fungsi hanya hidup di dalamnya.
- Fungsi boleh memanggil dirinya (rekursi) dengan titik berhenti.

## Latihan

1. Buat fungsi `genap(n)` yang mengembalikan `betoi` kalau `n` genap.
2. Buat fungsi `terbesar(daftar)` yang mengembalikan anggota terbesar.
3. Buat fungsi `balik_kata(nilai_teks)` yang mengembalikan teks terbalik tanpa memakai `tebaleuk` (petunjuk: perulangan).

Jawaban: [jawaban.md](jawaban.md#pelajaran-8). Lanjut ke [Pelajaran 9](09-peta-dan-pilih.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
