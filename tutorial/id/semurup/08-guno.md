# Pelajaran 8: Guno, membuat fungsi sendiri

Kalau satu potongan program dipakai berkali-kali, bungkus dalam sebuah **guno** (fungsi), beri nama, lalu panggil kapan pun.

```krc
# dialek: semurup
jlehka sapa(nama) {
    citak "Halo, " + nama
}

sapa("Budi")
sapa("Sari")
```

```hasil
Halo, Budi
Halo, Sari
```

`jlehka sapa(nama) { ... }` membuat fungsi bernama `sapa` yang menerima satu bahan (**parameter**) bernama `nama`. `sapa("Budi")` memanggilnya.

## `balikka`: mengembalikan hasil

`balikka` mengirim sebuah nilai kembali kepada pemanggil dan mengakhiri fungsi.

```krc
# dialek: semurup
jlehka kuadrat(x) {
    balikka x * x
}

citak kuadrat(5)
netapka_variabel hasil = kuadrat(3) + kuadrat(4)
citak hasil
```

```hasil
25
25
```

Fungsi tanpa `balikka` menghasilkan `kosong`.

```krc
# dialek: semurup
jlehka diam() {
    netapka_variabel x = 1
}
citak diam()
```

```hasil
kosong
```

## Banyak parameter

```krc
# dialek: semurup
jlehka luas_persegi_panjang(panjang_sisi, lebar) {
    balikka panjang_sisi * lebar
}
citak luas_persegi_panjang(12, 5)
```

```hasil
60
```

Jumlah bahan yang diberikan harus sama dengan jumlah parameter:

```krc-error
# dialek: semurup
jlehka tambah_dua(a, b) { balikka a + b }
citak tambah_dua(1)
```

```hasil
Kesalahan: Pungsi butuh 2 pendapat. Dibagik 1
```

## Keputusan di dalam fungsi

```krc
# dialek: semurup
jlehka huruf_nilai(nilai) {
    kalu nilai lebih_gedang_atau_samu_nge 90 { balikka "A" }
    kalu nilai lebih_gedang_atau_samu_nge 80 { balikka "B" }
    kalu nilai lebih_gedang_atau_samu_nge 70 { balikka "C" }
    balikka "D"
}

citak huruf_nilai(95)
citak huruf_nilai(72)
citak huruf_nilai(40)
```

```hasil
A
C
D
```

## Fungsi dan daftar

```krc
# dialek: semurup
jlehka rata_rata(daftar_nilai) {
    kalu panjang(daftar_nilai) samu_nge 0 { balikka 0 }
    netapka_variabel total = 0
    ntuk n dalom daftar_nilai { total = total + n }
    balikka bagi(total, panjang(daftar_nilai))
}

citak rata_rata([80, 70, 90])
citak rata_rata([])
```

```hasil
80
0
```

## Ruang lingkup

Barang yang dibuat **di dalam** fungsi hanya hidup di dalam fungsi itu. Fungsi bisa membaca dan mengubah barang dari luar yang sudah dibuat sebelumnya.

```krc
# dialek: semurup
netapka_variabel hitungan = 0

jlehka tambah_hitungan() {
    hitungan = hitungan + 1
}

tambah_hitungan()
tambah_hitungan()
citak hitungan
```

```hasil
2
```

```krc-error
# dialek: semurup
jlehka buat() {
    netapka_variabel rahasia = 42
}
buat()
citak rahasia
```

```hasil
Kesalahan: Gela lun didefinisi: rahasia
```

## Fungsi memanggil dirinya (rekursi)

Fungsi boleh memanggil dirinya sendiri, asal ada titik berhenti.

```krc
# dialek: semurup
jlehka faktorial(n) {
    kalu n lebih_kecik_atau_samu_nge 1 { balikka 1 }
    balikka n * faktorial(n - 1)
}

citak faktorial(5)
citak faktorial(10)
```

```hasil
120
3628800
```

Tanpa titik berhenti, fungsi memanggil dirinya tanpa henti, dan KerinciLang menghentikannya dengan pesan kesalahan.

```krc-error
# dialek: semurup
jlehka tak_berhenti() {
    balikka tak_berhenti()
}
tak_berhenti()
```

```hasil
Kesalahan: Panggilan pungsi tlalu dalam (lebih jak 400)
```

## Ringkasan

- `jlehka nama(bahan) { ... }` membuat fungsi; `nama(nilai)` memanggilnya.
- `balikka nilai` mengembalikan hasil.
- Barang di dalam fungsi hanya hidup di dalamnya.
- Fungsi boleh memanggil dirinya (rekursi) dengan titik berhenti.

## Latihan

1. Buat fungsi `genap(n)` yang mengembalikan `betul` kalau `n` genap.
2. Buat fungsi `terbesar(daftar)` yang mengembalikan anggota terbesar.
3. Buat fungsi `balik_kata(nilai_teks)` yang mengembalikan teks terbalik tanpa memakai `tebalik` (petunjuk: perulangan).

Jawaban: [jawaban.md](jawaban.md#pelajaran-8). Lanjut ke [Pelajaran 9](09-peta-dan-pilih.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
