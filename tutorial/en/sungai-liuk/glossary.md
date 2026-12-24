# Glossary

This is the full glossary for **Sungai Liuk** (status: `approved`, revision 1), generated from `dialects/sungai-liuk.json` and `core/ids.json`. It lists every special word, comparison, built-in function, reserved word, type name, file mode, and all 68 error messages in the Sungai Liuk dialect. For the original Siulak reference, see the [Siulak glossary](../../glossary.md).

## Special words (cannot be used as variable names)

| Sungai Liuk | Meaning | Indonesian | Example |
|---|---|---|---|
| `jeloehkan_variable` | variable: a named container that stores a value | variabel: wadah bernama untuk menyimpan nilai | `jeloehkan_variable umur = 20` |
| `jeloehkan_konstan` | constant: a variable that cannot be changed | konstanta: barang yang tidak boleh diubah | `jeloehkan_konstan pi = 3.14` |
| `jeloeh` | function: define your own function | membuat fungsi | `jeloeh kuadrat(x) { baloik x * x }` |
| `baloik` | return: send a result back from a function | mengembalikan hasil dari fungsi | `baloik x * x` |
| `kalu` | if | jika (percabangan) | `kalu x > 5 { ... }` |
| `laing` | else; `laing kalu` = else if | kalau tidak; `laing kalu` = jika lainnya | `kalu x > 5 { ... } laing { ... }` |
| `selamu` | while: repeat as long as a condition is true | perulangan selama syarat benar | `selamu i < 10 { ... }` |
| `untuk` | for: repeat for every item | perulangan untuk setiap anggota | `untuk x dalong daftar { ... }` |
| `dalong` | in (used with `untuk`) | dalam (dipakai bersama `untuk`) | `untuk x dalong daftar { ... }` |
| `sudeah` | break: leave a loop immediately | menghentikan perulangan | `kalu i > 7 { sudeah }` |
| `lanjut` | continue: skip to the next round of a loop | lompat ke putaran berikutnya | `kalu i % 2 samu_dengu 0 { lanjut }` |
| `cetak` | print | mencetak nilai | `cetak "Halo"` |
| `masukan` | input: read what the user types (always text) | membaca masukan pengguna (selalu teks) | `jeloehkan_variable nama = masukan()` |
| `betew` | true | benar | `jeloehkan_variable ok = betew` |
| `saloah` | false | salah | `jeloehkan_variable ok = saloah` |
| `kusaw` | null: no value | tidak ada nilai | `jeloehkan_variable x = kusaw` |
| `dengu` | and | dan | `kalu a > 1 dengu b > 1 { ... }` |
| `atu` | or | atau | `kalu a > 1 atu b > 1 { ... }` |
| `ideak` | not | bukan | `kalu ideak ok { ... }` |
| `awal_blok_kode` | begin a block, same as `{` | awal blok, sama dengan `{` | `kalu betew awal_blok_kode ... akhir_blok_kode` |
| `akhir_blok_kode` | end a block, same as `}` | akhir blok, sama dengan `}` | `kalu betew awal_blok_kode ... akhir_blok_kode` |
| `pilih` | switch: choose one branch out of many | memilih satu cabang dari banyak | `pilih hari { kalu 1 { ... } laing { ... } }` |
| `ambaik` | import: load another program file | mengambil (memuat) berkas program lain | `ambaik "perkakas"` |
| `cubeo` | try: run a block that might fail | mencoba blok yang mungkin gagal | `cubeo { ... } kecuali pesan { ... }` |
| `kecuali` | catch: handle an error from `cubeo` | menangani kesalahan dari `cubeo` | `cubeo { ... } kecuali pesan { ... }` |
| `muncul` | raise: signal an error with a message | memunculkan kesalahan dengan pesan | `muncul "pesan"` |

## Comparison words

Exactly the same as their symbols, and the two styles can be mixed.

| Sungai Liuk | Meaning | Indonesian | Symbol | Example |
|---|---|---|---|---|
| `samu_dengu` | equal to | sama dengan | `==` | `kalu a samu_dengu b { ... }` |
| `ideak_samu_dengu` | not equal to | tidak sama dengan | `!=` | `kalu a ideak_samu_dengu b { ... }` |
| `lebih_gedea_daripadu` | greater than | lebih besar dari | `>` | `kalu a lebih_gedea_daripadu b { ... }` |
| `lebih_nik_daripadu` | less than | lebih kecil dari | `<` | `kalu a lebih_nik_daripadu b { ... }` |
| `lebih_gedea_atau_samu_dengu` | greater than or equal to | lebih besar atau sama | `>=` | `kalu a lebih_gedea_atau_samu_dengu b { ... }` |
| `lebih_nik_atau_samu_dengu` | less than or equal to | lebih kecil atau sama | `<=` | `kalu a lebih_nik_atau_samu_dengu b { ... }` |

