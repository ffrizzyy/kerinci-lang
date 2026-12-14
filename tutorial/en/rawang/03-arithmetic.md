# Lesson 3: Arithmetic and joining text

## Arithmetic operators

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | add | `7 + 3` | `10` |
| `-` | subtract | `7 - 3` | `4` |
| `*` | multiply | `7 * 3` | `21` |
| `/` | divide | `7 / 2` | `3.5` |
| `%` | remainder | `7 % 3` | `1` |

```krc
# dialek: rawang
nyitek 7 + 3
nyitek 7 - 3
nyitek 7 * 3
nyitek 7 / 2
nyitek 7 % 3
nyitek 8 / 2
```

```hasil
10
4
21
3.5
1
4
```

A division that comes out even gives a whole number (`8 / 2` is `4`). Otherwise the result is a decimal.

## Order of calculation

Multiply, divide and remainder are done before add and subtract. Parentheses `( )` change the order.

```krc
# dialek: rawang
nyitek 2 + 3 * 4
nyitek (2 + 3) * 4
nyitek 10 - 2 - 3
```

```hasil
14
20
5
```

## Calculating with barang

```krc
# dialek: rawang
mendeklerasikan_ubeh harga = 15000
mendeklerasikan_ubeh jumlah = 3
mendeklerasikan_ubeh total = harga * jumlah
nyitek "Total: " + total
```

```hasil
Total: 45000
```

## Joining text

The `+` sign also joins text. If one side is text, the other side is automatically turned into text.

```krc
# dialek: rawang
mendeklerasikan_ubeh depan = "Budi"
mendeklerasikan_ubeh belakang = "Santoso"
nyitek depan + " " + belakang
nyitek "Umur: " + 20
nyitek "Benar? " + betoi
```

```hasil
Budi Santoso
Umur: 20
Benar? betoi
```

Be careful: the order matters. If both sides are numbers, `+` adds them instead of joining.

```krc
# dialek: rawang
nyitek 1 + 2 + "a"
nyitek "a" + 1 + 2
```

```hasil
3a
a12
```

`panjau` counts the letters in a text:

```krc
# dialek: rawang
nyitek panjau("kerinci")
```

```hasil
7
```

## Arithmetic functions

Every operator also has a Kerinci word as a function: `tambeh`, `kurang`, `kalui` and `bagui`. The results are the same as with the operators.

```krc
# dialek: rawang
nyitek tambeh(2, 3)
nyitek kurang(10, 4)
nyitek kalui(6, 7)
nyitek bagui(9, 2)
```

```hasil
5
6
42
4.5
```

## Errors: dividing by zero, mismatched kinds

```krc-error
# dialek: rawang
nyitek 10 / 0
```

```hasil
Kesalahan: Baguy jangi nol
```

```krc-error
# dialek: rawang
nyitek "a" - 1
```

```hasil
Kesalahan: Operator '-' idok bise dipake kok "a" janggi 1
```

## Summary

- `+ - * / %` for calculating; parentheses control the order.
- `+` joins text when one side is text.
- `panjau(text)` counts letters.
- `tambeh`, `kurang`, `kalui`, `bagui` are the function versions.

## Exercises

1. Calculate the area of a rectangle 12 by 5 and print: `Luas: 60` ("luas" means area).
2. What is the remainder of 100 divided by 7?
3. Convert 30 degrees Celsius to Fahrenheit with the formula `C * 9 / 5 + 32`.

Answers: [answers.md](answers.md#lesson-3). Continue to [Lesson 4](04-asking-the-user.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
