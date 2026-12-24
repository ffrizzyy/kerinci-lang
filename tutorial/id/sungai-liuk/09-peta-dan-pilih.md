# Pelajaran 9: Peta dan pilih

## Peta: pasangan kunci dan nilai

**Peta** menyimpan pasangan: tiap nilai punya **kunci** (nama) untuk mencarinya. Kalau daftar dicari dengan nomor, peta dicari dengan nama.

```krc
# dialek: sungai-liuk
jeloehkan_variable siswa = {"Budi": 80, "Sari": 92}
cetak siswa
cetak siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Mengubah dan menambah

Menulis ke kunci yang sudah ada mengganti nilainya; kunci baru ditambahkan.

```krc
# dialek: sungai-liuk
jeloehkan_variable siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
cetak siswa
cetak panjong(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Kunci boleh berupa teks atau bilangan bulat. Nilainya boleh apa saja, bahkan daftar atau peta lain.

## Memeriksa kunci

Mengambil kunci yang tidak ada adalah kesalahan, jadi periksa dulu dengan `isi`.

```krc-error
# dialek: sungai-liuk
jeloehkan_variable siswa = {"Budi": 80}
cetak siswa["Andi"]
```

```hasil
Kesalahan: Sidik basuaw kuncai: "Andi"
```

```krc
# dialek: sungai-liuk
jeloehkan_variable siswa = {"Budi": 80}
kalu isi(siswa, "Andi") {
    cetak siswa["Andi"]
} laing {
    cetak "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Melihat semua isi

`untuk` pada peta memberikan **kunci**, berurutan sesuai penulisan.

```krc
# dialek: sungai-liuk
jeloehkan_variable siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
untuk nama dalong siswa {
    cetak nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Contoh: menghitung kata

```krc
# dialek: sungai-liuk
jeloehkan_variable kalimat = "kalu kalu lain kalu lain"
jeloehkan_variable jumlah = {}
untuk kata dalong pisah(kalimat) {
    kalu isi(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } laing {
        jumlah[kata] = 1
    }
}
cetak jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Peta di dalam peta

```krc
# dialek: sungai-liuk
jeloehkan_variable murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambuh(murid["nilai"], 100)
cetak murid
cetak murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `pilih`: memilih satu dari banyak

Bila satu nilai dibandingkan dengan banyak kemungkinan, `pilih` lebih rapi daripada `laing kalu` berderet.

```krc
# dialek: sungai-liuk
jeloehkan_variable hari = 3
pilih hari {
    kalu 1 { cetak "Senin" }
    kalu 2 { cetak "Selasa" }
    kalu 3 { cetak "Rabu" }
    laing { cetak "Hari lain" }
}
```

```hasil
Rabu
```

Satu `kalu` boleh memuat beberapa nilai, dipisahkan koma:

```krc
# dialek: sungai-liuk
jeloehkan_variable hari = "minggu"
pilih hari {
    kalu "sabtu", "minggu" { cetak "libur" }
    laing { cetak "kerja" }
}
```

```hasil
libur
```

`pilih` menjalankan **hanya satu** cabang yang cocok (cabang pertama), lalu selesai. `laing` untuk keadaan kalau tidak ada yang cocok, dan boleh dihilangkan.

## Ringkasan

- `{"kunci": nilai}` membuat peta; `p["kunci"]` mengambil; `p["kunci"] = x` mengubah atau menambah.
- `isi(p, kunci)` memeriksa kunci; `untuk k dalong p` melintasi kunci.
- `pilih x { kalu a { } kalu b, c { } laing { } }` memilih satu cabang.

## Latihan

1. Buat peta `harga` untuk tiga barang dan cetak total harganya.
2. Buat fungsi `nama_bulan(n)` dengan `pilih` untuk bulan 1 sampai 3 (dan "tidak dikenal" untuk lainnya).
3. Hitung berapa kali tiap huruf muncul di kata "kerinci".

Jawaban: [jawaban.md](jawaban.md#pelajaran-9). Lanjut ke [Pelajaran 10](10-teks.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
