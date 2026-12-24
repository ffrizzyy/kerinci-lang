# Lesson 12: Handling errors

Programs can run into errors beyond our control: the user types "abc" when a number was asked for, a file is missing, a divisor is zero. Without handling, the program simply stops. With `cube` and `selaing` you can prepare a backup plan.

## `cube` and `selaing`

`cube` means "try", and `selaing` means "catch". The body of `cube { }` is tried. If there is an error, the rest of it is skipped and `selaing { }` runs. The error message is kept in a barang that you name.

```krc
# dialek: rawang
cube {
    nyitek 10 / 0
    nyitek "tidak sampai sini"
} selaing pesan {
    nyitek "Terjadi kesalahan: " + pesan
}
nyitek "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Baguy jangi nol
Program tetap lanjut
```

If there is no error, `selaing` is skipped:

```krc
# dialek: rawang
cube {
    nyitek "semuanya baik"
} selaing pesan {
    nyitek "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

The message name may be left out if you do not need it: `selaing { ... }`. But `selaing` is required after `cube`:

```krc-error
# dialek: rawang
cube {
    nyitek 1
}
```

```hasil
Kesalahan: Baris 2: blok 'cube' harus di tuhang 'selaing' dan blok penanganan
```

## Asking again after wrong input

```krc masukan=abc|dua|25
# dialek: rawang
mendeklerasikan_ubeh umur = kusau
bape_lamiw umur samiw_janggi kusau {
    nyitek "Berapa umurmu?"
    cube {
        umur = bilange_bulauk(tamek())
    } selaing {
        nyitek "Itu bukan bilangan, coba lagi."
    }
}
nyitek "Umurmu " + umur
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
# dialek: rawang
artui ke_bilangan(nilai_teks) {
    cube {
        bageuh_baluik bilange_bulauk(nilai_teks)
    } selaing {
        bageuh_baluik kusau
    }
}

nyitek ke_bilangan("42")
nyitek ke_bilangan("abc")
```

```hasil
42
kusau
```

`bageuh_baluik`, `nto` and `terauh` work normally inside `cube`.

## A file that might not exist

```krc
# dialek: rawang
mendeklerasikan_ubeh isi_berkas = ""
cube {
    isi_berkas = baco("tidak-ada.txt")
} selaing {
    isi_berkas = "(berkas belum ada)"
}
nyitek isi_berkas
```

```hasil
(berkas belum ada)
```

## `tuok`: making your own error

`tuok` means "raise": it signals an error with a message of your own. This is useful inside functions to reject values that make no sense.

```krc
# dialek: rawang
artui bagi_aman(a, b) {
    kalew b samiw_janggi 0 { tuok "pembagi tidak boleh nol" }
    bageuh_baluik a / b
}

cube {
    nyitek bagi_aman(10, 2)
    nyitek bagi_aman(1, 0)
    nyitek "tidak sampai sini"
} selaing pesan {
    nyitek "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

If no `selaing` catches it, the error stops the program, with your message as the explanation:

```krc-error
# dialek: rawang
nyitek "Mulai"
tuok "Aduh, ada yang salah"
nyitek "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Catching and passing on

Inside `selaing`, you may `tuok` again to pass the error on to an outer catcher.

```krc
# dialek: rawang
cube {
    cube {
        tuok "kesalahan dalam"
    } selaing pesan {
        nyitek "Ditangkap di dalam: " + pesan
        tuok "dikirim ulang: " + pesan
    }
} selaing pesan {
    nyitek "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## What can and cannot be caught

- Can be caught: every error that happens while the program runs (division by zero, a missing file, a missing map key, a failed conversion, `tuok`, recursion that is too deep).
- Cannot be caught: mistakes in how the program is written (for example an unclosed parenthesis), because then the program never starts running.

## Summary

- `cube { ... } selaing message { ... }` tries, then catches.
- `tuok "message"` raises an error.
- The body of `selaing` may `tuok` again.

## Exercises

1. Divide two numbers and print "tidak bisa dibagi nol" (cannot divide by zero) when the divisor is 0.
2. Make a function `periksa_umur(umur)` ("check age") that raises an error when the age is negative.
3. Read a file that might not exist and print "kosong" (empty) if it does not.

Answers: [answers.md](answers.md#lesson-12). Continue to [Lesson 13](13-project.md).

---
*Generated from the Siulak lesson. Code and inline code use Rawang
(status: approved).*
