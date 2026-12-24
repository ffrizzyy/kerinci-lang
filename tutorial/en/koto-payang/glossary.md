# Glossary

This is the full glossary for **Koto Payang** (status: `approved`, revision 2), generated from `dialects/koto-payang.json` and `core/ids.json`. It lists every special word, comparison, built-in function, reserved word, type name, file mode, and all 68 error messages in the Koto Payang dialect. For the original Siulak reference, see the [Siulak glossary](../../glossary.md).

## Special words (cannot be used as variable names)

| Koto Payang | Meaning | Indonesian | Example |
|---|---|---|---|
| `netakka_variabel` | variable: a named container that stores a value | variabel: wadah bernama untuk menyimpan nilai | `netakka_variabel umur = 20` |
| `netakka_konstanta` | constant: a variable that cannot be changed | konstanta: barang yang tidak boleh diubah | `netakka_konstanta pi = 3.14` |
| `jeloehka` | function: define your own function | membuat fungsi | `jeloehka kuadrat(x) { baluikka x * x }` |
| `baluikka` | return: send a result back from a function | mengembalikan hasil dari fungsi | `baluikka x * x` |
| `kalu` | if | jika (percabangan) | `kalu x > 5 { ... }` |
| `nga_laen` | else; `nga_laen kalu` = else if | kalau tidak; `nga_laen kalu` = jika lainnya | `kalu x > 5 { ... } nga_laen { ... }` |
| `selamu` | while: repeat as long as a condition is true | perulangan selama syarat benar | `selamu i < 10 { ... }` |
| `ndik` | for: repeat for every item | perulangan untuk setiap anggota | `ndik x daling daftar { ... }` |
| `daling` | in (used with `ndik`) | dalam (dipakai bersama `ndik`) | `ndik x daling daftar { ... }` |
| `slese` | break: leave a loop immediately | menghentikan perulangan | `kalu i > 7 { slese }` |
| `lanjutka` | continue: skip to the next round of a loop | lompat ke putaran berikutnya | `kalu i % 2 samu_dinga 0 { lanjutka }` |
| `nytak` | print | mencetak nilai | `nytak "Halo"` |
| `masukka` | input: read what the user types (always text) | membaca masukan pengguna (selalu teks) | `netakka_variabel nama = masukka()` |
| `betiu` | true | benar | `netakka_variabel ok = betiu` |
| `salah` | false | salah | `netakka_variabel ok = salah` |
| `kusao` | null: no value | tidak ada nilai | `netakka_variabel x = kusao` |
| `nga` | and | dan | `kalu a > 1 nga b > 1 { ... }` |
| `atau` | or | atau | `kalu a > 1 atau b > 1 { ... }` |
| `iduak` | not | bukan | `kalu iduak ok { ... }` |
| `mulai` | begin a block, same as `{` | awal blok, sama dengan `{` | `kalu betiu mulai ... selesai` |
| `selesai` | end a block, same as `}` | akhir blok, sama dengan `}` | `kalu betiu mulai ... selesai` |
| `cocokka` | switch: choose one branch out of many | memilih satu cabang dari banyak | `cocokka hari { kalu 1 { ... } nga_laen { ... } }` |
| `impor` | import: load another program file | mengambil (memuat) berkas program lain | `impor "perkakas"` |
| `cubea` | try: run a block that might fail | mencoba blok yang mungkin gagal | `cubea { ... } kecuali pesan { ... }` |
| `kecuali` | catch: handle an error from `cubea` | menangani kesalahan dari `cubea` | `cubea { ... } kecuali pesan { ... }` |
| `timbaoka` | raise: signal an error with a message | memunculkan kesalahan dengan pesan | `timbaoka "pesan"` |

## Comparison words

Exactly the same as their symbols, and the two styles can be mixed.

| Koto Payang | Meaning | Indonesian | Symbol | Example |
|---|---|---|---|---|
| `samu_dinga` | equal to | sama dengan | `==` | `kalu a samu_dinga b { ... }` |
| `iduak_samu_dinga` | not equal to | tidak sama dengan | `!=` | `kalu a iduak_samu_dinga b { ... }` |
| `lebih_geduang_dari` | greater than | lebih besar dari | `>` | `kalu a lebih_geduang_dari b { ... }` |
| `lebih_nik_dari` | less than | lebih kecil dari | `<` | `kalu a lebih_nik_dari b { ... }` |
| `lebih_geduang_atau_samu_dinga` | greater than or equal to | lebih besar atau sama | `>=` | `kalu a lebih_geduang_atau_samu_dinga b { ... }` |
| `lebih_nik_atau_samu_dinga` | less than or equal to | lebih kecil atau sama | `<=` | `kalu a lebih_nik_atau_samu_dinga b { ... }` |

