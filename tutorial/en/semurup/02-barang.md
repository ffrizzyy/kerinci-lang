# Lesson 2: Barang, a place to keep values

Programs often need to remember things. For that we create a **barang** (a variable): a named container that holds a value.

```krc
# dialek: semurup
netapka_variabel umur = 20
citak umur
```

```hasil
20
```

The word `netapka_variabel` creates a new container named `umur` ("age") and fills it with `20`.

## Changing the contents

Once created, the contents of a barang may be replaced. Write just its name, without `netapka_variabel`.

```krc
# dialek: semurup
netapka_variabel umur = 20
umur = 21
citak umur
umur = umur + 1
citak umur
```

```hasil
21
22
```

The line `umur = umur + 1` means: take the contents of `umur`, add 1, and store the result back in `umur`.

## A barang that does not change: `netapka_nilai_konstan`

If the value must never change, use `netapka_nilai_konstan`.

```krc
# dialek: semurup
netapka_nilai_konstan pi = 3.14
citak pi
```

```hasil
3.14
```

Trying to change it causes an error:

```krc-error
# dialek: semurup
netapka_nilai_konstan pi = 3.14
pi = 3
```

```hasil
Kesalahan: 'pi' tu pasti ('netapka_nilai_konstan') dan dak bisa dituka
```

## Rules for names

- A name may contain letters, digits and `_`, but must not start with a digit.
- Upper and lower case are different: `Umur` and `umur` are two different barang.
- A name cannot be the same as a special word such as `kalu` or `selamu`.
- Choose names that describe the contents: `umur_budi` is clearer than `x`.

A barang must be created before it is used:

```krc-error
# dialek: semurup
citak jumlah
```

```hasil
Kesalahan: Gela lun didefinisi: jumlah
```

## Kinds of values

Every value has a kind. The function `mecom` tells you which.

| Example | Kind | Meaning |
|---|---|---|
| `42` | `bilangan_bulat` | whole number |
| `3.5` | `bilangan_bekoma` | decimal number |
| `"halo"` | `teks` | text |
| `[1, 2]` | `daftar` | an ordered collection (Lesson 7) |
| `{"a": 1}` | `kamus` | a collection of pairs (Lesson 9) |
| `betul`, `salah` | `logika` | true or false |
| `kosong` | `kosong` | no value |

```krc
# dialek: semurup
citak mecom(42)
citak mecom(3.5)
citak mecom("halo")
citak mecom([1, 2])
citak mecom({"a": 1})
citak mecom(betul)
citak mecom(kosong)
```

```hasil
bilangan_bulat
bilangan_bekoma
teks
daftar
kamus
logika
kosong
```

`betul` and `salah` are the values true and false. `kosong` means "nothing in it".

> Note: the kind name for `betul` and `salah` is currently `logika`, a temporary English word, until Kerinci speakers contribute the right word.

## Summary

- `netapka_variabel name = value` creates a barang; `name = value` changes it.
- `netapka_nilai_konstan` is for values that must not change.
- `mecom(x)` names the kind of a value.

## Exercises

1. Create the barang `nama` and `kota`, then print both.
2. Create a barang `saldo` (balance) with the value 100, add 50, then print it.
3. What kinds are the values `"42"` and `42`? Prove it with `mecom`.

Answers: [answers.md](answers.md#lesson-2). Continue to [Lesson 3](03-arithmetic.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
