# Pelajaran 9: Peta dan pilih

## Peta: pasangan kunci dan nilai

**Peta** menyimpan pasangan: tiap nilai punya **kunci** (nama) untuk mencarinya. Kalau daftar dicari dengan nomor, peta dicari dengan nama.

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80, "Sari": 92}
nyitek siswa
nyitek siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Mengubah dan menambah

Menulis ke kunci yang sudah ada mengganti nilainya; kunci baru ditambahkan.

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
nyitek siswa
nyitek panjau(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Kunci boleh berupa teks atau bilangan bulat. Nilainya boleh apa saja, bahkan daftar atau peta lain.

## Memeriksa kunci

Mengambil kunci yang tidak ada adalah kesalahan, jadi periksa dulu dengan `meriseuh`.

```krc-error
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80}
nyitek siswa["Andi"]
```

```hasil
Kesalahan: Kuncui sduik besubeuk: "Andi"
```

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80}
kalew meriseuh(siswa, "Andi") {
    nyitek siswa["Andi"]
} anu_laing {
    nyitek "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Melihat semua isi

`ndek` pada peta memberikan **kunci**, berurutan sesuai penulisan.

```krc
# dialek: rawang
mendeklerasikan_ubeh siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
ndek nama dali siswa {
    nyitek nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Contoh: menghitung kata

```krc
# dialek: rawang
mendeklerasikan_ubeh kalimat = "kalu kalu lain kalu lain"
mendeklerasikan_ubeh jumlah = {}
ndek kata dali pecauh(kalimat) {
    kalew meriseuh(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } anu_laing {
        jumlah[kata] = 1
    }
}
nyitek jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Peta di dalam peta

```krc
# dialek: rawang
mendeklerasikan_ubeh murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambeh_baluik(murid["nilai"], 100)
nyitek murid
nyitek murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `cuceukkan`: memilih satu dari banyak

Bila satu nilai dibandingkan dengan banyak kemungkinan, `cuceukkan` lebih rapi daripada `anu_laing kalew` berderet.

```krc
# dialek: rawang
mendeklerasikan_ubeh hari = 3
cuceukkan hari {
    kalew 1 { nyitek "Senin" }
    kalew 2 { nyitek "Selasa" }
    kalew 3 { nyitek "Rabu" }
    anu_laing { nyitek "Hari lain" }
}
```

```hasil
Rabu
```

Satu `kalew` boleh memuat beberapa nilai, dipisahkan koma:

```krc
# dialek: rawang
mendeklerasikan_ubeh hari = "minggu"
cuceukkan hari {
    kalew "sabtu", "minggu" { nyitek "libur" }
    anu_laing { nyitek "kerja" }
}
```

```hasil
libur
```

`cuceukkan` menjalankan **hanya satu** cabang yang cocok (cabang pertama), lalu selesai. `anu_laing` untuk keadaan kalau tidak ada yang cocok, dan boleh dihilangkan.

## Ringkasan

- `{"kunci": nilai}` membuat peta; `p["kunci"]` mengambil; `p["kunci"] = x` mengubah atau menambah.
- `meriseuh(p, kunci)` memeriksa kunci; `ndek k dali p` melintasi kunci.
- `cuceukkan x { kalew a { } kalew b, c { } anu_laing { } }` memilih satu cabang.

## Latihan

1. Buat peta `harga` untuk tiga barang dan cetak total harganya.
2. Buat fungsi `nama_bulan(n)` dengan `cuceukkan` untuk bulan 1 sampai 3 (dan "tidak dikenal" untuk lainnya).
3. Hitung berapa kali tiap huruf muncul di kata "kerinci".

Jawaban: [jawaban.md](jawaban.md#pelajaran-9). Lanjut ke [Pelajaran 10](10-teks.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
