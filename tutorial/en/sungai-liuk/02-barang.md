# Lesson 2: Barang, a place to keep values

Programs often need to remember things. For that we create a **barang** (a variable): a named container that holds a value.

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 20
cetak umur
```

```hasil
20
```

The word `jeloehkan_variable` creates a new container named `umur` ("age") and fills it with `20`.

## Changing the contents

Once created, the contents of a barang may be replaced. Write just its name, without `jeloehkan_variable`.

```krc
# dialek: sungai-liuk
jeloehkan_variable umur = 20
umur = 21
cetak umur
umur = umur + 1
cetak umur
```

```hasil
21
22
```

The line `umur = umur + 1` means: take the contents of `umur`, add 1, and store the result back in `umur`.

## A barang that does not change: `jeloehkan_konstan`

If the value must never change, use `jeloehkan_konstan`.

```krc
# dialek: sungai-liuk
jeloehkan_konstan pi = 3.14
cetak pi
```

```hasil
3.14
```

Trying to change it causes an error:

```krc-error
# dialek: sungai-liuk
jeloehkan_konstan pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' adalah konstanta ('jeloehkan_konstan'), dan tidak pandai diubah
```

## Rules for names

- A name may contain letters, digits and `_`, but must not start with a digit.
- Upper and lower case are different: `Umur` and `umur` are two different barang.
- A name cannot be the same as a special word such as `kalu` or `selamu`.
- Choose names that describe the contents: `umur_budi` is clearer than `x`.

A barang must be created before it is used:

```krc-error
# dialek: sungai-liuk
cetak jumlah
```

```hasil
Kesalahan: Namu lau dijeloahkan: jumlah
```

## Kinds of values

Every value has a kind. The function `tipe` tells you which.

| Example | Kind | Meaning |
|---|---|---|
| `42` | `bilangan_buloik` | whole number |
| `3.5` | `bilangan_desimal` | decimal number |
| `"halo"` | `katu` | text |
| `[1, 2]` | `daftar` | an ordered collection (Lesson 7) |
| `{"a": 1}` | `kamus` | a collection of pairs (Lesson 9) |
| `betew`, `saloah` | `boolean` | true or false |
| `kusaw` | `kusaw` | no value |

```krc
# dialek: sungai-liuk
cetak tipe(42)
cetak tipe(3.5)
cetak tipe("halo")
cetak tipe([1, 2])
cetak tipe({"a": 1})
cetak tipe(betew)
cetak tipe(kusaw)
```

```hasil
bilangan_buloik
bilangan_desimal
katu
daftar
kamus
boolean
kusaw
```

`betew` and `saloah` are the values true and false. `kusaw` means "nothing in it".

> Note: the kind name for `betew` and `saloah` is currently `boolean`, a temporary English word, until Kerinci speakers contribute the right word.

## Summary

- `jeloehkan_variable name = value` creates a barang; `name = value` changes it.
- `jeloehkan_konstan` is for values that must not change.
- `tipe(x)` names the kind of a value.

## Exercises

1. Create the barang `nama` and `kota`, then print both.
2. Create a barang `saldo` (balance) with the value 100, add 50, then print it.
3. What kinds are the values `"42"` and `42`? Prove it with `tipe`.

Answers: [answers.md](answers.md#lesson-2). Continue to [Lesson 3](03-arithmetic.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
