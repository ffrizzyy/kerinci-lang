# Glossary

This is the full glossary for **Sungai Penuh** (status: `approved`, revision 1), generated from `dialects/sungai-penuh.json` and `core/ids.json`. It lists every special word, comparison, built-in function, reserved word, type name, file mode, and all 68 error messages in the Sungai Penuh dialect. For the original Siulak reference, see the [Siulak glossary](../../glossary.md).

## Special words (cannot be used as variable names)

| Sungai Penuh | Meaning | Indonesian | Example |
|---|---|---|---|
| `adot` | variable: a named container that stores a value | variabel: wadah bernama untuk menyimpan nilai | `adot umur = 20` |
| `adot_konstanta` | constant: a variable that cannot be changed | konstanta: barang yang tidak boleh diubah | `adot_konstanta pi = 3.14` |
| `arti` | function: define your own function | membuat fungsi | `arti kuadrat(x) { balikkan x * x }` |
| `balikkan` | return: send a result back from a function | mengembalikan hasil dari fungsi | `balikkan x * x` |
| `kalo` | if | jika (percabangan) | `kalo x > 5 { ... }` |
| `laingnyo` | else; `laingnyo kalo` = else if | kalau tidak; `laingnyo kalo` = jika lainnya | `kalo x > 5 { ... } laingnyo { ... }` |
| `salamo` | while: repeat as long as a condition is true | perulangan selama syarat benar | `salamo i < 10 { ... }` |
| `ndok` | for: repeat for every item | perulangan untuk setiap anggota | `ndok x dalon daftar { ... }` |
| `dalon` | in (used with `ndok`) | dalam (dipakai bersama `ndok`) | `ndok x dalon daftar { ... }` |
| `ntai` | break: leave a loop immediately | menghentikan perulangan | `kalo i > 7 { ntai }` |
| `lanjauk` | continue: skip to the next round of a loop | lompat ke putaran berikutnya | `kalo i % 2 samang_ntuk 0 { lanjauk }` |
| `bniakan` | print | mencetak nilai | `bniakan "Halo"` |
| `tamokkan` | input: read what the user types (always text) | membaca masukan pengguna (selalu teks) | `adot nama = tamokkan()` |
| `bnia` | true | benar | `adot ok = bnia` |
| `salah` | false | salah | `adot ok = salah` |
| `kuso` | null: no value | tidak ada nilai | `adot x = kuso` |
| `ngan` | and | dan | `kalo a > 1 ngan b > 1 { ... }` |
| `atau` | or | atau | `kalo a > 1 atau b > 1 { ... }` |
| `nio` | not | bukan | `kalo nio ok { ... }` |
| `bukiak_blok` | begin a block, same as `{` | awal blok, sama dengan `{` | `kalo bnia bukiak_blok ... tutauk_blok` |
| `tutauk_blok` | end a block, same as `}` | akhir blok, sama dengan `}` | `kalo bnia bukiak_blok ... tutauk_blok` |
| `kirokan` | switch: choose one branch out of many | memilih satu cabang dari banyak | `kirokan hari { kalo 1 { ... } laingnyo { ... } }` |
| `impor` | import: load another program file | mengambil (memuat) berkas program lain | `impor "perkakas"` |
| `cubo` | try: run a block that might fail | mencoba blok yang mungkin gagal | `cubo { ... } tangkak pesan { ... }` |
| `tangkak` | catch: handle an error from `cubo` | menangani kesalahan dari `cubo` | `cubo { ... } tangkak pesan { ... }` |
| `imbehkan` | raise: signal an error with a message | memunculkan kesalahan dengan pesan | `imbehkan "pesan"` |

## Comparison words

Exactly the same as their symbols, and the two styles can be mixed.

| Sungai Penuh | Meaning | Indonesian | Symbol | Example |
|---|---|---|---|---|
| `samang_ntuk` | equal to | sama dengan | `==` | `kalo a samang_ntuk b { ... }` |
| `idak_suman_ntuk` | not equal to | tidak sama dengan | `!=` | `kalo a idak_suman_ntuk b { ... }` |
| `lbih_gdiang` | greater than | lebih besar dari | `>` | `kalo a lbih_gdiang b { ... }` |
| `lbih_nek` | less than | lebih kecil dari | `<` | `kalo a lbih_nek b { ... }` |
| `lbih_gdiang_atau_suman_ntuk` | greater than or equal to | lebih besar atau sama | `>=` | `kalo a lbih_gdiang_atau_suman_ntuk b { ... }` |
| `lbih_nek_atau_sumang_ntuk` | less than or equal to | lebih kecil atau sama | `<=` | `kalo a lbih_nek_atau_sumang_ntuk b { ... }` |

## Built-in functions

