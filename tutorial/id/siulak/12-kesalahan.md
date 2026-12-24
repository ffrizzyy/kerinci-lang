# Pelajaran 12: Menangani kesalahan

Program bisa mengalami kesalahan di luar kendali kita: pengguna mengetik "abc" padahal diminta bilangan, berkas hilang, pembagi nol. Tanpa penanganan, program langsung berhenti. Dengan `nyubo` dan `nangkap`, kamu bisa menyiapkan rencana cadangan.

## `nyubo` dan `nangkap`

`nyubo` berarti "coba", dan `nangkap` berarti "tangkap". Isi `nyubo { }` dicoba. Kalau ada kesalahan, sisa isinya dilewati dan `nangkap { }` dijalankan. Pesan kesalahan tersimpan dalam barang yang kamu namai.

```krc
# dialek: siulak
nyubo {
    nyetak 10 / 0
    nyetak "tidak sampai sini"
} nangkap pesan {
    nyetak "Terjadi kesalahan: " + pesan
}
nyetak "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Pembagian dengan nol
Program tetap lanjut
```

Kalau tidak ada kesalahan, `nangkap` dilewati:

```krc
# dialek: siulak
nyubo {
    nyetak "semuanya baik"
} nangkap pesan {
    nyetak "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

Nama pesan boleh dihilangkan kalau tidak diperlukan: `nangkap { ... }`. Tetapi `nangkap` wajib ada setelah `nyubo`:

```krc-error
# dialek: siulak
nyubo {
    nyetak 1
}
```

```hasil
Kesalahan: Baris 2: blok 'nyubo' harus diikuti 'nangkap' dan blok penanganan
```

## Meminta ulang masukan yang salah

```krc masukan=abc|dua|25
# dialek: siulak
barang umur = kosong
selamo umur samo kosong {
    nyetak "Berapa umurmu?"
    nyubo {
        umur = bilangan(tanyo())
    } nangkap {
        nyetak "Itu bukan bilangan, coba lagi."
    }
}
nyetak "Umurmu " + umur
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
# dialek: siulak
artikah ke_bilangan(nilai_teks) {
    nyubo {
        balikkah bilangan(nilai_teks)
    } nangkap {
        balikkah kosong
    }
}

nyetak ke_bilangan("42")
nyetak ke_bilangan("abc")
```

```hasil
42
kosong
```

`balikkah`, `menti`, dan `teruskah` bekerja normal di dalam `nyubo`.

## Berkas yang mungkin tidak ada

```krc
# dialek: siulak
barang isi_berkas = ""
nyubo {
    isi_berkas = baco("tidak-ada.txt")
} nangkap {
    isi_berkas = "(berkas belum ada)"
}
nyetak isi_berkas
```

```hasil
(berkas belum ada)
```

## `ngangkat`: membuat kesalahan sendiri

`ngangkat` berarti "angkat" atau memunculkan kesalahan dengan pesan buatanmu. Ini berguna di dalam fungsi untuk menolak nilai yang tidak masuk akal.

```krc
# dialek: siulak
artikah bagi_aman(a, b) {
    kalu b samo 0 { ngangkat "pembagi tidak boleh nol" }
    balikkah a / b
}

nyubo {
    nyetak bagi_aman(10, 2)
    nyetak bagi_aman(1, 0)
    nyetak "tidak sampai sini"
} nangkap pesan {
    nyetak "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

Kalau tidak ada `nangkap` yang menangkapnya, kesalahan itu menghentikan program, dengan pesanmu sebagai penjelasan:

```krc-error
# dialek: siulak
nyetak "Mulai"
ngangkat "Aduh, ada yang salah"
nyetak "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Menangkap lalu mengirim ulang

Di dalam `nangkap`, kamu boleh `ngangkat` lagi untuk meneruskan kesalahan ke penangkap yang lebih luar.

```krc
# dialek: siulak
nyubo {
    nyubo {
        ngangkat "kesalahan dalam"
    } nangkap pesan {
        nyetak "Ditangkap di dalam: " + pesan
        ngangkat "dikirim ulang: " + pesan
    }
} nangkap pesan {
    nyetak "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## Yang bisa dan tidak bisa ditangkap

- Bisa ditangkap: semua kesalahan saat program berjalan (pembagian nol, berkas tidak ada, kunci peta tidak ada, ubah jenis gagal, `ngangkat`, rekursi terlalu dalam).
- Tidak bisa: kesalahan penulisan (misalnya kurung yang tidak ditutup), karena program tidak pernah mulai berjalan.

## Ringkasan

- `nyubo { ... } nangkap pesan { ... }` mencoba lalu menangkap.
- `ngangkat "pesan"` memunculkan kesalahan.
- Isi `nangkap` boleh `ngangkat` lagi.

## Latihan

1. Bagi dua bilangan dan cetak "tidak bisa dibagi nol" bila pembaginya 0.
2. Buat fungsi `periksa_umur(umur)` yang mengangkat kesalahan bila umur negatif.
3. Baca berkas yang mungkin tidak ada dan cetak "kosong" bila tidak ada.

Jawaban: [jawaban.md](jawaban.md#pelajaran-12). Lanjut ke [Pelajaran 13](13-proyek.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Siulak
(status: approved).*
