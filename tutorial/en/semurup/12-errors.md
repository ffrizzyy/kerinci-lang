# Lesson 12: Handling errors

Programs can run into errors beyond our control: the user types "abc" when a number was asked for, a file is missing, a divisor is zero. Without handling, the program simply stops. With `cubo` and `kecuali` you can prepare a backup plan.

## `cubo` and `kecuali`

`cubo` means "try", and `kecuali` means "catch". The body of `cubo { }` is tried. If there is an error, the rest of it is skipped and `kecuali { }` runs. The error message is kept in a barang that you name.

```krc
# dialek: semurup
cubo {
    citak 10 / 0
    citak "tidak sampai sini"
} kecuali pesan {
    citak "Terjadi kesalahan: " + pesan
}
citak "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Pembagian nge nol
Program tetap lanjut
```

If there is no error, `kecuali` is skipped:

```krc
# dialek: semurup
cubo {
    citak "semuanya baik"
} kecuali pesan {
    citak "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

The message name may be left out if you do not need it: `kecuali { ... }`. But `kecuali` is required after `cubo`:

```krc-error
# dialek: semurup
cubo {
    citak 1
}
```

```hasil
Kesalahan: Barih 2: Blok 'cubo' harus dituhut 'kecuali' dan blok penanganan
```

## Asking again after wrong input

```krc masukan=abc|dua|25
# dialek: semurup
netapka_variabel umur = kosong
selamu umur samu_nge kosong {
    citak "Berapa umurmu?"
    cubo {
        umur = bilangan_bulat(masukka())
    } kecuali {
        citak "Itu bukan bilangan, coba lagi."
    }
}
citak "Umurmu " + umur
```

```hasil
Berapa umurmu?
Itu bukan bilangan, coba lagi.
Berapa umurmu?
Itu bukan bilangan, coba lagi.
Berapa umurmu?
Umurmu 25
```

## Giving a fallback value

```krc
# dialek: semurup
jlehka ke_bilangan(nilai_teks) {
    cubo {
        balikka bilangan_bulat(nilai_teks)
    } kecuali {
        balikka kosong
    }
}

citak ke_bilangan("42")
citak ke_bilangan("abc")
```

```hasil
42
kosong
```

`balikka`, `benti` and `lanjutka` work normally inside `cubo`.

## A file that might not exist

```krc
# dialek: semurup
netapka_variabel isi_berkas = ""
cubo {
    isi_berkas = baco("tidak-ada.txt")
} kecuali {
    isi_berkas = "(berkas belum ada)"
}
citak isi_berkas
```

```hasil
(berkas belum ada)
```

## `angkatka`: making your own error

`angkatka` means "raise": it signals an error with a message of your own. This is useful inside functions to reject values that make no sense.

```krc
# dialek: semurup
jlehka bagi_aman(a, b) {
    kalu b samu_nge 0 { angkatka "pembagi tidak boleh nol" }
    balikka a / b
}

cubo {
    citak bagi_aman(10, 2)
    citak bagi_aman(1, 0)
    citak "tidak sampai sini"
} kecuali pesan {
    citak "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

If no `kecuali` catches it, the error stops the program, with your message as the explanation:

```krc-error
# dialek: semurup
citak "Mulai"
angkatka "Aduh, ada yang salah"
citak "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Catching and passing on

Inside `kecuali`, you may `angkatka` again to pass the error on to an outer catcher.

```krc
# dialek: semurup
cubo {
    cubo {
        angkatka "kesalahan dalam"
    } kecuali pesan {
        citak "Ditangkap di dalam: " + pesan
        angkatka "dikirim ulang: " + pesan
    }
} kecuali pesan {
    citak "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## What can and cannot be caught

- Can be caught: every error that happens while the program runs (division by zero, a missing file, a missing map key, a failed conversion, `angkatka`, recursion that is too deep).
- Cannot be caught: mistakes in how the program is written (for example an unclosed parenthesis), because then the program never starts running.

## Summary

- `cubo { ... } kecuali message { ... }` tries, then catches.
- `angkatka "message"` raises an error.
- The body of `kecuali` may `angkatka` again.

## Exercises

1. Divide two numbers and print "tidak bisa dibagi nol" (cannot divide by zero) when the divisor is 0.
2. Make a function `periksa_umur(umur)` ("check age") that raises an error when the age is negative.
3. Read a file that might not exist and print "kosong" (empty) if it does not.

Answers: [answers.md](answers.md#lesson-12). Continue to [Lesson 13](13-project.md).

---
*Generated from the Siulak lesson. Code and inline code use Semurup
(status: approved).*
