# Pelajaran 10: Mengolah teks

Teks mirip daftar huruf. Banyak alat daftar bekerja juga pada teks.

## Huruf demi huruf

```krc
# dialek: sungai-penuh
adot kata = "kerinci"
bniakan kata[0]
bniakan kata[panjan(kata) - 1]
bniakan panjan(kata)
bniakan tabalik(kata)
bniakan adea_dalon(kata, "rin")
bniakan adea_dalon(kata, "xyz")
```

```hasil
k
i
7
icnirek
bnia
salah
```

Teks tidak bisa diubah per huruf. Buat teks baru sebagai gantinya:

```krc-error
# dialek: sungai-penuh
adot kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Teks ideak penda di ubiah per huruf
```

## `pcah`: memecah teks

`pcah(teks, pemisah)` memecah teks menjadi daftar.

```krc
# dialek: sungai-penuh
bniakan pcah("a,b,c", ",")
bniakan pcah("a,,b", ",")
bniakan pcah("a--b--c", "--")
bniakan pcah("abc", "")
```

```hasil
["a", "b", "c"]
["a", "", "b"]
["a", "b", "c"]
["a", "b", "c"]
```

Tanpa pemisah, `pcah` memecah di spasi dan membuang bagian kosong, sangat cocok untuk memecah kalimat menjadi kata.

```krc
# dialek: sungai-penuh
bniakan pcah("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `gabun`: menyatukan daftar

`gabun(daftar, pemisah)` adalah kebalikan `pcah`: ia menyambung anggota daftar menjadi satu teks.

```krc
# dialek: sungai-penuh
bniakan gabun(["a", "b", "c"], "-")
bniakan gabun([1, 2, 3], ", ")
bniakan gabun(["a", "b"])
bniakan gabun(pcah("a b c"), "_")
```

```hasil
a-b-c
1, 2, 3
ab
a_b_c
```

## Contoh: memanipulasi kalimat

```krc
# dialek: sungai-penuh
adot kalimat = "belajar bahasa pemrograman kerinci"
adot kata_kata = pcah(kalimat)

bniakan "Jumlah kata: " + panjan(kata_kata)
bniakan "Terbalik: " + gabun(tabalik(kata_kata), " ")
bniakan "Terurut: " + gabun(tesusun(kata_kata), ", ")
```

```hasil
Jumlah kata: 4
Terbalik: kerinci pemrograman bahasa belajar
Terurut: bahasa, belajar, kerinci, pemrograman
```

## Contoh: menghitung huruf hidup

```krc
# dialek: sungai-penuh
adot vokal = "aiueo"
adot jumlah = 0
ndok huruf dalon "pemrograman kerinci" {
    kalo adea_dalon(vokal, huruf) {
        jumlah = jumlah + 1
    }
}
bniakan "Jumlah huruf hidup: " + jumlah
```

```hasil
Jumlah huruf hidup: 7
```

## Contoh: palindrom

Palindrom dibaca sama dari depan maupun belakang.

```krc
# dialek: sungai-penuh
arti palindrom(kata) {
    balikkan kata samang_ntuk tabalik(kata)
}

bniakan palindrom("katak")
bniakan palindrom("kerinci")
```

```hasil
bnia
salah
```

## Contoh: data dipisah tanda baca

```krc
# dialek: sungai-penuh
adot data = "Budi,80;Sari,92;Dewi,65"
adot nilai = {}
ndok pasangan dalon pcah(data, ";") {
    adot bagian = pcah(pasangan, ",")
    nilai[bagian[0]] = bulangan_buliak(bagian[1])
}
bniakan nilai
```

```hasil
{"Budi": 80, "Sari": 92, "Dewi": 65}
```

## Ringkasan

- Teks bisa diindeks (`t[0]`), diukur (`panjan`), dibalik (`tabalik`), dan dicari (`adea_dalon`).
- `pcah` memecah teks menjadi daftar; `gabun` menyatukan daftar menjadi teks.
- Teks tidak bisa diubah per huruf.

## Latihan

1. Hitung jumlah kata dalam "saya belajar bahasa kerinci hari ini".
2. Buat fungsi `kabar_palindrom(kata)` yang mencetak "palindrom" atau "bukan" untuk "malam" dan "kerinci".
3. Ubah "a,b,c" menjadi "a-b-c".

Jawaban: [jawaban.md](jawaban.md#pelajaran-10). Lanjut ke [Pelajaran 11](11-berkas.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Sungai Penuh
(status: approved).*
