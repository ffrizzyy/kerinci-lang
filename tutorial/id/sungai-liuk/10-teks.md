# Pelajaran 10: Mengolah teks

Teks mirip daftar huruf. Banyak alat daftar bekerja juga pada teks.

## Huruf demi huruf

```krc
# dialek: sungai-liuk
jeloehkan_variable kata = "kerinci"
cetak kata[0]
cetak kata[panjong(kata) - 1]
cetak panjong(kata)
cetak tebaloik(kata)
cetak isi(kata, "rin")
cetak isi(kata, "xyz")
```

```hasil
k
i
7
icnirek
betew
saloah
```

Teks tidak bisa diubah per huruf. Buat teks baru sebagai gantinya:

```krc-error
# dialek: sungai-liuk
jeloehkan_variable kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Katu ideak pandai diubah per huruf
```

## `pisah`: memecah teks

`pisah(teks, pemisah)` memecah teks menjadi daftar.

```krc
# dialek: sungai-liuk
cetak pisah("a,b,c", ",")
cetak pisah("a,,b", ",")
cetak pisah("a--b--c", "--")
cetak pisah("abc", "")
```

```hasil
["a", "b", "c"]
["a", "", "b"]
["a", "b", "c"]
["a", "b", "c"]
```

Tanpa pemisah, `pisah` memecah di spasi dan membuang bagian kosong, sangat cocok untuk memecah kalimat menjadi kata.

```krc
# dialek: sungai-liuk
cetak pisah("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `disatu`: menyatukan daftar

`disatu(daftar, pemisah)` adalah kebalikan `pisah`: ia menyambung anggota daftar menjadi satu teks.

```krc
# dialek: sungai-liuk
cetak disatu(["a", "b", "c"], "-")
cetak disatu([1, 2, 3], ", ")
cetak disatu(["a", "b"])
cetak disatu(pisah("a b c"), "_")
```

```hasil
a-b-c
1, 2, 3
ab
a_b_c
```

## Contoh: memanipulasi kalimat

```krc
# dialek: sungai-liuk
jeloehkan_variable kalimat = "belajar bahasa pemrograman kerinci"
jeloehkan_variable kata_kata = pisah(kalimat)

cetak "Jumlah kata: " + panjong(kata_kata)
cetak "Terbalik: " + disatu(tebaloik(kata_kata), " ")
cetak "Terurut: " + disatu(tesusun(kata_kata), ", ")
```

```hasil
Jumlah kata: 4
Terbalik: kerinci pemrograman bahasa belajar
Terurut: bahasa, belajar, kerinci, pemrograman
```

## Contoh: menghitung huruf hidup

```krc
# dialek: sungai-liuk
jeloehkan_variable vokal = "aiueo"
jeloehkan_variable jumlah = 0
untuk huruf dalong "pemrograman kerinci" {
    kalu isi(vokal, huruf) {
        jumlah = jumlah + 1
    }
}
cetak "Jumlah huruf hidup: " + jumlah
```

```hasil
Jumlah huruf hidup: 7
```

## Contoh: palindrom

Palindrom dibaca sama dari depan maupun belakang.

```krc
# dialek: sungai-liuk
jeloeh palindrom(kata) {
    baloik kata samu_dengu tebaloik(kata)
}

cetak palindrom("katak")
cetak palindrom("kerinci")
```

```hasil
betew
saloah
```

## Contoh: data dipisah tanda baca

```krc
# dialek: sungai-liuk
jeloehkan_variable data = "Budi,80;Sari,92;Dewi,65"
jeloehkan_variable nilai = {}
untuk pasangan dalong pisah(data, ";") {
    jeloehkan_variable bagian = pisah(pasangan, ",")
    nilai[bagian[0]] = bilangan_buloik(bagian[1])
}
cetak nilai
```

```hasil
{"Budi": 80, "Sari": 92, "Dewi": 65}
```

## Ringkasan

- Teks bisa diindeks (`t[0]`), diukur (`panjong`), dibalik (`tebaloik`), dan dicari (`isi`).
- `pisah` memecah teks menjadi daftar; `disatu` menyatukan daftar menjadi teks.
- Teks tidak bisa diubah per huruf.

## Latihan

1. Hitung jumlah kata dalam "saya belajar bahasa kerinci hari ini".
2. Buat fungsi `kabar_palindrom(kata)` yang mencetak "palindrom" atau "bukan" untuk "malam" dan "kerinci".
3. Ubah "a,b,c" menjadi "a-b-c".

Jawaban: [jawaban.md](jawaban.md#pelajaran-10). Lanjut ke [Pelajaran 11](11-berkas.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Liuk
(status: approved).*
