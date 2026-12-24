# Pelajaran 12: Menangani kesalahan

Program bisa mengalami kesalahan di luar kendali kita: pengguna mengetik "abc" padahal diminta bilangan, berkas hilang, pembagi nol. Tanpa penanganan, program langsung berhenti. Dengan `cube` dan `selaing`, kamu bisa menyiapkan rencana cadangan.

## `cube` dan `selaing`

`cube` berarti "coba", dan `selaing` berarti "tangkap". Isi `cube { }` dicoba. Kalau ada kesalahan, sisa isinya dilewati dan `selaing { }` dijalankan. Pesan kesalahan tersimpan dalam barang yang kamu namai.

```krc
# dialek: rawang
cube {
    nyitek 10 / 0
    nyitek "tidak sampai sini"
} selaing pesan {
    nyitek "Terjadi kesalahan: " + pesan
}
nyitek "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Baguy jangi nol
Program tetap lanjut
```

Kalau tidak ada kesalahan, `selaing` dilewati:

```krc
# dialek: rawang
cube {
    nyitek "semuanya baik"
} selaing pesan {
    nyitek "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

Nama pesan boleh dihilangkan kalau tidak diperlukan: `selaing { ... }`. Tetapi `selaing` wajib ada setelah `cube`:

```krc-error
# dialek: rawang
cube {
    nyitek 1
}
```

```hasil
Kesalahan: Baris 2: blok 'cube' harus di tuhang 'selaing' dan blok penanganan
```

## Meminta ulang masukan yang salah

```krc masukan=abc|dua|25
# dialek: rawang
mendeklerasikan_ubeh umur = kusau
bape_lamiw umur samiw_janggi kusau {
    nyitek "Berapa umurmu?"
    cube {
        umur = bilange_bulauk(tamek())
    } selaing {
        nyitek "Itu bukan bilangan, coba lagi."
    }
}
nyitek "Umurmu " + umur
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
# dialek: rawang
artui ke_bilangan(nilai_teks) {
    cube {
        bageuh_baluik bilange_bulauk(nilai_teks)
    } selaing {
        bageuh_baluik kusau
    }
}

nyitek ke_bilangan("42")
nyitek ke_bilangan("abc")
```

```hasil
42
kusau
```

`bageuh_baluik`, `nto`, dan `terauh` bekerja normal di dalam `cube`.

## Berkas yang mungkin tidak ada

```krc
# dialek: rawang
mendeklerasikan_ubeh isi_berkas = ""
cube {
    isi_berkas = baco("tidak-ada.txt")
} selaing {
    isi_berkas = "(berkas belum ada)"
}
nyitek isi_berkas
```

```hasil
(berkas belum ada)
```

## `tuok`: membuat kesalahan sendiri

`tuok` berarti "angkat" atau memunculkan kesalahan dengan pesan buatanmu. Ini berguna di dalam fungsi untuk menolak nilai yang tidak masuk akal.

```krc
# dialek: rawang
artui bagi_aman(a, b) {
    kalew b samiw_janggi 0 { tuok "pembagi tidak boleh nol" }
    bageuh_baluik a / b
}

cube {
    nyitek bagi_aman(10, 2)
    nyitek bagi_aman(1, 0)
    nyitek "tidak sampai sini"
} selaing pesan {
    nyitek "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

Kalau tidak ada `selaing` yang menangkapnya, kesalahan itu menghentikan program, dengan pesanmu sebagai penjelasan:

```krc-error
# dialek: rawang
nyitek "Mulai"
tuok "Aduh, ada yang salah"
nyitek "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Menangkap lalu mengirim ulang

Di dalam `selaing`, kamu boleh `tuok` lagi untuk meneruskan kesalahan ke penangkap yang lebih luar.

```krc
# dialek: rawang
cube {
    cube {
        tuok "kesalahan dalam"
    } selaing pesan {
        nyitek "Ditangkap di dalam: " + pesan
        tuok "dikirim ulang: " + pesan
    }
} selaing pesan {
    nyitek "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## Yang bisa dan tidak bisa ditangkap

- Bisa ditangkap: semua kesalahan saat program berjalan (pembagian nol, berkas tidak ada, kunci peta tidak ada, ubah jenis gagal, `tuok`, rekursi terlalu dalam).
- Tidak bisa: kesalahan penulisan (misalnya kurung yang tidak ditutup), karena program tidak pernah mulai berjalan.

## Ringkasan

- `cube { ... } selaing pesan { ... }` mencoba lalu menangkap.
- `tuok "pesan"` memunculkan kesalahan.
- Isi `selaing` boleh `tuok` lagi.

## Latihan

1. Bagi dua bilangan dan cetak "tidak bisa dibagi nol" bila pembaginya 0.
2. Buat fungsi `periksa_umur(umur)` yang mengangkat kesalahan bila umur negatif.
3. Baca berkas yang mungkin tidak ada dan cetak "kosong" bila tidak ada.

Jawaban: [jawaban.md](jawaban.md#pelajaran-12). Lanjut ke [Pelajaran 13](13-proyek.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
