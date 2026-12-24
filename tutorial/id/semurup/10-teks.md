# Pelajaran 10: Mengolah teks

Teks mirip daftar huruf. Banyak alat daftar bekerja juga pada teks.

## Huruf demi huruf

```krc
# dialek: semurup
netapka_variabel kata = "kerinci"
citak kata[0]
citak kata[panjang(kata) - 1]
citak panjang(kata)
citak tebalik(kata)
citak merikso(kata, "rin")
citak merikso(kata, "xyz")
```

```hasil
k
i
7
icnirek
betul
salah
```

Teks tidak bisa diubah per huruf. Buat teks baru sebagai gantinya:

```krc-error
# dialek: semurup
netapka_variabel kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Teks nyendak diubah per hurup
```

## `pecah`: memecah teks

`pecah(teks, pemisah)` memecah teks menjadi daftar.

```krc
# dialek: semurup
citak pecah("a,b,c", ",")
citak pecah("a,,b", ",")
citak pecah("a--b--c", "--")
citak pecah("abc", "")
```

```hasil
["a", "b", "c"]
["a", "", "b"]
["a", "b", "c"]
["a", "b", "c"]
```

Tanpa pemisah, `pecah` memecah di spasi dan membuang bagian kosong, sangat cocok untuk memecah kalimat menjadi kata.

```krc
# dialek: semurup
citak pecah("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `gabung`: menyatukan daftar

`gabung(daftar, pemisah)` adalah kebalikan `pecah`: ia menyambung anggota daftar menjadi satu teks.

```krc
# dialek: semurup
citak gabung(["a", "b", "c"], "-")
citak gabung([1, 2, 3], ", ")
citak gabung(["a", "b"])
citak gabung(pecah("a b c"), "_")
```

```hasil
a-b-c
1, 2, 3
ab
a_b_c
```

## Contoh: memanipulasi kalimat

```krc
# dialek: semurup
netapka_variabel kalimat = "belajar bahasa pemrograman kerinci"
netapka_variabel kata_kata = pecah(kalimat)

citak "Jumlah kata: " + panjang(kata_kata)
citak "Terbalik: " + gabung(tebalik(kata_kata), " ")
citak "Terurut: " + gabung(trurut(kata_kata), ", ")
```

```hasil
Jumlah kata: 4
Terbalik: kerinci pemrograman bahasa belajar
Terurut: bahasa, belajar, kerinci, pemrograman
```

## Contoh: menghitung huruf hidup

```krc
# dialek: semurup
netapka_variabel vokal = "aiueo"
netapka_variabel jumlah = 0
ntuk huruf dalom "pemrograman kerinci" {
    kalu merikso(vokal, huruf) {
        jumlah = jumlah + 1
    }
}
citak "Jumlah huruf hidup: " + jumlah
```

```hasil
Jumlah huruf hidup: 7
```

## Contoh: palindrom

Palindrom dibaca sama dari depan maupun belakang.

```krc
# dialek: semurup
jlehka palindrom(kata) {
    balikka kata samu_nge tebalik(kata)
}

citak palindrom("katak")
citak palindrom("kerinci")
```

```hasil
betul
salah
```

## Contoh: data dipisah tanda baca

```krc
# dialek: semurup
netapka_variabel data = "Budi,80;Sari,92;Dewi,65"
netapka_variabel nilai = {}
ntuk pasangan dalom pecah(data, ";") {
    netapka_variabel bagian = pecah(pasangan, ",")
    nilai[bagian[0]] = bilangan_bulat(bagian[1])
}
citak nilai
```

```hasil
{"Budi": 80, "Sari": 92, "Dewi": 65}
```

## Ringkasan

- Teks bisa diindeks (`t[0]`), diukur (`panjang`), dibalik (`tebalik`), dan dicari (`merikso`).
- `pecah` memecah teks menjadi daftar; `gabung` menyatukan daftar menjadi teks.
- Teks tidak bisa diubah per huruf.

## Latihan

1. Hitung jumlah kata dalam "saya belajar bahasa kerinci hari ini".
2. Buat fungsi `kabar_palindrom(kata)` yang mencetak "palindrom" atau "bukan" untuk "malam" dan "kerinci".
3. Ubah "a,b,c" menjadi "a-b-c".

Jawaban: [jawaban.md](jawaban.md#pelajaran-10). Lanjut ke [Pelajaran 11](11-berkas.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Semurup
(status: approved).*
