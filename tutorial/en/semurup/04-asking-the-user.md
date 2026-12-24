# Lesson 4: Asking the user

`masukka()` waits for the user to type something, then gives it back as text.

```krc masukan=Budi
# dialek: semurup
citak "Siapa namamu?"
netapka_variabel nama = masukka()
citak "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(This example was run with the input `Budi`, as if the user had typed "Budi".)

## Input is always text

Even if the user types a number, `masukka()` gives you **text**. This is a common trap:

```krc masukan=20
# dialek: semurup
citak "Umur?"
netapka_variabel umur = masukka()
citak mecom(umur)
citak umur + 1
```

```hasil
Umur?
teks
201
```

`"20" + 1` joins text, so the result is `"201"`. To calculate, first turn the text into a number with `bilangan_bulat`.

```krc masukan=20
# dialek: semurup
citak "Umur?"
netapka_variabel umur = bilangan_bulat(masukka())
citak mecom(umur)
citak "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilangan_bulat
Tahun depan: 21
```

## Conversion functions

| Function | Converts to | Example | Result |
|---|---|---|---|
| `bilangan_bulat(x)` | whole number | `bilangan_bulat("42")` | `42` |
| `bilangan_bulat(x)` | (decimals are cut off) | `bilangan_bulat(3.7)` | `3` |
| `desimal(x)` | decimal | `desimal("2.5")` | `2.5` |
| `tek(x)` | text | `tek(12)` | `"12"` |

```krc
# dialek: semurup
citak bilangan_bulat("42") + 1
citak bilangan_bulat(3.7)
citak desimal("2.5") * 2
citak tek(12) + "!"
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
# dialek: semurup
netapka_variabel umur = bilangan_bulat(masukka())
citak umur
```

```hasil
Kesalahan: Idak bisa ngubah "dua puluh" jadi bilangan_bulat
```

In [Lesson 12](12-errors.md) you will learn to handle errors like this gracefully.

## Example: a small calculator

```krc masukan=8|5
# dialek: semurup
citak "Bilangan pertama?"
netapka_variabel a = bilangan_bulat(masukka())
citak "Bilangan kedua?"
netapka_variabel b = bilangan_bulat(masukka())
citak a + " + " + b + " = " + (a + b)
citak a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Summary

- `masukka()` reads one line as text.
- `bilangan_bulat`, `desimal` and `tek` convert between kinds.
- Convert input before calculating with it.

## Exercises

1. Ask for a name and a city, then print: `Budi tinggal di Sungai Penuh` ("lives in").
2. Ask for two numbers and print their average.
3. Ask for the length of a square's side and print its area.

Answers: [answers.md](answers.md#lesson-4). Continue to [Lesson 5](05-decisions.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
