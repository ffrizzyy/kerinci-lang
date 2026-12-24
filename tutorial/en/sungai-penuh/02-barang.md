# Lesson 2: Barang, a place to keep values

Programs often need to remember things. For that we create a **barang** (a variable): a named container that holds a value.

```krc
# dialek: sungai-penuh
adot umur = 20
bniakan umur
```

```hasil
20
```

The word `adot` creates a new container named `umur` ("age") and fills it with `20`.

## Changing the contents

Once created, the contents of a barang may be replaced. Write just its name, without `adot`.

```krc
# dialek: sungai-penuh
adot umur = 20
umur = 21
bniakan umur
umur = umur + 1
bniakan umur
```

```hasil
21
22
```

The line `umur = umur + 1` means: take the contents of `umur`, add 1, and store the result back in `umur`.

## A barang that does not change: `adot_konstanta`

If the value must never change, use `adot_konstanta`.

```krc
# dialek: sungai-penuh
adot_konstanta pi = 3.14
bniakan pi
```

```hasil
3.14
```

Trying to change it causes an error:

```krc-error
# dialek: sungai-penuh
adot_konstanta pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' adalah konstanta ('adot_konstanta') dan idak isea di ubiah
```

## Rules for names

- A name may contain letters, digits and `_`, but must not start with a digit.
- Upper and lower case are different: `Umur` and `umur` are two different barang.
- A name cannot be the same as a special word such as `kalo` or `salamo`.
- Choose names that describe the contents: `umur_budi` is clearer than `x`.

A barang must be created before it is used:

```krc-error
# dialek: sungai-penuh
bniakan jumlah
```

```hasil
Kesalahan: Namo long didefinisikan: jumlah
```

## Kinds of values

Every value has a kind. The function `ntuk` tells you which.

| Example | Kind | Meaning |
|---|---|---|
| `42` | `bilangan_buliak` | whole number |
| `3.5` | `bilangan_desimal` | decimal number |
| `"halo"` | `tulih` | text |
| `[1, 2]` | `daftar` | an ordered collection (Lesson 7) |
| `{"a": 1}` | `kamus` | a collection of pairs (Lesson 9) |
| `bnia`, `salah` | `piki` | true or false |
| `kuso` | `kuso` | no value |

```krc
# dialek: sungai-penuh
bniakan ntuk(42)
bniakan ntuk(3.5)
bniakan ntuk("halo")
bniakan ntuk([1, 2])
bniakan ntuk({"a": 1})
bniakan ntuk(bnia)
bniakan ntuk(kuso)
```

```hasil
bilangan_buliak
bilangan_desimal
tulih
daftar
kamus
piki
kuso
```

`bnia` and `salah` are the values true and false. `kuso` means "nothing in it".

> Note: the kind name for `bnia` and `salah` is currently `piki`, a temporary English word, until Kerinci speakers contribute the right word.

## Summary

- `adot name = value` creates a barang; `name = value` changes it.
- `adot_konstanta` is for values that must not change.
- `ntuk(x)` names the kind of a value.

## Exercises

1. Create the barang `nama` and `kota`, then print both.
2. Create a barang `saldo` (balance) with the value 100, add 50, then print it.
3. What kinds are the values `"42"` and `42`? Prove it with `ntuk`.

Answers: [answers.md](answers.md#lesson-2). Continue to [Lesson 3](03-arithmetic.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
