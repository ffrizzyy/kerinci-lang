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
# dialek: sungai-liuk
cetak 7 + 3
cetak 7 - 3
cetak 7 * 3
cetak 7 / 2
cetak 7 % 3
cetak 8 / 2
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
# dialek: sungai-liuk
cetak 2 + 3 * 4
cetak (2 + 3) * 4
cetak 10 - 2 - 3
```

```hasil
14
20
5
```

## Calculating with barang

```krc
# dialek: sungai-liuk
jeloehkan_variable harga = 15000
jeloehkan_variable jumlah = 3
jeloehkan_variable total = harga * jumlah
cetak "Total: " + total
```

```hasil
Total: 45000
```

## Joining text

The `+` sign also joins text. If one side is text, the other side is automatically turned into text.

```krc
# dialek: sungai-liuk
jeloehkan_variable depan = "Budi"
jeloehkan_variable belakang = "Santoso"
cetak depan + " " + belakang
cetak "Umur: " + 20
cetak "Benar? " + betew
```

```hasil
Budi Santoso
Umur: 20
Benar? betew
```

Be careful: the order matters. If both sides are numbers, `+` adds them instead of joining.

```krc
# dialek: sungai-liuk
cetak 1 + 2 + "a"
cetak "a" + 1 + 2
```

```hasil
3a
a12
```

`panjong` counts the letters in a text:

```krc
# dialek: sungai-liuk
cetak panjong("kerinci")
```

```hasil
7
```

## Arithmetic functions

Every operator also has a Kerinci word as a function: `tambah`, `kuhang`, `kali` and `bagi`. The results are the same as with the operators.

```krc
# dialek: sungai-liuk
cetak tambah(2, 3)
cetak kuhang(10, 4)
cetak kali(6, 7)
cetak bagi(9, 2)
```

```hasil
5
6
42
4.5
```

## Errors: dividing by zero, mismatched kinds

```krc-error
# dialek: sungai-liuk
cetak 10 / 0
```

```hasil
Kesalahan: Pembagian dengu nol
```

```krc-error
# dialek: sungai-liuk
cetak "a" - 1
```

```hasil
Kesalahan: Operator ''-'' ideak bisa dipaki dengu "a" dengu 1
```

## Summary

- `+ - * / %` for calculating; parentheses control the order.
- `+` joins text when one side is text.
- `panjong(text)` counts letters.
- `tambah`, `kuhang`, `kali`, `bagi` are the function versions.

## Exercises

1. Calculate the area of a rectangle 12 by 5 and print: `Luas: 60` ("luas" means area).
2. What is the remainder of 100 divided by 7?
3. Convert 30 degrees Celsius to Fahrenheit with the formula `C * 9 / 5 + 32`.

Answers: [answers.md](answers.md#lesson-3). Continue to [Lesson 4](04-asking-the-user.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
