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
# dialek: sungai-penuh
bniakan 7 + 3
bniakan 7 - 3
bniakan 7 * 3
bniakan 7 / 2
bniakan 7 % 3
bniakan 8 / 2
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
# dialek: sungai-penuh
bniakan 2 + 3 * 4
bniakan (2 + 3) * 4
bniakan 10 - 2 - 3
```

```hasil
14
20
5
```

## Calculating with barang

```krc
# dialek: sungai-penuh
adot harga = 15000
adot jumlah = 3
adot total = harga * jumlah
bniakan "Total: " + total
```

```hasil
Total: 45000
```

## Joining text

The `+` sign also joins text. If one side is text, the other side is automatically turned into text.

```krc
# dialek: sungai-penuh
adot depan = "Budi"
adot belakang = "Santoso"
bniakan depan + " " + belakang
bniakan "Umur: " + 20
bniakan "Benar? " + bnia
```

```hasil
Budi Santoso
Umur: 20
Benar? bnia
```

Be careful: the order matters. If both sides are numbers, `+` adds them instead of joining.

```krc
# dialek: sungai-penuh
bniakan 1 + 2 + "a"
bniakan "a" + 1 + 2
```

```hasil
3a
a12
```

`panjan` counts the letters in a text:

```krc
# dialek: sungai-penuh
bniakan panjan("kerinci")
```

```hasil
7
```

## Arithmetic functions

Every operator also has a Kerinci word as a function: `tamboh`, `kurang`, `kali` and `bagi`. The results are the same as with the operators.

```krc
# dialek: sungai-penuh
bniakan tamboh(2, 3)
bniakan kurang(10, 4)
bniakan kali(6, 7)
bniakan bagi(9, 2)
```

```hasil
5
6
42
4.5
```

## Errors: dividing by zero, mismatched kinds

```krc-error
# dialek: sungai-penuh
bniakan 10 / 0
```

```hasil
Kesalahan: Dibagi dengan nol
```

```krc-error
# dialek: sungai-penuh
bniakan "a" - 1
```

```hasil
Kesalahan: Operator ''-'' idiak isea dipake ke "a" dan 1
```

## Summary

- `+ - * / %` for calculating; parentheses control the order.
- `+` joins text when one side is text.
- `panjan(text)` counts letters.
- `tamboh`, `kurang`, `kali`, `bagi` are the function versions.

## Exercises

1. Calculate the area of a rectangle 12 by 5 and print: `Luas: 60` ("luas" means area).
2. What is the remainder of 100 divided by 7?
3. Convert 30 degrees Celsius to Fahrenheit with the formula `C * 9 / 5 + 32`.

Answers: [answers.md](answers.md#lesson-3). Continue to [Lesson 4](04-asking-the-user.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
