# Lesson 4: Asking the user

`tamek()` waits for the user to type something, then gives it back as text.

```krc masukan=Budi
# dialek: rawang
nyitek "Siapa namamu?"
mendeklerasikan_ubeh nama = tamek()
nyitek "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(This example was run with the input `Budi`, as if the user had typed "Budi".)

## Input is always text

Even if the user types a number, `tamek()` gives you **text**. This is a common trap:

```krc masukan=20
# dialek: rawang
nyitek "Umur?"
mendeklerasikan_ubeh umur = tamek()
nyitek tipe(umur)
nyitek umur + 1
```

```hasil
Umur?
teks
201
```

`"20" + 1` joins text, so the result is `"201"`. To calculate, first turn the text into a number with `bilange_bulauk`.

```krc masukan=20
# dialek: rawang
nyitek "Umur?"
mendeklerasikan_ubeh umur = bilange_bulauk(tamek())
nyitek tipe(umur)
nyitek "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilange_bulauk
Tahun depan: 21
```

## Conversion functions

| Function | Converts to | Example | Result |
|---|---|---|---|
| `bilange_bulauk(x)` | whole number | `bilange_bulauk("42")` | `42` |
| `bilange_bulauk(x)` | (decimals are cut off) | `bilange_bulauk(3.7)` | `3` |
| `decimal(x)` | decimal | `decimal("2.5")` | `2.5` |
| `teks(x)` | text | `teks(12)` | `"12"` |

```krc
# dialek: rawang
nyitek bilange_bulauk("42") + 1
nyitek bilange_bulauk(3.7)
nyitek decimal("2.5") * 2
nyitek teks(12) + "!"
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
# dialek: rawang
mendeklerasikan_ubeh umur = bilange_bulauk(tamek())
nyitek umur
```

```hasil
Kesalahan: Ndok di ubeh "dua puluh" jadiu bilange_bulauk
```

In [Lesson 12](12-errors.md) you will learn to handle errors like this gracefully.

## Example: a small calculator

```krc masukan=8|5
# dialek: rawang
nyitek "Bilangan pertama?"
mendeklerasikan_ubeh a = bilange_bulauk(tamek())
nyitek "Bilangan kedua?"
mendeklerasikan_ubeh b = bilange_bulauk(tamek())
nyitek a + " + " + b + " = " + (a + b)
nyitek a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Summary

- `tamek()` reads one line as text.
- `bilange_bulauk`, `decimal` and `teks` convert between kinds.
- Convert input before calculating with it.

## Exercises

1. Ask for a name and a city, then print: `Budi tinggal di Sungai Penuh` ("lives in").
2. Ask for two numbers and print their average.
3. Ask for the length of a square's side and print its area.

Answers: [answers.md](answers.md#lesson-4). Continue to [Lesson 5](05-decisions.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
