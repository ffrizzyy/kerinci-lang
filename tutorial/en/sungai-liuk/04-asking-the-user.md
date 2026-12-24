# Lesson 4: Asking the user

`masukan()` waits for the user to type something, then gives it back as text.

```krc masukan=Budi
# dialek: sungai-liuk
cetak "Siapa namamu?"
jeloehkan_variable nama = masukan()
cetak "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(This example was run with the input `Budi`, as if the user had typed "Budi".)

## Input is always text

Even if the user types a number, `masukan()` gives you **text**. This is a common trap:

```krc masukan=20
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = masukan()
cetak tipe(umur)
cetak umur + 1
```

```hasil
Umur?
katu
201
```

`"20" + 1` joins text, so the result is `"201"`. To calculate, first turn the text into a number with `bilangan_buloik`.

```krc masukan=20
# dialek: sungai-liuk
cetak "Umur?"
jeloehkan_variable umur = bilangan_buloik(masukan())
cetak tipe(umur)
cetak "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilangan_buloik
Tahun depan: 21
```

## Conversion functions

| Function | Converts to | Example | Result |
|---|---|---|---|
| `bilangan_buloik(x)` | whole number | `bilangan_buloik("42")` | `42` |
| `bilangan_buloik(x)` | (decimals are cut off) | `bilangan_buloik(3.7)` | `3` |
| `desimal(x)` | decimal | `desimal("2.5")` | `2.5` |
| `katu(x)` | text | `katu(12)` | `"12"` |

```krc
# dialek: sungai-liuk
cetak bilangan_buloik("42") + 1
cetak bilangan_buloik(3.7)
cetak desimal("2.5") * 2
cetak katu(12) + "!"
```

```hasil
43
3
5.0
12!
```

## When the input cannot be converted

Turning "dua puluh" ("twenty") into a number is impossible, and your program stops with an error message:

```krc-error masukan=dua puluh
# dialek: sungai-liuk
jeloehkan_variable umur = bilangan_buloik(masukan())
cetak umur
```

```hasil
Kesalahan: Ideak bisa ngubah "dua puluh" jadi bilangan_buloik
```

In [Lesson 12](12-errors.md) you will learn to handle errors like this gracefully.

## Example: a small calculator

```krc masukan=8|5
# dialek: sungai-liuk
cetak "Bilangan pertama?"
jeloehkan_variable a = bilangan_buloik(masukan())
cetak "Bilangan kedua?"
jeloehkan_variable b = bilangan_buloik(masukan())
cetak a + " + " + b + " = " + (a + b)
cetak a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Summary

- `masukan()` reads one line as text.
- `bilangan_buloik`, `desimal` and `katu` convert between kinds.
- Convert input before calculating with it.

## Exercises

1. Ask for a name and a city, then print: `Budi tinggal di Sungai Penuh` ("lives in").
2. Ask for two numbers and print their average.
3. Ask for the length of a square's side and print its area.

Answers: [answers.md](answers.md#lesson-4). Continue to [Lesson 5](05-decisions.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
