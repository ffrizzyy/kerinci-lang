# Lesson 10: Working with text

Text is much like a list of letters. Many list tools work on text too.

## Letter by letter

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

Text cannot be changed letter by letter. Make a new text instead:

```krc-error
# dialek: sungai-penuh
adot kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Teks ideak penda di ubiah per huruf
```

## `pcah`: breaking text apart

`pcah(text, separator)` breaks a text into a list.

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

Without a separator, `pcah` breaks at spaces and drops empty pieces, which is perfect for splitting a sentence into words.

```krc
# dialek: sungai-penuh
bniakan pcah("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `gabun`: joining a list

`gabun(list, separator)` is the opposite of `pcah`: it joins the items of a list into one text.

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

## Example: playing with a sentence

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

## Example: counting vowels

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

## Example: palindromes

A palindrome reads the same forwards and backwards.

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

## Example: data separated by punctuation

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

## Summary

- Text can be indexed (`t[0]`), measured (`panjan`), reversed (`tabalik`) and searched (`adea_dalon`).
- `pcah` breaks text into a list; `gabun` joins a list into text.
- Text cannot be changed letter by letter.

## Exercises

1. Count the words in "saya belajar bahasa kerinci hari ini".
2. Make a function `kabar_palindrom(kata)` that prints "palindrom" or "bukan" (not one) for "malam" and "kerinci".
3. Turn "a,b,c" into "a-b-c".

Answers: [answers.md](answers.md#lesson-10). Continue to [Lesson 11](11-files.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
