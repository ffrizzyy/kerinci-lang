# Lesson 10: Working with text

Text is much like a list of letters. Many list tools work on text too.

## Letter by letter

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

Text cannot be changed letter by letter. Make a new text instead:

```krc-error
# dialek: semurup
netapka_variabel kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Teks nyendak diubah per hurup
```

## `pecah`: breaking text apart

`pecah(text, separator)` breaks a text into a list.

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

Without a separator, `pecah` breaks at spaces and drops empty pieces, which is perfect for splitting a sentence into words.

```krc
# dialek: semurup
citak pecah("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `gabung`: joining a list

`gabung(list, separator)` is the opposite of `pecah`: it joins the items of a list into one text.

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

## Example: playing with a sentence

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

## Example: counting vowels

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

## Example: palindromes

A palindrome reads the same forwards and backwards.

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

## Example: data separated by punctuation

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

## Summary

- Text can be indexed (`t[0]`), measured (`panjang`), reversed (`tebalik`) and searched (`merikso`).
- `pecah` breaks text into a list; `gabung` joins a list into text.
- Text cannot be changed letter by letter.

## Exercises

1. Count the words in "saya belajar bahasa kerinci hari ini".
2. Make a function `kabar_palindrom(kata)` that prints "palindrom" or "bukan" (not one) for "malam" and "kerinci".
3. Turn "a,b,c" into "a-b-c".

Answers: [answers.md](answers.md#lesson-10). Continue to [Lesson 11](11-files.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
