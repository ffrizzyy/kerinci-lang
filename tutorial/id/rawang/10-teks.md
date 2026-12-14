# Pelajaran 10: Mengolah teks

Teks mirip daftar huruf. Banyak alat daftar bekerja juga pada teks.

## Huruf demi huruf

```krc
# dialek: rawang
mendeklerasikan_ubeh kata = "kerinci"
nyitek kata[0]
nyitek kata[panjau(kata) - 1]
nyitek panjau(kata)
nyitek tebaleuk(kata)
nyitek meriseuh(kata, "rin")
nyitek meriseuh(kata, "xyz")
```

```hasil
k
i
7
icnirek
betoi
salauh
```

Teks tidak bisa diubah per huruf. Buat teks baru sebagai gantinya:

```krc-error
# dialek: rawang
mendeklerasikan_ubeh kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Teks idok bise di ubeh per urif
```

## `pecauh`: memecah teks

`pecauh(teks, pemisah)` memecah teks menjadi daftar.

```krc
# dialek: rawang
nyitek pecauh("a,b,c", ",")
nyitek pecauh("a,,b", ",")
nyitek pecauh("a--b--c", "--")
nyitek pecauh("abc", "")
```

```hasil
["a", "b", "c"]
["a", "", "b"]
["a", "b", "c"]
["a", "b", "c"]
```

Tanpa pemisah, `pecauh` memecah di spasi dan membuang bagian kosong, sangat cocok untuk memecah kalimat menjadi kata.

```krc
# dialek: rawang
nyitek pecauh("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `selumpok`: menyatukan daftar

`selumpok(daftar, pemisah)` adalah kebalikan `pecauh`: ia menyambung anggota daftar menjadi satu teks.

```krc
# dialek: rawang
nyitek selumpok(["a", "b", "c"], "-")
nyitek selumpok([1, 2, 3], ", ")
nyitek selumpok(["a", "b"])
nyitek selumpok(pecauh("a b c"), "_")
```

```hasil
a-b-c
1, 2, 3
ab
a_b_c
```

## Contoh: memanipulasi kalimat

```krc
# dialek: rawang
mendeklerasikan_ubeh kalimat = "belajar bahasa pemrograman kerinci"
mendeklerasikan_ubeh kata_kata = pecauh(kalimat)

nyitek "Jumlah kata: " + panjau(kata_kata)
nyitek "Terbalik: " + selumpok(tebaleuk(kata_kata), " ")
nyitek "Terurut: " + selumpok(tesusang(kata_kata), ", ")
```

```hasil
Jumlah kata: 4
Terbalik: kerinci pemrograman bahasa belajar
Terurut: bahasa, belajar, kerinci, pemrograman
```

## Contoh: menghitung huruf hidup

```krc
# dialek: rawang
mendeklerasikan_ubeh vokal = "aiueo"
mendeklerasikan_ubeh jumlah = 0
ndek huruf dali "pemrograman kerinci" {
    kalew meriseuh(vokal, huruf) {
        jumlah = jumlah + 1
    }
}
nyitek "Jumlah huruf hidup: " + jumlah
```

```hasil
Jumlah huruf hidup: 7
```

## Contoh: palindrom

Palindrom dibaca sama dari depan maupun belakang.

```krc
# dialek: rawang
artui palindrom(kata) {
    bageuh_baluik kata samiw_janggi tebaleuk(kata)
}

nyitek palindrom("katak")
nyitek palindrom("kerinci")
```

```hasil
betoi
salauh
```

## Contoh: data dipisah tanda baca

```krc
# dialek: rawang
mendeklerasikan_ubeh data = "Budi,80;Sari,92;Dewi,65"
mendeklerasikan_ubeh nilai = {}
ndek pasangan dali pecauh(data, ";") {
    mendeklerasikan_ubeh bagian = pecauh(pasangan, ",")
    nilai[bagian[0]] = bilange_bulauk(bagian[1])
}
nyitek nilai
```

```hasil
{"Budi": 80, "Sari": 92, "Dewi": 65}
```

## Ringkasan

- Teks bisa diindeks (`t[0]`), diukur (`panjau`), dibalik (`tebaleuk`), dan dicari (`meriseuh`).
- `pecauh` memecah teks menjadi daftar; `selumpok` menyatukan daftar menjadi teks.
- Teks tidak bisa diubah per huruf.

## Latihan

1. Hitung jumlah kata dalam "saya belajar bahasa kerinci hari ini".
2. Buat fungsi `kabar_palindrom(kata)` yang mencetak "palindrom" atau "bukan" untuk "malam" dan "kerinci".
3. Ubah "a,b,c" menjadi "a-b-c".

Jawaban: [jawaban.md](jawaban.md#pelajaran-10). Lanjut ke [Pelajaran 11](11-berkas.md).

---
*Dibuat dari pelajaran Siulak. Kode dan kode sebaris memakai Rawang
(status: approved).*
