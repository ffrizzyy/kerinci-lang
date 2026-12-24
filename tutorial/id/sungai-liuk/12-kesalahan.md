# Pelajaran 12: Menangani kesalahan

Program bisa mengalami kesalahan di luar kendali kita: pengguna mengetik "abc" padahal diminta bilangan, berkas hilang, pembagi nol. Tanpa penanganan, program langsung berhenti. Dengan `cubeo` dan `kecuali`, kamu bisa menyiapkan rencana cadangan.

## `cubeo` dan `kecuali`

`cubeo` berarti "coba", dan `kecuali` berarti "tangkap". Isi `cubeo { }` dicoba. Kalau ada kesalahan, sisa isinya dilewati dan `kecuali { }` dijalankan. Pesan kesalahan tersimpan dalam barang yang kamu namai.

```krc
# dialek: sungai-liuk
cubeo {
    cetak 10 / 0
    cetak "tidak sampai sini"
} kecuali pesan {
    cetak "Terjadi kesalahan: " + pesan
}
cetak "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Pembagian dengu nol
Program tetap lanjut
```

Kalau tidak ada kesalahan, `kecuali` dilewati:

```krc
# dialek: sungai-liuk
cubeo {
    cetak "semuanya baik"
} kecuali pesan {
    cetak "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

Nama pesan boleh dihilangkan kalau tidak diperlukan: `kecuali { ... }`. Tetapi `kecuali` wajib ada setelah `cubeo`:

```krc-error
# dialek: sungai-liuk
cubeo {
    cetak 1
}
```

```hasil
Kesalahan: Baris 2: Blok 'cubeo' harus ngikum 'kecuali' dengu blok penanganan
```

## Meminta ulang masukan yang salah

```krc masukan=abc|dua|25
# dialek: sungai-liuk
jeloehkan_variable umur = kusaw
selamu umur samu_dengu kusaw {
    cetak "Berapa umurmu?"
    cubeo {
        umur = bilangan_buloik(masukan())
    } kecuali {
        cetak "Itu bukan bilangan, coba lagi."
    }
}
cetak "Umurmu " + umur
```

```hasil
Berapa umurmu?
Itu bukan bilangan, coba lagi.
Berapa umurmu?
Itu bukan bilangan, coba lagi.
Berapa umurmu?
Umurmu 25
```

## Memberi nilai cadangan

```krc
# dialek: sungai-liuk
jeloeh ke_bilangan(nilai_teks) {
    cubeo {
        baloik bilangan_buloik(nilai_teks)
    } kecuali {
        baloik kusaw
    }
}

cetak ke_bilangan("42")
cetak ke_bilangan("abc")
```

```hasil
42
kusaw
```

`baloik`, `sudeah`, dan `lanjut` bekerja normal di dalam `cubeo`.

## Berkas yang mungkin tidak ada

```krc
# dialek: sungai-liuk
jeloehkan_variable isi_berkas = ""
cubeo {
    isi_berkas = bacew("tidak-ada.txt")
} kecuali {
    isi_berkas = "(berkas belum ada)"
}
cetak isi_berkas
```

```hasil
(berkas belum ada)
```

## `muncul`: membuat kesalahan sendiri

`muncul` berarti "angkat" atau memunculkan kesalahan dengan pesan buatanmu. Ini berguna di dalam fungsi untuk menolak nilai yang tidak masuk akal.

```krc
# dialek: sungai-liuk
jeloeh bagi_aman(a, b) {
    kalu b samu_dengu 0 { muncul "pembagi tidak boleh nol" }
    baloik a / b
}

cubeo {
    cetak bagi_aman(10, 2)
    cetak bagi_aman(1, 0)
    cetak "tidak sampai sini"
} kecuali pesan {
    cetak "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

Kalau tidak ada `kecuali` yang menangkapnya, kesalahan itu menghentikan program, dengan pesanmu sebagai penjelasan:

```krc-error
# dialek: sungai-liuk
cetak "Mulai"
muncul "Aduh, ada yang salah"
cetak "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Menangkap lalu mengirim ulang

Di dalam `kecuali`, kamu boleh `muncul` lagi untuk meneruskan kesalahan ke penangkap yang lebih luar.

```krc
# dialek: sungai-liuk
cubeo {
    cubeo {
        muncul "kesalahan dalam"
    } kecuali pesan {
        cetak "Ditangkap di dalam: " + pesan
        muncul "dikirim ulang: " + pesan
    }
} kecuali pesan {
    cetak "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## Yang bisa dan tidak bisa ditangkap

- Bisa ditangkap: semua kesalahan saat program berjalan (pembagian nol, berkas tidak ada, kunci peta tidak ada, ubah jenis gagal, `muncul`, rekursi terlalu dalam).
- Tidak bisa: kesalahan penulisan (misalnya kurung yang tidak ditutup), karena program tidak pernah mulai berjalan.

## Ringkasan

- `cubeo { ... } kecuali pesan { ... }` mencoba lalu menangkap.
- `muncul "pesan"` memunculkan kesalahan.
- Isi `kecuali` boleh `muncul` lagi.

## Latihan

1. Bagi dua bilangan dan cetak "tidak bisa dibagi nol" bila pembaginya 0.
2. Buat fungsi `periksa_umur(umur)` yang mengangkat kesalahan bila umur negatif.
3. Baca berkas yang mungkin tidak ada dan cetak "kosong" bila tidak ada.

Jawaban: [jawaban.md](jawaban.md#pelajaran-12). Lanjut ke [Pelajaran 13](13-proyek.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
