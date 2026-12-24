# Glossary

This is the full glossary for **Siulak** (status: `approved`, revision 3), generated from `dialects/siulak.json` and `core/ids.json`. It lists every special word, comparison, built-in function, reserved word, type name, file mode, and all 68 error messages in the Siulak dialect. For the original Siulak reference, see the [Siulak glossary](../../glossary.md).

## Special words (cannot be used as variable names)

| Siulak | Meaning | Indonesian | Example |
|---|---|---|---|
| `barang` | variable: a named container that stores a value | variabel: wadah bernama untuk menyimpan nilai | `barang umur = 20` |
| `tetap` | constant: a variable that cannot be changed | konstanta: barang yang tidak boleh diubah | `tetap pi = 3.14` |
| `artikah` | function: define your own function | membuat fungsi | `artikah kuadrat(x) { balikkah x * x }` |
| `balikkah` | return: send a result back from a function | mengembalikan hasil dari fungsi | `balikkah x * x` |
| `kalu` | if | jika (percabangan) | `kalu x > 5 { ... }` |
| `lain` | else; `lain kalu` = else if | kalau tidak; `lain kalu` = jika lainnya | `kalu x > 5 { ... } lain { ... }` |
| `selamo` | while: repeat as long as a condition is true | perulangan selama syarat benar | `selamo i < 10 { ... }` |
| `untuk` | for: repeat for every item | perulangan untuk setiap anggota | `untuk x alem daftar { ... }` |
| `alem` | in (used with `untuk`) | dalam (dipakai bersama `untuk`) | `untuk x alem daftar { ... }` |
| `menti` | break: leave a loop immediately | menghentikan perulangan | `kalu i > 7 { menti }` |
| `teruskah` | continue: skip to the next round of a loop | lompat ke putaran berikutnya | `kalu i % 2 samo 0 { teruskah }` |
| `nyetak` | print | mencetak nilai | `nyetak "Halo"` |
| `tanyo` | input: read what the user types (always text) | membaca masukan pengguna (selalu teks) | `barang nama = tanyo()` |
| `betul` | true | benar | `barang ok = betul` |
| `salah` | false | salah | `barang ok = salah` |
| `kosong` | null: no value | tidak ada nilai | `barang x = kosong` |
| `ngan` | and | dan | `kalu a > 1 ngan b > 1 { ... }` |
| `apo` | or | atau | `kalu a > 1 apo b > 1 { ... }` |
| `idak` | not | bukan | `kalu idak ok { ... }` |
| `mulai` | begin a block, same as `{` | awal blok, sama dengan `{` | `kalu betul mulai ... abih` |
| `abih` | end a block, same as `}` | akhir blok, sama dengan `}` | `kalu betul mulai ... abih` |
| `cocokkah` | switch: choose one branch out of many | memilih satu cabang dari banyak | `cocokkah hari { kalu 1 { ... } lain { ... } }` |
| `ambik` | import: load another program file | mengambil (memuat) berkas program lain | `ambik "perkakas"` |
| `nyubo` | try: run a block that might fail | mencoba blok yang mungkin gagal | `nyubo { ... } nangkap pesan { ... }` |
| `nangkap` | catch: handle an error from `nyubo` | menangani kesalahan dari `nyubo` | `nyubo { ... } nangkap pesan { ... }` |
| `ngangkat` | raise: signal an error with a message | memunculkan kesalahan dengan pesan | `ngangkat "pesan"` |

## Comparison words

Exactly the same as their symbols, and the two styles can be mixed.

| Siulak | Meaning | Indonesian | Symbol | Example |
|---|---|---|---|---|
| `samo` | equal to | sama dengan | `==` | `kalu a samo b { ... }` |
| `dak_samo` | not equal to | tidak sama dengan | `!=` | `kalu a dak_samo b { ... }` |
| `lebih_gedang_dari_pado` | greater than | lebih besar dari | `>` | `kalu a lebih_gedang_dari_pado b { ... }` |
| `lebih_kecik_dari_pado` | less than | lebih kecil dari | `<` | `kalu a lebih_kecik_dari_pado b { ... }` |
| `lebih_samo` | greater than or equal to | lebih besar atau sama | `>=` | `kalu a lebih_samo b { ... }` |
| `kurang_samo` | less than or equal to | lebih kecil atau sama | `<=` | `kalu a kurang_samo b { ... }` |

## Built-in functions

