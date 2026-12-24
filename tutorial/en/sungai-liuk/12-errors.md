# Lesson 12: Handling errors

Programs can run into errors beyond our control: the user types "abc" when a number was asked for, a file is missing, a divisor is zero. Without handling, the program simply stops. With `cubeo` and `kecuali` you can prepare a backup plan.

## `cubeo` and `kecuali`

`cubeo` means "try", and `kecuali` means "catch". The body of `cubeo { }` is tried. If there is an error, the rest of it is skipped and `kecuali { }` runs. The error message is kept in a barang that you name.

```krc
# dialek: sungai-liuk
cubeo {
    cetak 10 / 0
    cetak "tidak sampai sini"
} kecuali pesan {
    cetak "Terjadi kesalahan: " + pesan
}
cetak "Program tetap lanjut"
```

```hasil
Terjadi kesalahan: Pembagian dengu nol
Program tetap lanjut
```

If there is no error, `kecuali` is skipped:

```krc
# dialek: sungai-liuk
cubeo {
    cetak "semuanya baik"
} kecuali pesan {
    cetak "tidak akan tercetak"
}
```

```hasil
semuanya baik
```

The message name may be left out if you do not need it: `kecuali { ... }`. But `kecuali` is required after `cubeo`:

```krc-error
# dialek: sungai-liuk
cubeo {
    cetak 1
}
```

```hasil
Kesalahan: Baris 2: Blok 'cubeo' harus ngikum 'kecuali' dengu blok penanganan
```

## Asking again after wrong input

```krc masukan=abc|dua|25
# dialek: sungai-liuk
jeloehkan_variable umur = kusaw
selamu umur samu_dengu kusaw {
    cetak "Berapa umurmu?"
    cubeo {
        umur = bilangan_buloik(masukan())
    } kecuali {
        cetak "Itu bukan bilangan, coba lagi."
    }
}
cetak "Umurmu " + umur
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
# dialek: sungai-liuk
jeloeh ke_bilangan(nilai_teks) {
    cubeo {
        baloik bilangan_buloik(nilai_teks)
    } kecuali {
        baloik kusaw
    }
}

cetak ke_bilangan("42")
cetak ke_bilangan("abc")
```

```hasil
42
kusaw
```

`baloik`, `sudeah` and `lanjut` work normally inside `cubeo`.

## A file that might not exist

```krc
# dialek: sungai-liuk
jeloehkan_variable isi_berkas = ""
cubeo {
    isi_berkas = bacew("tidak-ada.txt")
} kecuali {
    isi_berkas = "(berkas belum ada)"
}
cetak isi_berkas
```

```hasil
(berkas belum ada)
```

## `muncul`: making your own error

`muncul` means "raise": it signals an error with a message of your own. This is useful inside functions to reject values that make no sense.

```krc
# dialek: sungai-liuk
jeloeh bagi_aman(a, b) {
    kalu b samu_dengu 0 { muncul "pembagi tidak boleh nol" }
    baloik a / b
}

cubeo {
    cetak bagi_aman(10, 2)
    cetak bagi_aman(1, 0)
    cetak "tidak sampai sini"
} kecuali pesan {
    cetak "Gagal: " + pesan
}
```

```hasil
5
Gagal: pembagi tidak boleh nol
```

If no `kecuali` catches it, the error stops the program, with your message as the explanation:

```krc-error
# dialek: sungai-liuk
cetak "Mulai"
muncul "Aduh, ada yang salah"
cetak "Tidak dicetak"
```

```hasil
Mulai
Kesalahan: Aduh, ada yang salah
```

## Catching and passing on

Inside `kecuali`, you may `muncul` again to pass the error on to an outer catcher.

```krc
# dialek: sungai-liuk
cubeo {
    cubeo {
        muncul "kesalahan dalam"
    } kecuali pesan {
        cetak "Ditangkap di dalam: " + pesan
        muncul "dikirim ulang: " + pesan
    }
} kecuali pesan {
    cetak "Ditangkap di luar: " + pesan
}
```

```hasil
Ditangkap di dalam: kesalahan dalam
Ditangkap di luar: dikirim ulang: kesalahan dalam
```

## What can and cannot be caught

- Can be caught: every error that happens while the program runs (division by zero, a missing file, a missing map key, a failed conversion, `muncul`, recursion that is too deep).
- Cannot be caught: mistakes in how the program is written (for example an unclosed parenthesis), because then the program never starts running.

## Summary

- `cubeo { ... } kecuali message { ... }` tries, then catches.
- `muncul "message"` raises an error.
- The body of `kecuali` may `muncul` again.

## Exercises

1. Divide two numbers and print "tidak bisa dibagi nol" (cannot divide by zero) when the divisor is 0.
2. Make a function `periksa_umur(umur)` ("check age") that raises an error when the age is negative.
3. Read a file that might not exist and print "kosong" (empty) if it does not.

Answers: [answers.md](answers.md#lesson-12). Continue to [Lesson 13](13-project.md).

---
*Generated from the Siulak lesson. Code and inline code use Sungai Liuk
(status: approved).*