These are ordinary names, not special words, so you may create your own variable or function with the same name; yours is used in your program.

| Sungai Penuh | Meaning | Indonesian | Example |
|---|---|---|---|
| `daftar` | list: build a list from values | membuat daftar dari nilai-nilai | `daftar(1, 2, 3)` |
| `peta` | map / dictionary: build a map from pairs | membuat peta (kunci dan nilai) | `peta(["a", 1], ["b", 2])` |
| `panjan` | length: number of items in a list or map, or letters in a text | jumlah anggota daftar, peta, atau huruf dalam teks | `panjan("kerinci")` |
| `rentan` | range: a list of consecutive numbers | daftar bilangan berurutan | `rentan(1, 6)` |
| `tambohkan` | append: add an item at the end of a list | menambah anggota di ujung daftar | `tambohkan(daftar, "x")` |
| `adea_dalon` | contains: is it in the list, map (as a key), or text? | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | `adea_dalon(daftar, "x")` |
| `tesusun` | sort: a sorted copy of a list | salinan daftar yang terurut | `tesusun([3, 1, 2])` |
| `tabalik` | reverse: a reversed copy of a list or text | salinan daftar atau teks yang terbalik | `tabalik("abc")` |
| `pcah` | split: break a text into a list | memecah teks menjadi daftar | `pcah("a,b", ",")` |
| `gabun` | join: join a list into one text | menyatukan daftar menjadi teks | `gabun(["a", "b"], "-")` |
| `bulangan_buliak` | integer: convert to a whole number | mengubah menjadi bilangan bulat | `bulangan_buliak("42")` |
| `desimal` | decimal: convert to a decimal number | mengubah menjadi bilangan desimal | `desimal("2.5")` |
| `teks` | string: convert to text | mengubah menjadi teks | `teks(12)` |
| `ntuk` | type: name the type of a value | menyebut jenis nilai | `ntuk("a")` |
| `tamboh` | add, as a function | penjumlahan sebagai fungsi | `tamboh(2, 3)` |
| `kurang` | subtract, as a function | pengurangan sebagai fungsi | `kurang(5, 2)` |
| `kali` | multiply, as a function | perkalian sebagai fungsi | `kali(2, 3)` |
| `bagi` | divide, as a function | pembagian sebagai fungsi | `bagi(7, 2)` |
| `bukiak` | open a file | membuka berkas | `bukiak("a.txt", "nulaih")` |
| `baco` | read a whole file; also the file mode `"maco"` | membaca seluruh isi berkas; juga mode `"maco"` | `baco("a.txt")` |
| `tulih` | write to a file; also the file mode `"nulaih"` | menulis ke berkas; juga mode `"nulaih"` | `tulih("a.txt", "isi")` |
| `tutauk` | close a file | menutup berkas | `tutauk(f)` |
| `ngapuh_alak` | delete a file | menghapus berkas | `ngapuh_alak("a.txt")` |
| `tantoak` | wait for some seconds | menunggu sekian detik | `tantoak(2)` |

## Reserved words

Not used yet, but they cannot be used as names, so that programs do not break in a later version.

| Sungai Penuh | Meaning | Indonesian |
|---|---|---|
| `kesalohan` | error (held back for a future feature) | kesalahan (disimpan untuk fitur berikutnya) |

## File modes

These words are passed as the second argument of `bukiak`.