## Built-in functions

These are ordinary names, not special words, so you may create your own variable or function with the same name; yours is used in your program.

| Sungai Liuk | Meaning | Indonesian | Example |
|---|---|---|---|
| `daftar` | list: build a list from values | membuat daftar dari nilai-nilai | `daftar(1, 2, 3)` |
| `peta` | map / dictionary: build a map from pairs | membuat peta (kunci dan nilai) | `peta(["a", 1], ["b", 2])` |
| `panjong` | length: number of items in a list or map, or letters in a text | jumlah anggota daftar, peta, atau huruf dalam teks | `panjong("kerinci")` |
| `jarak` | range: a list of consecutive numbers | daftar bilangan berurutan | `jarak(1, 6)` |
| `tambuh` | append: add an item at the end of a list | menambah anggota di ujung daftar | `tambuh(daftar, "x")` |
| `isi` | contains: is it in the list, map (as a key), or text? | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | `isi(daftar, "x")` |
| `tesusun` | sort: a sorted copy of a list | salinan daftar yang terurut | `tesusun([3, 1, 2])` |
| `tebaloik` | reverse: a reversed copy of a list or text | salinan daftar atau teks yang terbalik | `tebaloik("abc")` |
| `pisah` | split: break a text into a list | memecah teks menjadi daftar | `pisah("a,b", ",")` |
| `disatu` | join: join a list into one text | menyatukan daftar menjadi teks | `disatu(["a", "b"], "-")` |
| `bilangan_buloik` | integer: convert to a whole number | mengubah menjadi bilangan bulat | `bilangan_buloik("42")` |
| `desimal` | decimal: convert to a decimal number | mengubah menjadi bilangan desimal | `desimal("2.5")` |
| `katu` | string: convert to text | mengubah menjadi teks | `katu(12)` |
| `tipe` | type: name the type of a value | menyebut jenis nilai | `tipe("a")` |
| `tambah` | add, as a function | penjumlahan sebagai fungsi | `tambah(2, 3)` |
| `kuhang` | subtract, as a function | pengurangan sebagai fungsi | `kuhang(5, 2)` |
| `kali` | multiply, as a function | perkalian sebagai fungsi | `kali(2, 3)` |
| `bagi` | divide, as a function | pembagian sebagai fungsi | `bagi(7, 2)` |
| `bukeak` | open a file | membuka berkas | `bukeak("a.txt", "tulas")` |
| `bacew` | read a whole file; also the file mode `"baceo"` | membaca seluruh isi berkas; juga mode `"baceo"` | `bacew("a.txt")` |
| `tulas` | write to a file; also the file mode `"tulas"` | menulis ke berkas; juga mode `"tulas"` | `tulas("a.txt", "isi")` |
| `tutamp` | close a file | menutup berkas | `tutamp(f)` |
| `ngapus_berkas` | delete a file | menghapus berkas | `ngapus_berkas("a.txt")` |
| `nantaik` | wait for some seconds | menunggu sekian detik | `nantaik(2)` |

## Reserved words

Not used yet, but they cannot be used as names, so that programs do not break in a later version.

| Sungai Liuk | Meaning | Indonesian |
|---|---|---|
| `eror` | error (held back for a future feature) | kesalahan (disimpan untuk fitur berikutnya) |

## File modes

These words are passed as the second argument of `bukeak`.

