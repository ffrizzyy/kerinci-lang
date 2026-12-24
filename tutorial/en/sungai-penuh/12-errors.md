# Lesson 12: Handling errors

Programs can run into errors beyond our control: the user types "abc" when a number was asked for, a file is missing, a divisor is zero. Without handling, the program simply stops. With `cubo` and `tangkak` you can prepare a backup plan.

## `cubo` and `tangkak`

`cubo` means "try", and `tangkak` means "catch". The body of `cubo { }` is tried. If there is an error, the rest of it is skipped and `tangkak { }` runs. The error message is kept in a barang that you name.

```krc
# dialek: sungai-penuh
cubo {
    bniakan 10 / 0
    bniakan "tidak sampai sini"
} tangkak pesan {
    bniakan "Terjadi kesalahan: " + pesan
}
bniakan "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Dibagi dengan nol
Program tetap lanjut
```

If there is no error, `tangkak` is skipped:

```krc
# dialek: sungai-penuh
cubo {
    bniakan "semuanya baik"
} tangkak pesan {
    bniakan "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

The message name may be left out if you do not need it: `tangkak { ... }`. But `tangkak` is required after `cubo`:

```krc-error
# dialek: sungai-penuh
cubo {
    bniakan 1
}
```

```hasil
Kesalahan: Barih 2: Blok 'cubo' harus samo 'tangkak' dan blok penanganan
```

## Asking again after wrong input

```krc masukan=abc|dua|25
# dialek: sungai-penuh
adot umur = kuso
salamo umur samang_ntuk kuso {
    bniakan "Berapa umurmu?"
    cubo {
        umur = bulangan_buliak(tamokkan())
    } tangkak {
        bniakan "Itu bukan bilangan, coba lagi."
    }
}
bniakan "Umurmu " + umur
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
# dialek: sungai-penuh
arti ke_bilangan(nilai_teks) {
    cubo {
        balikkan bulangan_buliak(nilai_teks)
    } tangkak {
        balikkan kuso
    }
}

bniakan ke_bilangan("42")
bniakan ke_bilangan("abc")
```

```hasil
42
kuso
```

`balikkan`, `ntai` and `lanjauk` work normally inside `cubo`.

## A file that might not exist

```krc
# dialek: sungai-penuh
adot isi_berkas = ""
cubo {
    isi_berkas = baco("tidak-ada.txt")
} tangkak {
    isi_berkas = "(berkas belum ada)"
}
bniakan isi_berkas
```

```hasil
(berkas belum ada)
```

## `imbehkan`: making your own error

`imbehkan` means "raise": it signals an error with a message of your own. This is useful inside functions to reject values that make no sense.

```krc
# dialek: sungai-penuh
arti bagi_aman(a, b) {
    kalo b samang_ntuk 0 { imbehkan "pembagi tidak boleh nol" }
    balikkan a / b
}

cubo {
    bniakan bagi_aman(10, 2)
    bniakan bagi_aman(1, 0)
    bniakan "tidak sampai sini"
} tangkak pesan {
    bniakan "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

If no `tangkak` catches it, the error stops the program, with your message as the explanation:

```krc-error
# dialek: sungai-penuh
bniakan "Mulai"
imbehkan "Aduh, ada yang salah"
bniakan "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Catching and passing on

Inside `tangkak`, you may `imbehkan` again to pass the error on to an outer catcher.

```krc
# dialek: sungai-penuh
cubo {
    cubo {
        imbehkan "kesalahan dalam"
    } tangkak pesan {
        bniakan "Ditangkap di dalam: " + pesan
        imbehkan "dikirim ulang: " + pesan
    }
} tangkak pesan {
    bniakan "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## What can and cannot be caught

- Can be caught: every error that happens while the program runs (division by zero, a missing file, a missing map key, a failed conversion, `imbehkan`, recursion that is too deep).
- Cannot be caught: mistakes in how the program is written (for example an unclosed parenthesis), because then the program never starts running.

## Summary

- `cubo { ... } tangkak message { ... }` tries, then catches.
- `imbehkan "message"` raises an error.
- The body of `tangkak` may `imbehkan` again.

## Exercises

1. Divide two numbers and print "tidak bisa dibagi nol" (cannot divide by zero) when the divisor is 0.
2. Make a function `periksa_umur(umur)` ("check age") that raises an error when the age is negative.
3. Read a file that might not exist and print "kosong" (empty) if it does not.

Answers: [answers.md](answers.md#lesson-12). Continue to [Lesson 13](13-project.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Penuh
(status: approved).*
