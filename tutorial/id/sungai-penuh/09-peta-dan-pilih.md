# Pelajaran 9: Peta dan pilih

## Peta: pasangan kunci dan nilai

**Peta** menyimpan pasangan: tiap nilai punya **kunci** (nama) untuk mencarinya. Kalau daftar dicari dengan nomor, peta dicari dengan nama.

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80, "Sari": 92}
bniakan siswa
bniakan siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Mengubah dan menambah

Menulis ke kunci yang sudah ada mengganti nilainya; kunci baru ditambahkan.

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
bniakan siswa
bniakan panjan(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Kunci boleh berupa teks atau bilangan bulat. Nilainya boleh apa saja, bahkan daftar atau peta lain.

## Memeriksa kunci

Mengambil kunci yang tidak ada adalah kesalahan, jadi periksa dulu dengan `adea_dalon`.

```krc-error
# dialek: sungai-penuh
adot siswa = {"Budi": 80}
bniakan siswa["Andi"]
```

```hasil
Kesalahan: Kuncoi nio subeak: "Andi"
```

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80}
kalo adea_dalon(siswa, "Andi") {
    bniakan siswa["Andi"]
} laingnyo {
    bniakan "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Melihat semua isi

`ndok` pada peta memberikan **kunci**, berurutan sesuai penulisan.

```krc
# dialek: sungai-penuh
adot siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
ndok nama dalon siswa {
    bniakan nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Contoh: menghitung kata

```krc
# dialek: sungai-penuh
adot kalimat = "kalu kalu lain kalu lain"
adot jumlah = {}
ndok kata dalon pcah(kalimat) {
    kalo adea_dalon(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } laingnyo {
        jumlah[kata] = 1
    }
}
bniakan jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Peta di dalam peta

```krc
# dialek: sungai-penuh
adot murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambohkan(murid["nilai"], 100)
bniakan murid
bniakan murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `kirokan`: memilih satu dari banyak

Bila satu nilai dibandingkan dengan banyak kemungkinan, `kirokan` lebih rapi daripada `laingnyo kalo` berderet.

```krc
# dialek: sungai-penuh
adot hari = 3
kirokan hari {
    kalo 1 { bniakan "Senin" }
    kalo 2 { bniakan "Selasa" }
    kalo 3 { bniakan "Rabu" }
    laingnyo { bniakan "Hari lain" }
}
```

```hasil
Rabu
```

Satu `kalo` boleh memuat beberapa nilai, dipisahkan koma:

```krc
# dialek: sungai-penuh
adot hari = "minggu"
kirokan hari {
    kalo "sabtu", "minggu" { bniakan "libur" }
    laingnyo { bniakan "kerja" }
}
```

```hasil
libur
```

`kirokan` menjalankan **hanya satu** cabang yang cocok (cabang pertama), lalu selesai. `laingnyo` untuk keadaan kalau tidak ada yang cocok, dan boleh dihilangkan.

## Ringkasan

- `{"kunci": nilai}` membuat peta; `p["kunci"]` mengambil; `p["kunci"] = x` mengubah atau menambah.
- `adea_dalon(p, kunci)` memeriksa kunci; `ndok k dalon p` melintasi kunci.
- `kirokan x { kalo a { } kalo b, c { } laingnyo { } }` memilih satu cabang.

## Latihan

1. Buat peta `harga` untuk tiga barang dan cetak total harganya.
2. Buat fungsi `nama_bulan(n)` dengan `kirokan` untuk bulan 1 sampai 3 (dan "tidak dikenal" untuk lainnya).
3. Hitung berapa kali tiap huruf muncul di kata "kerinci".

Jawaban: [jawaban.md](jawaban.md#pelajaran-9). Lanjut ke [Pelajaran 10](10-teks.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
