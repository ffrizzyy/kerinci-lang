# Pelajaran 9: Peta dan pilih

## Peta: pasangan kunci dan nilai

**Peta** menyimpan pasangan: tiap nilai punya **kunci** (nama) untuk mencarinya. Kalau daftar dicari dengan nomor, peta dicari dengan nama.

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80, "Sari": 92}
citak siswa
citak siswa["Sari"]
```

```hasil
{"Budi": 80, "Sari": 92}
92
```

## Mengubah dan menambah

Menulis ke kunci yang sudah ada mengganti nilainya; kunci baru ditambahkan.

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80}
siswa["Budi"] = 85
siswa["Dewi"] = 65
citak siswa
citak panjang(siswa)
```

```hasil
{"Budi": 85, "Dewi": 65}
2
```

Kunci boleh berupa teks atau bilangan bulat. Nilainya boleh apa saja, bahkan daftar atau peta lain.

## Memeriksa kunci

Mengambil kunci yang tidak ada adalah kesalahan, jadi periksa dulu dengan `merikso`.

```krc-error
# dialek: semurup
netapka_variabel siswa = {"Budi": 80}
citak siswa["Andi"]
```

```hasil
Kesalahan: Kunci nyado besubok: "Andi"
```

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80}
kalu merikso(siswa, "Andi") {
    citak siswa["Andi"]
} nge_lain {
    citak "Andi tidak ada"
}
```

```hasil
Andi tidak ada
```

## Melihat semua isi

`ntuk` pada peta memberikan **kunci**, berurutan sesuai penulisan.

```krc
# dialek: semurup
netapka_variabel siswa = {"Budi": 80, "Sari": 92, "Dewi": 65}
ntuk nama dalom siswa {
    citak nama + ": " + siswa[nama]
}
```

```hasil
Budi: 80
Sari: 92
Dewi: 65
```

## Contoh: menghitung kata

```krc
# dialek: semurup
netapka_variabel kalimat = "kalu kalu lain kalu lain"
netapka_variabel jumlah = {}
ntuk kata dalom pecah(kalimat) {
    kalu merikso(jumlah, kata) {
        jumlah[kata] = jumlah[kata] + 1
    } nge_lain {
        jumlah[kata] = 1
    }
}
citak jumlah
```

```hasil
{"kalu": 3, "lain": 2}
```

## Peta di dalam peta

```krc
# dialek: semurup
netapka_variabel murid = {
    "nama": "Budi",
    "nilai": [80, 90],
    "alamat": {"kota": "Sungai Penuh"}
}
tambahka(murid["nilai"], 100)
citak murid
citak murid["alamat"]["kota"]
```

```hasil
{"nama": "Budi", "nilai": [80, 90, 100], "alamat": {"kota": "Sungai Penuh"}}
Sungai Penuh
```

## `cucokka`: memilih satu dari banyak

Bila satu nilai dibandingkan dengan banyak kemungkinan, `cucokka` lebih rapi daripada `nge_lain kalu` berderet.

```krc
# dialek: semurup
netapka_variabel hari = 3
cucokka hari {
    kalu 1 { citak "Senin" }
    kalu 2 { citak "Selasa" }
    kalu 3 { citak "Rabu" }
    nge_lain { citak "Hari lain" }
}
```

```hasil
Rabu
```

Satu `kalu` boleh memuat beberapa nilai, dipisahkan koma:

```krc
# dialek: semurup
netapka_variabel hari = "minggu"
cucokka hari {
    kalu "sabtu", "minggu" { citak "libur" }
    nge_lain { citak "kerja" }
}
```

```hasil
libur
```

`cucokka` menjalankan **hanya satu** cabang yang cocok (cabang pertama), lalu selesai. `nge_lain` untuk keadaan kalau tidak ada yang cocok, dan boleh dihilangkan.

## Ringkasan

- `{"kunci": nilai}` membuat peta; `p["kunci"]` mengambil; `p["kunci"] = x` mengubah atau menambah.
- `merikso(p, kunci)` memeriksa kunci; `ntuk k dalom p` melintasi kunci.
- `cucokka x { kalu a { } kalu b, c { } nge_lain { } }` memilih satu cabang.

## Latihan

1. Buat peta `harga` untuk tiga barang dan cetak total harganya.
2. Buat fungsi `nama_bulan(n)` dengan `cucokka` untuk bulan 1 sampai 3 (dan "tidak dikenal" untuk lainnya).
3. Hitung berapa kali tiap huruf muncul di kata "kerinci".

Jawaban: [jawaban.md](jawaban.md#pelajaran-9). Lanjut ke [Pelajaran 10](10-teks.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
