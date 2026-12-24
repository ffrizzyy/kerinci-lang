# Lesson 10: Working with text

Text is much like a list of letters. Many list tools work on text too.

## Letter by letter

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

Text cannot be changed letter by letter. Make a new text instead:

```krc-error
# dialek: sungai-liuk
jeloehkan_variable kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Katu ideak pandai diubah per huruf
```

## `pisah`: breaking text apart

`pisah(text, separator)` breaks a text into a list.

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

Without a separator, `pisah` breaks at spaces and drops empty pieces, which is perfect for splitting a sentence into words.

```krc
# dialek: sungai-liuk
cetak pisah("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `disatu`: joining a list

`disatu(list, separator)` is the opposite of `pisah`: it joins the items of a list into one text.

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

## Example: playing with a sentence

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

## Example: counting vowels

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

## Example: palindromes

A palindrome reads the same forwards and backwards.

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

## Example: data separated by punctuation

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

## Summary

- Text can be indexed (`t[0]`), measured (`panjong`), reversed (`tebaloik`) and searched (`isi`).
- `pisah` breaks text into a list; `disatu` joins a list into text.
- Text cannot be changed letter by letter.

## Exercises

1. Count the words in "saya belajar bahasa kerinci hari ini".
2. Make a function `kabar_palindrom(kata)` that prints "palindrom" or "bukan" (not one) for "malam" and "kerinci".
3. Turn "a,b,c" into "a-b-c".

Answers: [answers.md](answers.md#lesson-10). Continue to [Lesson 11](11-files.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
