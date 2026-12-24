# Pelajaran 12: Menangani kesalahan

Program bisa mengalami kesalahan di luar kendali kita: pengguna mengetik "abc" padahal diminta bilangan, berkas hilang, pembagi nol. Tanpa penanganan, program langsung berhenti. Dengan `cubo` dan `kecuali`, kamu bisa menyiapkan rencana cadangan.

## `cubo` dan `kecuali`

`cubo` berarti "coba", dan `kecuali` berarti "tangkap". Isi `cubo { }` dicoba. Kalau ada kesalahan, sisa isinya dilewati dan `kecuali { }` dijalankan. Pesan kesalahan tersimpan dalam barang yang kamu namai.

```krc
# dialek: semurup
cubo {
    citak 10 / 0
    citak "tidak sampai sini"
} kecuali pesan {
    citak "Terjadi kesalahan: " + pesan
}
citak "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Pembagian nge nol
Program tetap lanjut
```

Kalau tidak ada kesalahan, `kecuali` dilewati:

```krc
# dialek: semurup
cubo {
    citak "semuanya baik"
} kecuali pesan {
    citak "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

Nama pesan boleh dihilangkan kalau tidak diperlukan: `kecuali { ... }`. Tetapi `kecuali` wajib ada setelah `cubo`:

```krc-error
# dialek: semurup
cubo {
    citak 1
}
```

```hasil
Kesalahan: Barih 2: Blok 'cubo' harus dituhut 'kecuali' dan blok penanganan
```

## Meminta ulang masukan yang salah

```krc masukan=abc|dua|25
# dialek: semurup
netapka_variabel umur = kosong
selamu umur samu_nge kosong {
    citak "Berapa umurmu?"
    cubo {
        umur = bilangan_bulat(masukka())
    } kecuali {
        citak "Itu bukan bilangan, coba lagi."
    }
}
citak "Umurmu " + umur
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
# dialek: semurup
jlehka ke_bilangan(nilai_teks) {
    cubo {
        balikka bilangan_bulat(nilai_teks)
    } kecuali {
        balikka kosong
    }
}

citak ke_bilangan("42")
citak ke_bilangan("abc")
```

```hasil
42
kosong
```

`balikka`, `benti`, dan `lanjutka` bekerja normal di dalam `cubo`.

## Berkas yang mungkin tidak ada

```krc
# dialek: semurup
netapka_variabel isi_berkas = ""
cubo {
    isi_berkas = baco("tidak-ada.txt")
} kecuali {
    isi_berkas = "(berkas belum ada)"
}
citak isi_berkas
```

```hasil
(berkas belum ada)
```

## `angkatka`: membuat kesalahan sendiri

`angkatka` berarti "angkat" atau memunculkan kesalahan dengan pesan buatanmu. Ini berguna di dalam fungsi untuk menolak nilai yang tidak masuk akal.

```krc
# dialek: semurup
jlehka bagi_aman(a, b) {
    kalu b samu_nge 0 { angkatka "pembagi tidak boleh nol" }
    balikka a / b
}

cubo {
    citak bagi_aman(10, 2)
    citak bagi_aman(1, 0)
    citak "tidak sampai sini"
} kecuali pesan {
    citak "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

Kalau tidak ada `kecuali` yang menangkapnya, kesalahan itu menghentikan program, dengan pesanmu sebagai penjelasan:

```krc-error
# dialek: semurup
citak "Mulai"
angkatka "Aduh, ada yang salah"
citak "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Menangkap lalu mengirim ulang

Di dalam `kecuali`, kamu boleh `angkatka` lagi untuk meneruskan kesalahan ke penangkap yang lebih luar.

```krc
# dialek: semurup
cubo {
    cubo {
        angkatka "kesalahan dalam"
    } kecuali pesan {
        citak "Ditangkap di dalam: " + pesan
        angkatka "dikirim ulang: " + pesan
    }
} kecuali pesan {
    citak "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## Yang bisa dan tidak bisa ditangkap

- Bisa ditangkap: semua kesalahan saat program berjalan (pembagian nol, berkas tidak ada, kunci peta tidak ada, ubah jenis gagal, `angkatka`, rekursi terlalu dalam).
- Tidak bisa: kesalahan penulisan (misalnya kurung yang tidak ditutup), karena program tidak pernah mulai berjalan.

## Ringkasan

- `cubo { ... } kecuali pesan { ... }` mencoba lalu menangkap.
- `angkatka "pesan"` memunculkan kesalahan.
- Isi `kecuali` boleh `angkatka` lagi.

## Latihan

1. Bagi dua bilangan dan cetak "tidak bisa dibagi nol" bila pembaginya 0.
2. Buat fungsi `periksa_umur(umur)` yang mengangkat kesalahan bila umur negatif.
3. Baca berkas yang mungkin tidak ada dan cetak "kosong" bila tidak ada.

Jawaban: [jawaban.md](jawaban.md#pelajaran-12). Lanjut ke [Pelajaran 13](13-proyek.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
