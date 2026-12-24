# Pelajaran 12: Menangani kesalahan

Program bisa mengalami kesalahan di luar kendali kita: pengguna mengetik "abc" padahal diminta bilangan, berkas hilang, pembagi nol. Tanpa penanganan, program langsung berhenti. Dengan `cubo` dan `tangkak`, kamu bisa menyiapkan rencana cadangan.

## `cubo` dan `tangkak`

`cubo` berarti "coba", dan `tangkak` berarti "tangkap". Isi `cubo { }` dicoba. Kalau ada kesalahan, sisa isinya dilewati dan `tangkak { }` dijalankan. Pesan kesalahan tersimpan dalam barang yang kamu namai.

```krc
# dialek: sungai-penuh
cubo {
    bniakan 10 / 0
    bniakan "tidak sampai sini"
} tangkak pesan {
    bniakan "Terjadi kesalahan: " + pesan
}
bniakan "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Dibagi dengan nol
Program tetap lanjut
```

Kalau tidak ada kesalahan, `tangkak` dilewati:

```krc
# dialek: sungai-penuh
cubo {
    bniakan "semuanya baik"
} tangkak pesan {
    bniakan "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

Nama pesan boleh dihilangkan kalau tidak diperlukan: `tangkak { ... }`. Tetapi `tangkak` wajib ada setelah `cubo`:

```krc-error
# dialek: sungai-penuh
cubo {
    bniakan 1
}
```

```hasil
Kesalahan: Barih 2: Blok 'cubo' harus samo 'tangkak' dan blok penanganan
```

## Meminta ulang masukan yang salah

```krc masukan=abc|dua|25
# dialek: sungai-penuh
adot umur = kuso
salamo umur samang_ntuk kuso {
    bniakan "Berapa umurmu?"
    cubo {
        umur = bulangan_buliak(tamokkan())
    } tangkak {
        bniakan "Itu bukan bilangan, coba lagi."
    }
}
bniakan "Umurmu " + umur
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
# dialek: sungai-penuh
arti ke_bilangan(nilai_teks) {
    cubo {
        balikkan bulangan_buliak(nilai_teks)
    } tangkak {
        balikkan kuso
    }
}

bniakan ke_bilangan("42")
bniakan ke_bilangan("abc")
```

```hasil
42
kuso
```

`balikkan`, `ntai`, dan `lanjauk` bekerja normal di dalam `cubo`.

## Berkas yang mungkin tidak ada

```krc
# dialek: sungai-penuh
adot isi_berkas = ""
cubo {
    isi_berkas = baco("tidak-ada.txt")
} tangkak {
    isi_berkas = "(berkas belum ada)"
}
bniakan isi_berkas
```

```hasil
(berkas belum ada)
```

## `imbehkan`: membuat kesalahan sendiri

`imbehkan` berarti "angkat" atau memunculkan kesalahan dengan pesan buatanmu. Ini berguna di dalam fungsi untuk menolak nilai yang tidak masuk akal.

```krc
# dialek: sungai-penuh
arti bagi_aman(a, b) {
    kalo b samang_ntuk 0 { imbehkan "pembagi tidak boleh nol" }
    balikkan a / b
}

cubo {
    bniakan bagi_aman(10, 2)
    bniakan bagi_aman(1, 0)
    bniakan "tidak sampai sini"
} tangkak pesan {
    bniakan "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

Kalau tidak ada `tangkak` yang menangkapnya, kesalahan itu menghentikan program, dengan pesanmu sebagai penjelasan:

```krc-error
# dialek: sungai-penuh
bniakan "Mulai"
imbehkan "Aduh, ada yang salah"
bniakan "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Menangkap lalu mengirim ulang

Di dalam `tangkak`, kamu boleh `imbehkan` lagi untuk meneruskan kesalahan ke penangkap yang lebih luar.

```krc
# dialek: sungai-penuh
cubo {
    cubo {
        imbehkan "kesalahan dalam"
    } tangkak pesan {
        bniakan "Ditangkap di dalam: " + pesan
        imbehkan "dikirim ulang: " + pesan
    }
} tangkak pesan {
    bniakan "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## Yang bisa dan tidak bisa ditangkap

- Bisa ditangkap: semua kesalahan saat program berjalan (pembagian nol, berkas tidak ada, kunci peta tidak ada, ubah jenis gagal, `imbehkan`, rekursi terlalu dalam).
- Tidak bisa: kesalahan penulisan (misalnya kurung yang tidak ditutup), karena program tidak pernah mulai berjalan.

## Ringkasan

- `cubo { ... } tangkak pesan { ... }` mencoba lalu menangkap.
- `imbehkan "pesan"` memunculkan kesalahan.
- Isi `tangkak` boleh `imbehkan` lagi.

## Latihan

1. Bagi dua bilangan dan cetak "tidak bisa dibagi nol" bila pembaginya 0.
2. Buat fungsi `periksa_umur(umur)` yang mengangkat kesalahan bila umur negatif.
3. Baca berkas yang mungkin tidak ada dan cetak "kosong" bila tidak ada.

Jawaban: [jawaban.md](jawaban.md#pelajaran-12). Lanjut ke [Pelajaran 13](13-proyek.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