## Built-in functions

These are ordinary names, not special words, so you may create your own variable or function with the same name; yours is used in your program.

| Koto Payang | Meaning | Indonesian | Example |
|---|---|---|---|
| `daftar` | list: build a list from values | membuat daftar dari nilai-nilai | `daftar(1, 2, 3)` |
| `peta` | map / dictionary: build a map from pairs | membuat peta (kunci dan nilai) | `peta(["a", 1], ["b", 2])` |
| `panja` | length: number of items in a list or map, or letters in a text | jumlah anggota daftar, peta, atau huruf dalam teks | `panja("kerinci")` |
| `rentang` | range: a list of consecutive numbers | daftar bilangan berurutan | `rentang(1, 6)` |
| `tambahka` | append: add an item at the end of a list | menambah anggota di ujung daftar | `tambahka(daftar, "x")` |
| `meriksu` | contains: is it in the list, map (as a key), or text? | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | `meriksu(daftar, "x")` |
| `terurut` | sort: a sorted copy of a list | salinan daftar yang terurut | `terurut([3, 1, 2])` |
| `tebaluik` | reverse: a reversed copy of a list or text | salinan daftar atau teks yang terbalik | `tebaluik("abc")` |
| `pecah` | split: break a text into a list | memecah teks menjadi daftar | `pecah("a,b", ",")` |
| `basatau` | join: join a list into one text | menyatukan daftar menjadi teks | `basatau(["a", "b"], "-")` |
| `bilangan_buluak` | integer: convert to a whole number | mengubah menjadi bilangan bulat | `bilangan_buluak("42")` |
| `desimal` | decimal: convert to a decimal number | mengubah menjadi bilangan desimal | `desimal("2.5")` |
| `tulisan` | string: convert to text | mengubah menjadi teks | `tulisan(12)` |
| `tipe` | type: name the type of a value | menyebut jenis nilai | `tipe("a")` |
| `tambah` | add, as a function | penjumlahan sebagai fungsi | `tambah(2, 3)` |
| `kura` | subtract, as a function | pengurangan sebagai fungsi | `kura(5, 2)` |
| `kali` | multiply, as a function | perkalian sebagai fungsi | `kali(2, 3)` |
| `bagi` | divide, as a function | pembagian sebagai fungsi | `bagi(7, 2)` |
| `bukuak` | open a file | membuka berkas | `bukuak("a.txt", "tulaih")` |
| `bacea` | read a whole file; also the file mode `"bacea"` | membaca seluruh isi berkas; juga mode `"bacea"` | `bacea("a.txt")` |
| `tulaih` | write to a file; also the file mode `"tulaih"` | menulis ke berkas; juga mode `"tulaih"` | `tulaih("a.txt", "isi")` |
| `tutamp` | close a file | menutup berkas | `tutamp(f)` |
| `ngapih_berkas` | delete a file | menghapus berkas | `ngapih_berkas("a.txt")` |
| `nunggu` | wait for some seconds | menunggu sekian detik | `nunggu(2)` |

## Reserved words

Not used yet, but they cannot be used as names, so that programs do not break in a later version.

| Koto Payang | Meaning | Indonesian |
|---|---|---|
| `kesalahan` | error (held back for a future feature) | kesalahan (disimpan untuk fitur berikutnya) |

## File modes

These words are passed as the second argument of `bukuak`.