| Sungai Penuh | Meaning | Indonesian | Example |
|---|---|---|---|
| `maco` | read mode: open a file for reading; used as the second argument of `bukiak` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukiak` | `bukiak("a.txt", "maco")` |
| `nulaih` | write mode: create or replace a file's contents; used as the second argument of `bukiak` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukiak` | `bukiak("a.txt", "nulaih")` |
| `tamboh` | append mode: add to the end of a file; used as the second argument of `bukiak` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukiak` | `bukiak("a.txt", "tamboh")` |

## Type names returned by `ntuk`

| Value | Result |
|---|---|
| whole number | `bilangan_buliak` |
| decimal number | `bilangan_desimal` |
| text | `tulih` |
| list | `daftar` |
| map | `kamus` |
| function | `guno` |
| no value | `kuso` |
| open file | `alak` |
| true / false | `piki` |

## Error messages

The interpreter prints these messages in Sungai Penuh's own words. Placeholders in braces are filled at runtime; the last two columns give the English and Indonesian meaning.

| Message in Sungai Penuh | English | Indonesian |
|---|---|---|
| `Fugsi butuh {arity} argumen, di bagih {count}` | The function needs {arity} arguments, got {count} | Fungsi butuh {arity} argumen, diberi {count} |
| `Fungsi {fn} butuh {arity} argumen, di bagih {count}` | Function {fn} needs {arity} arguments, got {count} | Fungsi {fn} butuh {arity} argumen, diberi {count} |
| `Di panggon fungsi teralu Daliang (lebih dari {max})` | Function calls are too deep (more than {max}). Is a function calling itself without stopping? | Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti? |
| `Di panggon fungsi teralu daliang` | Function calls are too deep | Panggilan fungsi terlalu dalam |
| `Yang di imbo idiak fungsi` | What is being called is not a function | Yang dipanggil bukan fungsi |
| `Barih {line}: header dialek idiak valid: {text}` | Line {line}: invalid dialect header: {text} | Baris {line}: header dialek tidak valid: {text} |
| `Dialek {code} idiak valid: {detail}` | Dialect {code} is not valid: {detail} | Dialek {code} tidak valid: {detail} |
| `Dialek idiak dikenal: {code}` | Unknown dialect: {code} | Dialek tidak dikenal: {code} |
| `Alak lah di tutauk: {path}` | File already closed: {path} | Berkas sudah ditutup: {path} |
| `'{fn}' butuh alak yang lah dibukiak dengan {open_fn}` | '{fn}' needs a file opened with {open_fn} | '{fn}' butuh berkas yang dibuka dengan {open_fn} |
| `Saloh alak {path}: {reason}` | File error {path}: {reason} | Kesalahan berkas {path}: {reason} |
| `Neh direktori, idiak alak: {path}` | This is a folder, not a file: {path} | Ini folder, bukan berkas: {path} |
| `Mode harus "{read}", "{write}", atau "{append}", idiak {value}` | Mode must be "{read}", "{write}", or "{append}", not {value} | Mode harus "{read}", "{write}", atau "{append}", bukan {value} |
| `Alak nio di suo: {path}` | File not found: {path} | Berkas tidak ditemukan: {path} |
| `Alak neh idiak teks UTF-8: {path}` | File is not UTF-8 text: {path} | Berkas bukan teks UTF-8: {path} |
| `'{fn}' butuh namo alak jadi teks` | '{fn}' needs a file name as text | '{fn}' butuh nama berkas berupa teks |
| `Idiak adea izin ndok alak: {path}` | No permission for file: {path} | Tidak punya izin untuk berkas: {path} |
| `Alak neh idiak ndok '{mode}', idiak isia di pake oleh '{fn}'` | This file is open for '{mode}', so it cannot be used by '{fn}' | Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}' |
| `'{fn}' hanyo buloih di dalon daftar, peta, dan teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `Ndok meriksa di dalon teks, yang dicari harus teks` | To search in text, what you search for must also be text | Untuk mencari dalam teks, yang dicari juga harus teks |
| `Fungsi {fn} butuh 1 atau 2 argumen, di bagih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanyo buloih di dalon daftar, peta, dan teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `'{fn}' hanyo ndok daftar` | '{fn}' is only for lists | '{fn}' hanya untuk daftar |
| `Fungsi {fn} butuh 1 atau 2 argumen, di bagih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `Argumen {fn} harus bilangan buliak` | The arguments of {fn} must be whole numbers | Argumen {fn} harus bilangan bulat |
| `Fungsi {fn} butuh 1, 2, atau 3 argumen, di bagih {count}` | Function {fn} needs 1 to 3 arguments, got {count} | Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count} |
| `Langkah {fn} idiak buloih 0` | The step of {fn} cannot be 0 | Langkah {fn} tidak boleh 0 |
| `Rentan teralu gdiang (maksimum {max})` | Range is too large (maximum {max}) | Jarak terlalu besar (maksimal {max}) |
| `'{fn}' hanyo ndok daftar dan teks` | '{fn}' is only for lists and text | '{fn}' hanya untuk daftar dan teks |
| `Daftar neh adea nilai yang idiak dapiak dibandingkan, jadi idiak isea tesusun` | The list contains values that cannot be compared, so it cannot be sorted | Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan |
| `Fungsi {fn} butuh 1 atau 2 argumen, di bagih {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' hanyo ndok teks` | '{fn}' is only for text | '{fn}' hanya untuk teks |
| `'{fn}' butuh bilangan detik` | '{fn}' needs a number of seconds | '{fn}' butuh bilangan detik |
| `Waktu tantoak {fn} harus antara 0 dan {max} detik` | The wait time of {fn} must be between 0 and {max} seconds | Waktu {fn} harus antara 0 dan {max} detik |
| `Barih {line}: '{word}' hanyo buloih di dalon fungsi` | Line {line}: '{word}' is only allowed inside a function | Baris {line}: '{word}' hanya boleh di dalam fungsi |
| `Impor melingka: {name}` | Circular import: {name} | Impor melingkar: {name} |
| `Dalon modul '{name}': {message}` | In '{name}': {message} | Dalam '{name}': {message} |
| `Alak nio disuo: {name}` | File not found: {name} | Berkas tidak ditemukan: {name} |
| `'{kw}' butuh namo alak jadi teks` | '{kw}' needs a file name as text | '{kw}' butuh nama berkas berupa teks |
| `Barih {line}: '{word}' hanyo buloih di dalon perulangan` | Line {line}: '{word}' is only allowed inside a loop | Baris {line}: '{word}' hanya boleh di dalam perulangan |
| `Nilai neh idiak isea diulang dengan '{for_word}'` | This value cannot be repeated with '{for_word}' | Nilai ini tidak bisa diulang dengan '{for_word}' |
| `Ndok ngulang beberapa kali, pake {range_fn}(n): {for_word} i {in_word} {range_fn}(5)` | To repeat several times, use {range_fn}(n): {for_word} i {in_word} {range_fn}(5) | Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5) |
| `'{name}' lah dideklarasikan jadi konstanta` | '{name}' is already declared as a constant | '{name}' sudah dideklarasikan sebagai konstanta |
| `'{name}' adalah konstanta ('{const_word}') dan idak isea di ubiah` | '{name}' is a constant ('{const_word}') and cannot be changed | '{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah |
| `Namo long dideklarasikan: {name} (pake '{var_word}' duleu)` | Name not declared: {name} (use '{var_word}' first) | Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu) |
| `Namo long didefinisikan: {name}` | Name not defined: {name} | Nama belum didefinisikan: {name} |
| `Teralu daliang` | Too deep | Terlalu dalam |
| `Ekspresi idiak dikenal: {op}` | Unknown expression: {op} | Ekspresi tidak dikenal: {op} |
| `Barih {line}: sisi kiri '=' harus namo atau elemen daftar` | Line {line}: the left side of '=' must be a name or a list element | Baris {line}: sisi kiri '=' harus nama atau elemen daftar |
| `Barih {line}: Karakter idiak taaw {text}` | Line {line}: unknown character {text} | Baris {line}: karakter tidak dikenal {text} |
| `Barih {line}: Urutan escape idiak dikenal: \{c}` | Line {line}: unknown escape sequence: \{c} | Baris {line}: urutan escape tidak dikenal: \{c} |
| `Barih {line}: Daarokkan {what}, disuakan {text}` | Line {line}: expected {what}, found {text} | Baris {line}: diharapkan {what}, ditemukan {text} |
| `Barih {line}: daarokkan '{word}' setelah namo, disuakan {text}` | Line {line}: expected '{word}' after the name, found {text} | Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text} |
| `Barih {line}: '{text}' adalah kato cadangan ndok fitur berikutnya` | Line {line}: '{text}' is a reserved word for a future feature | Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya |
| `Barih {line}: Blok '{try_word}' harus samo '{catch_word}' dan blok penanganan` | Line {line}: block '{try_word}' must be followed by '{catch_word}' and a handler block | Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan |
| `Barih {line}: Idiak tentau {text}` | Line {line}: unexpected {text} | Baris {line}: tidak terduga {text} |
| `Idiak isea ngubiah {value} jadi {target}` | Cannot convert {value} to {target} | Tidak bisa mengubah {value} menjadi {target} |
| `Dibagi dengan nol` | Division by zero | Pembagian dengan nol |
| `Hanyo daftar, peta, dan teks yang isea diindeks` | Only lists, maps, and text can be indexed | Hanya daftar, peta, dan teks yang bisa diindeks |
| `Indeks di lua jangkauan: {index} (panjan {length})` | Index out of range: {index} (length {length}) | Indeks di luar jangkauan: {index} (panjang {length}) |
| `Indeks harus bilangan bulat` | The index must be a whole number | Indeks harus bilangan bulat |
| `Kuncoi nio subeak: {key}` | Key not found: {key} | Kunci tidak ditemukan: {key} |
| `Kuncoi peta harus teks atau bilangan buliak` | Map keys must be text or whole numbers | Kunci peta harus teks atau bilangan bulat |
| `Tiap pasangan peta harus daftar [kuncoi, nilai]` | Each map pair must be a list [key, value] | Setiap pasangan peta harus berupa daftar [kunci, nilai] |
| `Tanda minus hanyo ndok bilangan, idiak {value}` | The minus sign is only for numbers, not {value} | Tanda minus hanya untuk bilangan, bukan {value} |
| `Operator '{op}' idiak isea dipake ke {left} dan {right}` | Operator {op} cannot be used on {left} and {right} | Operator {op} tidak bisa dipakai pada {left} dan {right} |
| `Pemisah harus teks` | The separator must be text | Pemisah harus berupa teks |
| `Teks ideak penda di ubiah per huruf` | Text cannot be changed character by character | Teks tidak bisa diubah per huruf |