These are ordinary names, not special words, so you may create your own variable or function with the same name; yours is used in your program.

| Siulak | Meaning | Indonesian | Example |
|---|---|---|---|
| `daftar` | list: build a list from values | membuat daftar dari nilai-nilai | `daftar(1, 2, 3)` |
| `peta` | map / dictionary: build a map from pairs | membuat peta (kunci dan nilai) | `peta(["a", 1], ["b", 2])` |
| `panjang` | length: number of items in a list or map, or letters in a text | jumlah anggota daftar, peta, atau huruf dalam teks | `panjang("kerinci")` |
| `jarak` | range: a list of consecutive numbers | daftar bilangan berurutan | `jarak(1, 6)` |
| `nambahkah` | append: add an item at the end of a list | menambah anggota di ujung daftar | `nambahkah(daftar, "x")` |
| `isi` | contains: is it in the list, map (as a key), or text? | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | `isi(daftar, "x")` |
| `terurut` | sort: a sorted copy of a list | salinan daftar yang terurut | `terurut([3, 1, 2])` |
| `tibalik` | reverse: a reversed copy of a list or text | salinan daftar atau teks yang terbalik | `tibalik("abc")` |
| `pecah` | split: break a text into a list | memecah teks menjadi daftar | `pecah("a,b", ",")` |
| `disatu` | join: join a list into one text | menyatukan daftar menjadi teks | `disatu(["a", "b"], "-")` |
| `bilangan` | integer: convert to a whole number | mengubah menjadi bilangan bulat | `bilangan("42")` |
| `pecahan` | decimal: convert to a decimal number | mengubah menjadi bilangan desimal | `pecahan("2.5")` |
| `kato_kato` | string: convert to text | mengubah menjadi teks | `kato_kato(12)` |
| `mecem` | type: name the type of a value | menyebut jenis nilai | `mecem("a")` |
| `tambah` | add, as a function | penjumlahan sebagai fungsi | `tambah(2, 3)` |
| `kurang` | subtract, as a function | pengurangan sebagai fungsi | `kurang(5, 2)` |
| `kali` | multiply, as a function | perkalian sebagai fungsi | `kali(2, 3)` |
| `bagi` | divide, as a function | pembagian sebagai fungsi | `bagi(7, 2)` |
| `bukak` | open a file | membuka berkas | `bukak("a.txt", "tulis")` |
| `baco` | read a whole file; also the file mode `"baco"` | membaca seluruh isi berkas; juga mode `"baco"` | `baco("a.txt")` |
| `tulih` | write to a file; also the file mode `"tulis"` | menulis ke berkas; juga mode `"tulis"` | `tulih("a.txt", "isi")` |
| `tutut` | close a file | menutup berkas | `tutut(f)` |
| `apus` | delete a file | menghapus berkas | `apus("a.txt")` |
| `nantik` | wait for some seconds | menunggu sekian detik | `nantik(2)` |

## Reserved words

Not used yet, but they cannot be used as names, so that programs do not break in a later version.

| Siulak | Meaning | Indonesian |
|---|---|---|
| `kelihu` | error (held back for a future feature) | kesalahan (disimpan untuk fitur berikutnya) |

## File modes

These words are passed as the second argument of `bukak`.

