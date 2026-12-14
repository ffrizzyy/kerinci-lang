# Lesson 2: Barang, a place to keep values

Programs often need to remember things. For that we create a **barang** (a variable): a named container that holds a value.

```krc
# dialek: rawang
mendeklerasikan_ubeh umur = 20
nyitek umur
```

```hasil
20
```

The word `mendeklerasikan_ubeh` creates a new container named `umur` ("age") and fills it with `20`.

## Changing the contents

Once created, the contents of a barang may be replaced. Write just its name, without `mendeklerasikan_ubeh`.

```krc
# dialek: rawang
mendeklerasikan_ubeh umur = 20
umur = 21
nyitek umur
umur = umur + 1
nyitek umur
```

```hasil
21
22
```

The line `umur = umur + 1` means: take the contents of `umur`, add 1, and store the result back in `umur`.

## A barang that does not change: `mendeklerasikan_konstanta`

If the value must never change, use `mendeklerasikan_konstanta`.

```krc
# dialek: rawang
mendeklerasikan_konstanta pi = 3.14
nyitek pi
```

```hasil
3.14
```

Trying to change it causes an error:

```krc-error
# dialek: rawang
mendeklerasikan_konstanta pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' adaleh konstanta ('mendeklerasikan_konstanta') dan idok bise diubeh
```

## Rules for names

- A name may contain letters, digits and `_`, but must not start with a digit.
- Upper and lower case are different: `Umur` and `umur` are two different barang.
- A name cannot be the same as a special word such as `kalew` or `bape_lamiw`.
- Choose names that describe the contents: `umur_budi` is clearer than `x`.

A barang must be created before it is used:

```krc-error
# dialek: rawang
nyitek jumlah
```

```hasil
Kesalahan: Siduik ado namiu jumlah
```

## Kinds of values

Every value has a kind. The function `tipe` tells you which.

| Example | Kind | Meaning |
|---|---|---|
| `42` | `bilange_bulauk` | whole number |
| `3.5` | `bilange_decimal` | decimal number |
| `"halo"` | `teks` | text |
| `[1, 2]` | `daftar` | an ordered collection (Lesson 7) |
| `{"a": 1}` | `kamus` | a collection of pairs (Lesson 9) |
| `betoi`, `salauh` | `betoi_salauh` | true or false |
| `kusau` | `kusau` | no value |

```krc
# dialek: rawang
nyitek tipe(42)
nyitek tipe(3.5)
nyitek tipe("halo")
nyitek tipe([1, 2])
nyitek tipe({"a": 1})
nyitek tipe(betoi)
nyitek tipe(kusau)
```

```hasil
bilange_bulauk
bilange_decimal
teks
daftar
kamus
betoi_salauh
kusau
```

`betoi` and `salauh` are the values true and false. `kusau` means "nothing in it".

> Note: the kind name for `betoi` and `salauh` is currently `betoi_salauh`, a temporary English word, until Kerinci speakers contribute the right word.

## Summary

- `mendeklerasikan_ubeh name = value` creates a barang; `name = value` changes it.
- `mendeklerasikan_konstanta` is for values that must not change.
- `tipe(x)` names the kind of a value.

## Exercises

1. Create the barang `nama` and `kota`, then print both.
2. Create a barang `saldo` (balance) with the value 100, add 50, then print it.
3. What kinds are the values `"42"` and `42`? Prove it with `tipe`.

Answers: [answers.md](answers.md#lesson-2). Continue to [Lesson 3](03-arithmetic.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
