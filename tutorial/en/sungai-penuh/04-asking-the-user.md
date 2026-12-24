# Lesson 4: Asking the user

`tamokkan()` waits for the user to type something, then gives it back as text.

```krc masukan=Budi
# dialek: sungai-penuh
bniakan "Siapa namamu?"
adot nama = tamokkan()
bniakan "Halo, " + nama
```

```hasil
Siapa namamu?
Halo, Budi
```

(This example was run with the input `Budi`, as if the user had typed "Budi".)

## Input is always text

Even if the user types a number, `tamokkan()` gives you **text**. This is a common trap:

```krc masukan=20
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = tamokkan()
bniakan ntuk(umur)
bniakan umur + 1
```

```hasil
Umur?
tulih
201
```

`"20" + 1` joins text, so the result is `"201"`. To calculate, first turn the text into a number with `bulangan_buliak`.

```krc masukan=20
# dialek: sungai-penuh
bniakan "Umur?"
adot umur = bulangan_buliak(tamokkan())
bniakan ntuk(umur)
bniakan "Tahun depan: " + (umur + 1)
```

```hasil
Umur?
bilangan_buliak
Tahun depan: 21
```

## Conversion functions

| Function | Converts to | Example | Result |
|---|---|---|---|
| `bulangan_buliak(x)` | whole number | `bulangan_buliak("42")` | `42` |
| `bulangan_buliak(x)` | (decimals are cut off) | `bulangan_buliak(3.7)` | `3` |
| `desimal(x)` | decimal | `desimal("2.5")` | `2.5` |
| `teks(x)` | text | `teks(12)` | `"12"` |

```krc
# dialek: sungai-penuh
bniakan bulangan_buliak("42") + 1
bniakan bulangan_buliak(3.7)
bniakan desimal("2.5") * 2
bniakan teks(12) + "!"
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
# dialek: sungai-penuh
adot umur = bulangan_buliak(tamokkan())
bniakan umur
```

```hasil
Kesalahan: Idiak isea ngubiah "dua puluh" jadi bulangan_buliak
```

In [Lesson 12](12-errors.md) you will learn to handle errors like this gracefully.

## Example: a small calculator

```krc masukan=8|5
# dialek: sungai-penuh
bniakan "Bilangan pertama?"
adot a = bulangan_buliak(tamokkan())
bniakan "Bilangan kedua?"
adot b = bulangan_buliak(tamokkan())
bniakan a + " + " + b + " = " + (a + b)
bniakan a + " * " + b + " = " + (a * b)
```

```hasil
Bilangan pertama?
Bilangan kedua?
8 + 5 = 13
8 * 5 = 40
```

## Summary

- `tamokkan()` reads one line as text.
- `bulangan_buliak`, `desimal` and `teks` convert between kinds.
- Convert input before calculating with it.

## Exercises

1. Ask for a name and a city, then print: `Budi tinggal di Sungai Penuh` ("lives in").
2. Ask for two numbers and print their average.
3. Ask for the length of a square's side and print its area.

Answers: [answers.md](answers.md#lesson-4). Continue to [Lesson 5](05-decisions.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