| Koto Payang | Meaning | Indonesian | Example |
|---|---|---|---|
| `bacea` | read mode: open a file for reading; used as the second argument of `bukuak` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukuak` | `bukuak("a.txt", "bacea")` |
| `tulaih` | write mode: create or replace a file's contents; used as the second argument of `bukuak` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukuak` | `bukuak("a.txt", "tulaih")` |
| `tambah` | append mode: add to the end of a file; used as the second argument of `bukuak` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukuak` | `bukuak("a.txt", "tambah")` |

## Type names returned by `tipe`

| Value | Result |
|---|---|
| whole number | `bilangan_buluak` |
| decimal number | `bilangan_bakoma` |
| text | `tulisan` |
| list | `daftar` |
| map | `kamus` |
| function | `pungsi` |
| no value | `kusao` |
| open file | `berkas` |
| true / false | `betiu_salah` |

## Error messages

The interpreter prints these messages in Koto Payang's own words. Placeholders in braces are filled at runtime; the last two columns give the English and Indonesian meaning.

| Message in Koto Payang | English | Indonesian |
|---|---|---|
| `Pungsi butuh {arity} argumen, dibaguih {count}` | The function needs {arity} arguments, got {count} | Fungsi butuh {arity} argumen, diberi {count} |
| `Pungsi {fn} butuh {arity} argumen, dibaguih {count}` | Function {fn} needs {arity} arguments, got {count} | Fungsi {fn} butuh {arity} argumen, diberi {count} |
| `Panggilan pungsi daling nia (lebih dari {max})` | Function calls are too deep (more than {max}). Is a function calling itself without stopping? | Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti? |
| `Panggilan pungsi daling nia` | Function calls are too deep | Panggilan fungsi terlalu dalam |
| `Nga diimbua iduak pungsi` | What is being called is not a function | Yang dipanggil bukan fungsi |
| `Baris {line}: header dialek dak valid: {text}` | Line {line}: invalid dialect header: {text} | Baris {line}: header dialek tidak valid: {text} |
| `Dialek {code} dak valid: {detail}` | Dialect {code} is not valid: {detail} | Dialek {code} tidak valid: {detail} |
| `Dialek nga sidiak dikenal: {code}` | Unknown dialect: {code} | Dialek tidak dikenal: {code} |
| `Berkas lah ditutamp {path}` | File already closed: {path} | Berkas sudah ditutup: {path} |
| `'{fn}' butuh berkas dibukuak dinga {open_fn}` | '{fn}' needs a file opened with {open_fn} | '{fn}' butuh berkas yang dibuka dengan {open_fn} |
| `Kesalahan berkas {path}: {reason}` | File error {path}: {reason} | Kesalahan berkas {path}: {reason} |
| `Inih folder, iduak berkas: {path}` | This is a folder, not a file: {path} | Ini folder, bukan berkas: {path} |
| `Mode harus "{read}", "{write}", atau "{append}", iduak {value}` | Mode must be "{read}", "{write}", or "{append}", not {value} | Mode harus "{read}", "{write}", atau "{append}", bukan {value} |
| `Sidiak besuao berkas: {path}` | File not found: {path} | Berkas tidak ditemukan: {path} |
| `Berkas inih iduak tulisan UTF-8: {path}` | File is not UTF-8 text: {path} | Berkas bukan teks UTF-8: {path} |
| `'{fn}' butuh namu berkas jadi tulisan` | '{fn}' needs a file name as text | '{fn}' butuh nama berkas berupa teks |
| `Sidiak ado izin ndik berkas: {path}` | No permission for file: {path} | Tidak punya izin untuk berkas: {path} |
| `Berkas inih dibukuak ndik '{mode}', dak buluih dipake oleh '{fn}'` | This file is open for '{mode}', so it cannot be used by '{fn}' | Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}' |
| `'{fn}' hanya ndik daftar, peta, nga tulisan` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `Ndik meriksu daling tulisan, item harus tulisan` | To search in text, what you search for must also be text | Untuk mencari dalam teks, yang dicari juga harus teks |
| `Pungsi {fn} butuh 1 atau 2 argumen, dibaguih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanya ndik daftar, peta, nga tulisan` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `'{fn}' hanya ndik daftar` | '{fn}' is only for lists | '{fn}' hanya untuk daftar |
| `Pungsi {fn} butuh 1 atau 2 argumen, dibaguih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `Argumen {fn} harus bilangan buluak` | The arguments of {fn} must be whole numbers | Argumen {fn} harus bilangan bulat |
| `Pungsi {fn} butuh 1, 2, atau 3 argumen, dibaguih {count}` | Function {fn} needs 1 to 3 arguments, got {count} | Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count} |
| `Langkah {fn} iduak buluih 0` | The step of {fn} cannot be 0 | Langkah {fn} tidak boleh 0 |
| `Rentang lebih geduang (maksimum {max})` | Range is too large (maximum {max}) | Jarak terlalu besar (maksimal {max}) |
| `'{fn}' hanya ndik daftar nga tulisan` | '{fn}' is only for lists and text | '{fn}' hanya untuk daftar dan teks |
| `Daftar iduak bisa diurutkan: ado nilai nga dak bisa dibandingkan` | The list contains values that cannot be compared, so it cannot be sorted | Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan |
| `Pungsi {fn} butuh 1 atau 2 argumen, dibaguih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanya ndik tulisan` | '{fn}' is only for text | '{fn}' hanya untuk teks |
| `'{fn}' butuh bilangan waktiu` | '{fn}' needs a number of seconds | '{fn}' butuh bilangan detik |
| `Waktiu nunggu {fn} harus antara 0 nga {max}` | The wait time of {fn} must be between 0 and {max} seconds | Waktu {fn} harus antara 0 dan {max} detik |
| `Baris {line}: '{word}' hanya buluih daling pungsi` | Line {line}: '{word}' is only allowed inside a function | Baris {line}: '{word}' hanya boleh di dalam fungsi |
| `Impor melingkar: {name}` | Circular import: {name} | Impor melingkar: {name} |
| `daling modul '{name}': {message}` | In '{name}': {message} | Dalam '{name}': {message} |
| `Sidiak besuao berkas: {name}` | File not found: {name} | Berkas tidak ditemukan: {name} |
| `'{kw}' butuh namu berkas jadi tulisan` | '{kw}' needs a file name as text | '{kw}' butuh nama berkas berupa teks |
| `Baris {line}: '{word}' hanya buluih daling pangulangan` | Line {line}: '{word}' is only allowed inside a loop | Baris {line}: '{word}' hanya boleh di dalam perulangan |
| `Nilai inih iduak bisa diulang dinga '{for_word}'` | This value cannot be repeated with '{for_word}' | Nilai ini tidak bisa diulang dengan '{for_word}' |
| `Ndik ngulang beberapa kali, maki {range_fn}(n): {for_word} i {in_word} {range_fn}(5)` | To repeat several times, use {range_fn}(n): {for_word} i {in_word} {range_fn}(5) | Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5) |
| `'{name}' lah ditetakka jadi konstanta` | '{name}' is already declared as a constant | '{name}' sudah dideklarasikan sebagai konstanta |
| `'{name}' adalah konstanta ('{const_word}') nga dak bisa diubuah` | '{name}' is a constant ('{const_word}') and cannot be changed | '{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah |
| `namu lao ditetakka: {name} (maki '{var_word}' duliu)` | Name not declared: {name} (use '{var_word}' first) | Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu) |
| `namu lao dijeloehka: {name}` | Name not defined: {name} | Nama belum didefinisikan: {name} |
| `Daling nia` | Too deep | Terlalu dalam |
| `Ekspresi nga sidiak dikenal: {op}` | Unknown expression: {op} | Ekspresi tidak dikenal: {op} |
| `Baris {line}: sisi kiri '=' harus namu atau elemen daftar` | Line {line}: the left side of '=' must be a name or a list element | Baris {line}: sisi kiri '=' harus nama atau elemen daftar |
| `Baris {line}: karakter nga sidiak dikenal {text}` | Line {line}: unknown character {text} | Baris {line}: karakter tidak dikenal {text} |
| `Baris {line}: urutan escape nga sidiak dikenal: \{c}` | Line {line}: unknown escape sequence: \{c} | Baris {line}: urutan escape tidak dikenal: \{c} |
| `Baris {line}: diharaok {what}, basuao {text}` | Line {line}: expected {what}, found {text} | Baris {line}: diharapkan {what}, ditemukan {text} |
| `Baris {line}: diharaok '{word}' kik namu, basuao {text}` | Line {line}: expected '{word}' after the name, found {text} | Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text} |
| `Baris {line}: '{text}' adalah kata cadangan ndik fitur mase depang` | Line {line}: '{text}' is a reserved word for a future feature | Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya |
| `Baris {line}: blok '{try_word}' harus dinga '{catch_word}' nga blok penanganan` | Line {line}: block '{try_word}' must be followed by '{catch_word}' and a handler block | Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan |
| `Baris {line}: dak nyengkao {text}` | Line {line}: unexpected {text} | Baris {line}: tidak terduga {text} |
| `Nynendak ngubuoah {value} jadi {target}` | Cannot convert {value} to {target} | Tidak bisa mengubah {value} menjadi {target} |
| `Pembagian dinga nol` | Division by zero | Pembagian dengan nol |
| `Hanya daftar, peta, nga tulisan nga bisa diindeks` | Only lists, maps, and text can be indexed | Hanya daftar, peta, dan teks yang bisa diindeks |
| `Indeks kik luwua jangkauan: {index} (panja {length})` | Index out of range: {index} (length {length}) | Indeks di luar jangkauan: {index} (panjang {length}) |
| `Indeks harus bilangan buluak` | The index must be a whole number | Indeks harus bilangan bulat |
| `sidiak besuao kuncai: {key}` | Key not found: {key} | Kunci tidak ditemukan: {key} |
| `Kuncai peta harus tulisan atau bilangan buluak` | Map keys must be text or whole numbers | Kunci peta harus teks atau bilangan bulat |
| `Tiap pasangan peta harus daftar [kuncai, nilai]` | Each map pair must be a list [key, value] | Setiap pasangan peta harus berupa daftar [kunci, nilai] |
| `Tanda minus hanya ndik bilangan, iduak {value}` | The minus sign is only for numbers, not {value} | Tanda minus hanya untuk bilangan, bukan {value} |
| `Operator '{op}' nyendak dipake kik {left} nga {right}` | Operator {op} cannot be used on {left} and {right} | Operator {op} tidak bisa dipakai pada {left} dan {right} |
| `Pemisah harus tulisan` | The separator must be text | Pemisah harus berupa teks |
| `Tulisan nyendak diubuah per huruf` | Text cannot be changed character by character | Teks tidak bisa diubah per huruf |