| Siulak | Meaning | Indonesian | Example |
|---|---|---|---|
| `baco` | read mode: open a file for reading; used as the second argument of `bukak` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukak` | `bukak("a.txt", "baco")` |
| `tulis` | write mode: create or replace a file's contents; used as the second argument of `bukak` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukak` | `bukak("a.txt", "tulis")` |
| `nambahkah` | append mode: add to the end of a file; used as the second argument of `bukak` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukak` | `bukak("a.txt", "nambahkah")` |

## Type names returned by `mecem`

| Value | Result |
|---|---|
| whole number | `bilangan` |
| decimal number | `pecahan` |
| text | `kato` |
| list | `daftar` |
| map | `peta` |
| function | `guno` |
| no value | `kosong` |
| open file | `berkas` |
| true / false | `boolean` |

## Error messages

The interpreter prints these messages in Siulak's own words. Placeholders in braces are filled at runtime; the last two columns give the English and Indonesian meaning.

| Message in Siulak | English | Indonesian |
|---|---|---|
| `Fungsi butuh {arity} argumen, diberi {count}` | The function needs {arity} arguments, got {count} | Fungsi butuh {arity} argumen, diberi {count} |
| `Fungsi {fn} butuh {arity} argumen, diberi {count}` | Function {fn} needs {arity} arguments, got {count} | Fungsi {fn} butuh {arity} argumen, diberi {count} |
| `Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti?` | Function calls are too deep (more than {max}). Is a function calling itself without stopping? | Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti? |
| `Panggilan fungsi terlalu dalam` | Function calls are too deep | Panggilan fungsi terlalu dalam |
| `Ngan diimbau idak guno` | What is being called is not a function | Yang dipanggil bukan fungsi |
| `Baris {line}: header dialek tidak valid: {text}` | Line {line}: invalid dialect header: {text} | Baris {line}: header dialek tidak valid: {text} |
| `Dialek {code} tidak valid: {detail}` | Dialect {code} is not valid: {detail} | Dialek {code} tidak valid: {detail} |
| `Dialek tidak dikenal: {code}` | Unknown dialect: {code} | Dialek tidak dikenal: {code} |
| `Berkas sudah ditutup: {path}` | File already closed: {path} | Berkas sudah ditutup: {path} |
| `'{fn}' butuh berkas yang dibuka dengan {open_fn}` | '{fn}' needs a file opened with {open_fn} | '{fn}' butuh berkas yang dibuka dengan {open_fn} |
| `Kesalahan berkas {path}: {reason}` | File error {path}: {reason} | Kesalahan berkas {path}: {reason} |
| `Ini folder, bukan berkas: {path}` | This is a folder, not a file: {path} | Ini folder, bukan berkas: {path} |
| `Mode harus "{read}", "{write}", atau "{append}", bukan {value}` | Mode must be "{read}", "{write}", or "{append}", not {value} | Mode harus "{read}", "{write}", atau "{append}", bukan {value} |
| `Berkas tidak ditemukan: {path}` | File not found: {path} | Berkas tidak ditemukan: {path} |
| `Berkas bukan teks UTF-8: {path}` | File is not UTF-8 text: {path} | Berkas bukan teks UTF-8: {path} |
| `'{fn}' butuh nama berkas berupa teks` | '{fn}' needs a file name as text | '{fn}' butuh nama berkas berupa teks |
| `Tidak punya izin untuk berkas: {path}` | No permission for file: {path} | Tidak punya izin untuk berkas: {path} |
| `Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}'` | This file is open for '{mode}', so it cannot be used by '{fn}' | Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}' |
| `'{fn}' hanya untuk daftar, peta, dan teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `Untuk mencari dalam teks, yang dicari juga harus teks` | To search in text, what you search for must also be text | Untuk mencari dalam teks, yang dicari juga harus teks |
| `Fungsi {fn} butuh 1 atau 2 argumen, diberi {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanya untuk daftar, peta, dan teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `'{fn}' hanya untuk daftar` | '{fn}' is only for lists | '{fn}' hanya untuk daftar |
| `Fungsi {fn} butuh 1 atau 2 argumen, diberi {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `Argumen {fn} harus bilangan bulat` | The arguments of {fn} must be whole numbers | Argumen {fn} harus bilangan bulat |
| `Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count}` | Function {fn} needs 1 to 3 arguments, got {count} | Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count} |
| `Langkah {fn} tidak boleh 0` | The step of {fn} cannot be 0 | Langkah {fn} tidak boleh 0 |
| `Jarak terlalu besar (maksimal {max})` | Range is too large (maximum {max}) | Jarak terlalu besar (maksimal {max}) |
| `'{fn}' hanya untuk daftar dan teks` | '{fn}' is only for lists and text | '{fn}' hanya untuk daftar dan teks |
| `Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan` | The list contains values that cannot be compared, so it cannot be sorted | Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan |
| `Fungsi {fn} butuh 1 atau 2 argumen, diberi {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanya untuk teks` | '{fn}' is only for text | '{fn}' hanya untuk teks |
| `'{fn}' butuh bilangan detik` | '{fn}' needs a number of seconds | '{fn}' butuh bilangan detik |
| `Waktu {fn} harus antara 0 dan {max} detik` | The wait time of {fn} must be between 0 and {max} seconds | Waktu {fn} harus antara 0 dan {max} detik |
| `Baris {line}: '{word}' hanya boleh di dalam fungsi` | Line {line}: '{word}' is only allowed inside a function | Baris {line}: '{word}' hanya boleh di dalam fungsi |
| `Impor melingkar: {name}` | Circular import: {name} | Impor melingkar: {name} |
| `Dalam '{name}': {message}` | In '{name}': {message} | Dalam '{name}': {message} |
| `Berkas tidak ditemukan: {name}` | File not found: {name} | Berkas tidak ditemukan: {name} |
| `'{kw}' butuh nama berkas berupa teks` | '{kw}' needs a file name as text | '{kw}' butuh nama berkas berupa teks |
| `Baris {line}: '{word}' hanya boleh di dalam perulangan` | Line {line}: '{word}' is only allowed inside a loop | Baris {line}: '{word}' hanya boleh di dalam perulangan |
| `Nilai ini tidak bisa diulang dengan '{for_word}'` | This value cannot be repeated with '{for_word}' | Nilai ini tidak bisa diulang dengan '{for_word}' |
| `Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5)` | To repeat several times, use {range_fn}(n): {for_word} i {in_word} {range_fn}(5) | Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5) |
| `'{name}' sudah dideklarasikan sebagai konstanta` | '{name}' is already declared as a constant | '{name}' sudah dideklarasikan sebagai konstanta |
| `'{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah` | '{name}' is a constant ('{const_word}') and cannot be changed | '{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah |
| `Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu)` | Name not declared: {name} (use '{var_word}' first) | Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu) |
| `Nama belum didefinisikan: {name}` | Name not defined: {name} | Nama belum didefinisikan: {name} |
| `Terlalu dalam` | Too deep | Terlalu dalam |
| `Ekspresi tidak dikenal: {op}` | Unknown expression: {op} | Ekspresi tidak dikenal: {op} |
| `Baris {line}: sisi kiri '=' harus nama atau elemen daftar` | Line {line}: the left side of '=' must be a name or a list element | Baris {line}: sisi kiri '=' harus nama atau elemen daftar |
| `Baris {line}: karakter tidak dikenal {text}` | Line {line}: unknown character {text} | Baris {line}: karakter tidak dikenal {text} |
| `Baris {line}: urutan escape tidak dikenal: \{c}` | Line {line}: unknown escape sequence: \{c} | Baris {line}: urutan escape tidak dikenal: \{c} |
| `Baris {line}: diharapkan {what}, ditemukan {text}` | Line {line}: expected {what}, found {text} | Baris {line}: diharapkan {what}, ditemukan {text} |
| `Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text}` | Line {line}: expected '{word}' after the name, found {text} | Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text} |
| `Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya` | Line {line}: '{text}' is a reserved word for a future feature | Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya |
| `Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan` | Line {line}: block '{try_word}' must be followed by '{catch_word}' and a handler block | Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan |
| `Baris {line}: tidak terduga {text}` | Line {line}: unexpected {text} | Baris {line}: tidak terduga {text} |
| `Tidak bisa mengubah {value} menjadi {target}` | Cannot convert {value} to {target} | Tidak bisa mengubah {value} menjadi {target} |
| `Pembagian dengan nol` | Division by zero | Pembagian dengan nol |
| `Hanya daftar, peta, dan teks yang bisa diindeks` | Only lists, maps, and text can be indexed | Hanya daftar, peta, dan teks yang bisa diindeks |
| `Indeks di luar jangkauan: {index} (panjang {length})` | Index out of range: {index} (length {length}) | Indeks di luar jangkauan: {index} (panjang {length}) |
| `Indeks harus bilangan bulat` | The index must be a whole number | Indeks harus bilangan bulat |
| `Kunci tidak ditemukan: {key}` | Key not found: {key} | Kunci tidak ditemukan: {key} |
| `Kunci peta harus teks apo bilangan bulat` | Map keys must be text or whole numbers | Kunci peta harus teks atau bilangan bulat |
| `Setiap pasangan peta harus berupa daftar [kunci, nilai]` | Each map pair must be a list [key, value] | Setiap pasangan peta harus berupa daftar [kunci, nilai] |
| `Tanda minus hanya untuk bilangan, bukan {value}` | The minus sign is only for numbers, not {value} | Tanda minus hanya untuk bilangan, bukan {value} |
| `Operator {op} tidak bisa dipakai pada {left} dan {right}` | Operator {op} cannot be used on {left} and {right} | Operator {op} tidak bisa dipakai pada {left} dan {right} |
| `Pemisah harus berupa teks` | The separator must be text | Pemisah harus berupa teks |
| `Teks idak bisa diubah per huruf` | Text cannot be changed character by character | Teks tidak bisa diubah per huruf |
