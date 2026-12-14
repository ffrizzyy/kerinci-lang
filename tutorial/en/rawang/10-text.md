# Lesson 10: Working with text

Text is much like a list of letters. Many list tools work on text too.

## Letter by letter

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

Text cannot be changed letter by letter. Make a new text instead:

```krc-error
# dialek: rawang
mendeklerasikan_ubeh kata = "abc"
kata[0] = "x"
```

```hasil
Kesalahan: Teks idok bise di ubeh per urif
```

## `pecauh`: breaking text apart

`pecauh(text, separator)` breaks a text into a list.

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

Without a separator, `pecauh` breaks at spaces and drops empty pieces, which is perfect for splitting a sentence into words.

```krc
# dialek: rawang
nyitek pecauh("belajar   bahasa kerinci")
```

```hasil
["belajar", "bahasa", "kerinci"]
```

## `selumpok`: joining a list

`selumpok(list, separator)` is the opposite of `pecauh`: it joins the items of a list into one text.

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

## Example: playing with a sentence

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

## Example: counting vowels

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

## Example: palindromes

A palindrome reads the same forwards and backwards.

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

## Example: data separated by punctuation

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

## Summary

- Text can be indexed (`t[0]`), measured (`panjau`), reversed (`tebaleuk`) and searched (`meriseuh`).
- `pecauh` breaks text into a list; `selumpok` joins a list into text.
- Text cannot be changed letter by letter.

## Exercises

1. Count the words in "saya belajar bahasa kerinci hari ini".
2. Make a function `kabar_palindrom(kata)` that prints "palindrom" or "bukan" (not one) for "malam" and "kerinci".
3. Turn "a,b,c" into "a-b-c".

Answers: [answers.md](answers.md#lesson-10). Continue to [Lesson 11](11-files.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