| Sungai Liuk | Meaning | Indonesian | Example |
|---|---|---|---|
| `baceo` | read mode: open a file for reading; used as the second argument of `bukeak` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukeak` | `bukeak("a.txt", "baceo")` |
| `tulas` | write mode: create or replace a file's contents; used as the second argument of `bukeak` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukeak` | `bukeak("a.txt", "tulas")` |
| `tambuh` | append mode: add to the end of a file; used as the second argument of `bukeak` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukeak` | `bukeak("a.txt", "tambuh")` |

## Type names returned by `tipe`

| Value | Result |
|---|---|
| whole number | `bilangan_buloik` |
| decimal number | `bilangan_desimal` |
| text | `katu` |
| list | `daftar` |
| map | `kamus` |
| function | `gunuk` |
| no value | `kusaw` |
| open file | `berkas` |
| true / false | `boolean` |

## Error messages

The interpreter prints these messages in Sungai Liuk's own words. Placeholders in braces are filled at runtime; the last two columns give the English and Indonesian meaning.

| Message in Sungai Liuk | English | Indonesian |
|---|---|---|
| `Fungsi butuh {arity} argument, dibagoih {count}` | The function needs {arity} arguments, got {count} | Fungsi butuh {arity} argumen, diberi {count} |
| `Fungsi {fn} butuh {arity} argumen, dibagoih {count}` | Function {fn} needs {arity} arguments, got {count} | Fungsi {fn} butuh {arity} argumen, diberi {count} |
| `Panggilan fungsi terlalu dalong (leboih dari {max})` | Function calls are too deep (more than {max}). Is a function calling itself without stopping? | Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti? |
| `Panggilan fungsi terlalu dalong` | Function calls are too deep | Panggilan fungsi terlalu dalam |
| `Yang dipanggai ideak fungsi` | What is being called is not a function | Yang dipanggil bukan fungsi |
| `Baris {line}: header dialek ideak valid: {text}` | Line {line}: invalid dialect header: {text} | Baris {line}: header dialek tidak valid: {text} |
| `Dialek {code} ideak valid: {detail}` | Dialect {code} is not valid: {detail} | Dialek {code} tidak valid: {detail} |
| `Dialek sidik dikenal: {code}` | Unknown dialect: {code} | Dialek tidak dikenal: {code} |
| `Berkas lah tetutap: {path}` | File already closed: {path} | Berkas sudah ditutup: {path} |
| `'{fn}' butuh berkas yang dibukeak dengu {open_fn}` | '{fn}' needs a file opened with {open_fn} | '{fn}' butuh berkas yang dibuka dengan {open_fn} |
| `Eror berkas {path}: {reason}` | File error {path}: {reason} | Kesalahan berkas {path}: {reason} |
| `Inih folder, ideak berkas: {path}` | This is a folder, not a file: {path} | Ini folder, bukan berkas: {path} |
| `Mode harus "{read}", "{write}", atau "{append}", ideak {value}` | Mode must be "{read}", "{write}", or "{append}", not {value} | Mode harus "{read}", "{write}", atau "{append}", bukan {value} |
| `Berkas sidik basobok: {path}` | File not found: {path} | Berkas tidak ditemukan: {path} |
| `Berkas inih ideak katu UTF-8: {path}` | File is not UTF-8 text: {path} | Berkas bukan teks UTF-8: {path} |
| `'{fn}' butuh namu berkas jadi katu` | '{fn}' needs a file name as text | '{fn}' butuh nama berkas berupa teks |
| `Sidik ado izin untuk berkas: {path}` | No permission for file: {path} | Tidak punya izin untuk berkas: {path} |
| `Berkas inih dibukeak untuk '{mode}', idak bisa dipakae dengu '{fn}'` | This file is open for '{mode}', so it cannot be used by '{fn}' | Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}' |
| `'{fn}' hanyu untuk daftar, peta, dengu katu` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `Untuk dalik di dalong katu, yang dicari harus katu` | To search in text, what you search for must also be text | Untuk mencari dalam teks, yang dicari juga harus teks |
| `Fungsi {fn} butuh 1 atau 2 argumen, dibagoih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanyu untuk daftar, peta, dengu katu` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `'{fn}' hanyu untuk daftar` | '{fn}' is only for lists | '{fn}' hanya untuk daftar |
| `Fungsi {fn} butuh 1 atau 2 argumen, dibagoih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `Argumen {fn} harus bilangan bulat` | The arguments of {fn} must be whole numbers | Argumen {fn} harus bilangan bulat |
| `Fungsi {fn} butuh 1, 2, atau 3 argumen, dibagoih {count}` | Function {fn} needs 1 to 3 arguments, got {count} | Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count} |
| `Langkah {fn} ideak buloih 0` | The step of {fn} cannot be 0 | Langkah {fn} tidak boleh 0 |
| `Jarak terlalu gedea (maksimum {max})` | Range is too large (maximum {max}) | Jarak terlalu besar (maksimal {max}) |
| `'{fn}' hanyu untuk daftar dengu katu` | '{fn}' is only for lists and text | '{fn}' hanya untuk daftar dan teks |
| `Daftar inih adeo nilai yang ideak bisa dibandingkan, jadi ideak bisa tesusun` | The list contains values that cannot be compared, so it cannot be sorted | Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan |
| `Fungsi {fn} butuh 1 atau 2 argumen, dibagoih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanyu untuk katu` | '{fn}' is only for text | '{fn}' hanya untuk teks |
| `'{fn}' butuh bilangan detik` | '{fn}' needs a number of seconds | '{fn}' butuh bilangan detik |
| `Waktu nantaik {fn} harus antara 0 dengu {max} detik` | The wait time of {fn} must be between 0 and {max} seconds | Waktu {fn} harus antara 0 dan {max} detik |
| `Baris {line}: '{word}' hanyu buloih di dalong fungsi` | Line {line}: '{word}' is only allowed inside a function | Baris {line}: '{word}' hanya boleh di dalam fungsi |
| `Impor melingkar: {name}` | Circular import: {name} | Impor melingkar: {name} |
| `Dalong modul '{name}': {message}` | In '{name}': {message} | Dalam '{name}': {message} |
| `Berkas sidik basobok: {name}` | File not found: {name} | Berkas tidak ditemukan: {name} |
| `'{kw}' butuh namu berkas jadi katu` | '{kw}' needs a file name as text | '{kw}' butuh nama berkas berupa teks |
| `Baris {line}: '{word}' Hanyu buloih di diulang` | Line {line}: '{word}' is only allowed inside a loop | Baris {line}: '{word}' hanya boleh di dalam perulangan |
| `Nilai inih ideak bisa diulang dengu '{for_word}'` | This value cannot be repeated with '{for_word}' | Nilai ini tidak bisa diulang dengan '{for_word}' |
| `Untuk ngulang beberapa kali, paki {range_fn}(n): {for_word} i {in_word} {range_fn}(5)` | To repeat several times, use {range_fn}(n): {for_word} i {in_word} {range_fn}(5) | Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5) |
| `'{name}' lah dijeloahkan jadi konstanta` | '{name}' is already declared as a constant | '{name}' sudah dideklarasikan sebagai konstanta |
| `'{name}' adalah konstanta ('{const_word}'), dan tidak pandai diubah` | '{name}' is a constant ('{const_word}') and cannot be changed | '{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah |
| `Namu lau dijeloahkan: {name} (paki '{var_word}' duleo)` | Name not declared: {name} (use '{var_word}' first) | Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu) |
| `Namu lau dijeloahkan: {name}` | Name not defined: {name} | Nama belum didefinisikan: {name} |
| `Terlalu dalong` | Too deep | Terlalu dalam |
| `Ekspresi sidik dikenal: {op}` | Unknown expression: {op} | Ekspresi tidak dikenal: {op} |
| `Baris {line}: sisi kiri '=' harus namu atau elemen daftar` | Line {line}: the left side of '=' must be a name or a list element | Baris {line}: sisi kiri '=' harus nama atau elemen daftar |
| `Baris {line}: Sidik tau karakter inih {text}` | Line {line}: unknown character {text} | Baris {line}: karakter tidak dikenal {text} |
| `Baris {line}: Urutan escape sidik dikenal: \{c}` | Line {line}: unknown escape sequence: \{c} | Baris {line}: urutan escape tidak dikenal: \{c} |
| `Baris {line}: Diharapkan {what}, basuaw {text}` | Line {line}: expected {what}, found {text} | Baris {line}: diharapkan {what}, ditemukan {text} |
| `Baris {line}: diharapkan '{word}' setelah namu, basuaw {text}` | Line {line}: expected '{word}' after the name, found {text} | Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text} |
| `Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya` | Line {line}: '{text}' is a reserved word for a future feature | Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya |
| `Baris {line}: Blok '{try_word}' harus ngikum '{catch_word}' dengu blok penanganan` | Line {line}: block '{try_word}' must be followed by '{catch_word}' and a handler block | Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan |
| `Baris {line}: Ideak diduga {text}` | Line {line}: unexpected {text} | Baris {line}: tidak terduga {text} |
| `Ideak bisa ngubah {value} jadi {target}` | Cannot convert {value} to {target} | Tidak bisa mengubah {value} menjadi {target} |
| `Pembagian dengu nol` | Division by zero | Pembagian dengan nol |
| `Hanyu daftar, peta, dengu katu yang bisa diindeks` | Only lists, maps, and text can be indexed | Hanya daftar, peta, dan teks yang bisa diindeks |
| `Indeks di luoa jangku: {index} (panjoa {length})` | Index out of range: {index} (length {length}) | Indeks di luar jangkauan: {index} (panjang {length}) |
| `Indeks harus bilangan bulat` | The index must be a whole number | Indeks harus bilangan bulat |
| `Sidik basuaw kuncai: {key}` | Key not found: {key} | Kunci tidak ditemukan: {key} |
| `Kuncai peta harus huruf atau bilangan bulat` | Map keys must be text or whole numbers | Kunci peta harus teks atau bilangan bulat |
| `Tiap pasangan peta harus daftar [kuncai, nilai]` | Each map pair must be a list [key, value] | Setiap pasangan peta harus berupa daftar [kunci, nilai] |
| `Tanda minus hanyu untuk bilangan, ideak {value}` | The minus sign is only for numbers, not {value} | Tanda minus hanya untuk bilangan, bukan {value} |
| `Operator '{op}' ideak bisa dipaki dengu {left} dengu {right}` | Operator {op} cannot be used on {left} and {right} | Operator {op} tidak bisa dipakai pada {left} dan {right} |
| `Pemisah harus katu` | The separator must be text | Pemisah harus berupa teks |
| `Katu ideak pandai diubah per huruf` | Text cannot be changed character by character | Teks tidak bisa diubah per huruf |
