# Glossary

This is the full glossary for **Semurup** (status: `approved`, revision 1), generated from `dialects/semurup.json` and `core/ids.json`. It lists every special word, comparison, built-in function, reserved word, type name, file mode, and all 68 error messages in the Semurup dialect. For the original Siulak reference, see the [Siulak glossary](../../glossary.md).

## Special words (cannot be used as variable names)

| Semurup | Meaning | Indonesian | Example |
|---|---|---|---|
| `netapka_variabel` | variable: a named container that stores a value | variabel: wadah bernama untuk menyimpan nilai | `netapka_variabel umur = 20` |
| `netapka_nilai_konstan` | constant: a variable that cannot be changed | konstanta: barang yang tidak boleh diubah | `netapka_nilai_konstan pi = 3.14` |
| `jlehka` | function: define your own function | membuat fungsi | `jlehka kuadrat(x) { balikka x * x }` |
| `balikka` | return: send a result back from a function | mengembalikan hasil dari fungsi | `balikka x * x` |
| `kalu` | if | jika (percabangan) | `kalu x > 5 { ... }` |
| `nge_lain` | else; `nge_lain kalu` = else if | kalau tidak; `nge_lain kalu` = jika lainnya | `kalu x > 5 { ... } nge_lain { ... }` |
| `selamu` | while: repeat as long as a condition is true | perulangan selama syarat benar | `selamu i < 10 { ... }` |
| `ntuk` | for: repeat for every item | perulangan untuk setiap anggota | `ntuk x dalom daftar { ... }` |
| `dalom` | in (used with `ntuk`) | dalam (dipakai bersama `ntuk`) | `ntuk x dalom daftar { ... }` |
| `benti` | break: leave a loop immediately | menghentikan perulangan | `kalu i > 7 { benti }` |
| `lanjutka` | continue: skip to the next round of a loop | lompat ke putaran berikutnya | `kalu i % 2 samu_nge 0 { lanjutka }` |
| `citak` | print | mencetak nilai | `citak "Halo"` |
| `masukka` | input: read what the user types (always text) | membaca masukan pengguna (selalu teks) | `netapka_variabel nama = masukka()` |
| `betul` | true | benar | `netapka_variabel ok = betul` |
| `salah` | false | salah | `netapka_variabel ok = salah` |
| `kosong` | null: no value | tidak ada nilai | `netapka_variabel x = kosong` |
| `dan` | and | dan | `kalu a > 1 dan b > 1 { ... }` |
| `atau` | or | atau | `kalu a > 1 atau b > 1 { ... }` |
| `idak` | not | bukan | `kalu idak ok { ... }` |
| `awal_mulai_blok` | begin a block, same as `{` | awal blok, sama dengan `{` | `kalu betul awal_mulai_blok ... akhir_blok` |
| `akhir_blok` | end a block, same as `}` | akhir blok, sama dengan `}` | `kalu betul awal_mulai_blok ... akhir_blok` |
| `cucokka` | switch: choose one branch out of many | memilih satu cabang dari banyak | `cucokka hari { kalu 1 { ... } nge_lain { ... } }` |
| `impor` | import: load another program file | mengambil (memuat) berkas program lain | `impor "perkakas"` |
| `cubo` | try: run a block that might fail | mencoba blok yang mungkin gagal | `cubo { ... } kecuali pesan { ... }` |
| `kecuali` | catch: handle an error from `cubo` | menangani kesalahan dari `cubo` | `cubo { ... } kecuali pesan { ... }` |
| `angkatka` | raise: signal an error with a message | memunculkan kesalahan dengan pesan | `angkatka "pesan"` |

## Comparison words

Exactly the same as their symbols, and the two styles can be mixed.

| Semurup | Meaning | Indonesian | Symbol | Example |
|---|---|---|---|---|
| `samu_nge` | equal to | sama dengan | `==` | `kalu a samu_nge b { ... }` |
| `nyado_samu_nge` | not equal to | tidak sama dengan | `!=` | `kalu a nyado_samu_nge b { ... }` |
| `lebih_gedang_jak` | greater than | lebih besar dari | `>` | `kalu a lebih_gedang_jak b { ... }` |
| `lebih_kecik_jak` | less than | lebih kecil dari | `<` | `kalu a lebih_kecik_jak b { ... }` |
| `lebih_gedang_atau_samu_nge` | greater than or equal to | lebih besar atau sama | `>=` | `kalu a lebih_gedang_atau_samu_nge b { ... }` |
| `lebih_kecik_atau_samu_nge` | less than or equal to | lebih kecil atau sama | `<=` | `kalu a lebih_kecik_atau_samu_nge b { ... }` |

## Built-in functions

These are ordinary names, not special words, so you may create your own variable or function with the same name; yours is used in your program.

| Semurup | Meaning | Indonesian | Example |
|---|---|---|---|
| `daftar` | list: build a list from values | membuat daftar dari nilai-nilai | `daftar(1, 2, 3)` |
| `pemetaan` | map / dictionary: build a map from pairs | membuat peta (kunci dan nilai) | `pemetaan(["a", 1], ["b", 2])` |
| `panjang` | length: number of items in a list or map, or letters in a text | jumlah anggota daftar, peta, atau huruf dalam teks | `panjang("kerinci")` |
| `rentang` | range: a list of consecutive numbers | daftar bilangan berurutan | `rentang(1, 6)` |
| `tambahka` | append: add an item at the end of a list | menambah anggota di ujung daftar | `tambahka(daftar, "x")` |
| `merikso` | contains: is it in the list, map (as a key), or text? | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | `merikso(daftar, "x")` |
| `trurut` | sort: a sorted copy of a list | salinan daftar yang terurut | `trurut([3, 1, 2])` |
| `tebalik` | reverse: a reversed copy of a list or text | salinan daftar atau teks yang terbalik | `tebalik("abc")` |
| `pecah` | split: break a text into a list | memecah teks menjadi daftar | `pecah("a,b", ",")` |
| `gabung` | join: join a list into one text | menyatukan daftar menjadi teks | `gabung(["a", "b"], "-")` |
| `bilangan_bulat` | integer: convert to a whole number | mengubah menjadi bilangan bulat | `bilangan_bulat("42")` |
| `desimal` | decimal: convert to a decimal number | mengubah menjadi bilangan desimal | `desimal("2.5")` |
| `tek` | string: convert to text | mengubah menjadi teks | `tek(12)` |
| `mecom` | type: name the type of a value | menyebut jenis nilai | `mecom("a")` |
| `tambah` | add, as a function | penjumlahan sebagai fungsi | `tambah(2, 3)` |
| `kurang` | subtract, as a function | pengurangan sebagai fungsi | `kurang(5, 2)` |
| `kali` | multiply, as a function | perkalian sebagai fungsi | `kali(2, 3)` |
| `bagi` | divide, as a function | pembagian sebagai fungsi | `bagi(7, 2)` |
| `bukak` | open a file | membuka berkas | `bukak("a.txt", "tulih")` |
| `baco` | read a whole file; also the file mode `"baco"` | membaca seluruh isi berkas; juga mode `"baco"` | `baco("a.txt")` |
| `tulih` | write to a file; also the file mode `"tulih"` | menulis ke berkas; juga mode `"tulih"` | `tulih("a.txt", "isi")` |
| `tutup` | close a file | menutup berkas | `tutup(f)` |
| `ngapus_berkas` | delete a file | menghapus berkas | `ngapus_berkas("a.txt")` |
| `nantik_sbnta_nit` | wait for some seconds | menunggu sekian detik | `nantik_sbnta_nit(2)` |

## Reserved words

Not used yet, but they cannot be used as names, so that programs do not break in a later version.

| Semurup | Meaning | Indonesian |
|---|---|---|
| `ksalahan` | error (held back for a future feature) | kesalahan (disimpan untuk fitur berikutnya) |

## File modes

These words are passed as the second argument of `bukak`.

| Semurup | Meaning | Indonesian | Example |
|---|---|---|---|
| `baco` | read mode: open a file for reading; used as the second argument of `bukak` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukak` | `bukak("a.txt", "baco")` |
| `tulih` | write mode: create or replace a file's contents; used as the second argument of `bukak` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukak` | `bukak("a.txt", "tulih")` |
| `tambah` | append mode: add to the end of a file; used as the second argument of `bukak` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukak` | `bukak("a.txt", "tambah")` |

## Type names returned by `mecom`

| Value | Result |
|---|---|
| whole number | `bilangan_bulat` |
| decimal number | `bilangan_bekoma` |
| text | `teks` |
| list | `daftar` |
| map | `kamus` |
| function | `pungsi` |
| no value | `kosong` |
| open file | `berkas` |
| true / false | `logika` |

## Error messages

The interpreter prints these messages in Semurup's own words. Placeholders in braces are filled at runtime; the last two columns give the English and Indonesian meaning.

| Message in Semurup | English | Indonesian |
|---|---|---|
| `Pungsi butuh {arity} pendapat. Dibagik {count}` | The function needs {arity} arguments, got {count} | Fungsi butuh {arity} argumen, diberi {count} |
| `Pungsi {fn} butuh {arity} pendapat, dibagik {count}` | Function {fn} needs {arity} arguments, got {count} | Fungsi {fn} butuh {arity} argumen, diberi {count} |
| `Panggilan pungsi tlalu dalam (lebih jak {max})` | Function calls are too deep (more than {max}). Is a function calling itself without stopping? | Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti? |
| `Panggilan pungsi tlalu dalam` | Function calls are too deep | Panggilan fungsi terlalu dalam |
| `Nge diimbau idak pungsi` | What is being called is not a function | Yang dipanggil bukan fungsi |
| `Barih {line}: header dialek nyado sah: {text}` | Line {line}: invalid dialect header: {text} | Baris {line}: header dialek tidak valid: {text} |
| `Dialek {code} nyado sah: {detail}` | Dialect {code} is not valid: {detail} | Dialek {code} tidak valid: {detail} |
| `Dialek nyado dikenal: {code}` | Unknown dialect: {code} | Dialek tidak dikenal: {code} |
| `Berkas lah ditutup: {path}` | File already closed: {path} | Berkas sudah ditutup: {path} |
| `'{fn}' butuh berkas yang dibukak nge {open_fn}` | '{fn}' needs a file opened with {open_fn} | '{fn}' butuh berkas yang dibuka dengan {open_fn} |
| `Ksalahan berkas {path}: {reason}` | File error {path}: {reason} | Kesalahan berkas {path}: {reason} |
| `Ini folder, idak berkas: {path}` | This is a folder, not a file: {path} | Ini folder, bukan berkas: {path} |
| `Mode harus "{read}", "{write}", atau "{append}", idak {value}` | Mode must be "{read}", "{write}", or "{append}", not {value} | Mode harus "{read}", "{write}", atau "{append}", bukan {value} |
| `Berkas nyado besubok: {path}` | File not found: {path} | Berkas tidak ditemukan: {path} |
| `Berkas idak teks UTF-8: {path}` | File is not UTF-8 text: {path} | Berkas bukan teks UTF-8: {path} |
| `'{fn}' butuh gela berkas jadi teks` | '{fn}' needs a file name as text | '{fn}' butuh nama berkas berupa teks |
| `Idak ado izin kek berkas: {path}` | No permission for file: {path} | Tidak punya izin untuk berkas: {path} |
| `Berkas ini dibukak untuk '{mode}', nyendak dipakai di '{fn}'` | This file is open for '{mode}', so it cannot be used by '{fn}' | Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}' |
| `'{fn}' cuma untuk daftar, kamus, dan teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `Untuk merikso dalom teks, yang dicari harus teks` | To search in text, what you search for must also be text | Untuk mencari dalam teks, yang dicari juga harus teks |
| `Pungsi {fn} butuh 1 atau 2 pendapat, dibagik {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' cuma untuk daftar, kamus, dan teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `'{fn}' cuma untuk daftar` | '{fn}' is only for lists | '{fn}' hanya untuk daftar |
| `Pungsi {fn} butuh 1 atau 2 pendapat, dibagik {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `Pendapat {fn} harus bilangan bulat` | The arguments of {fn} must be whole numbers | Argumen {fn} harus bilangan bulat |
| `Pungsi {fn} butuh 1, 2, atau 3 pendapat, dibagik {count}` | Function {fn} needs 1 to 3 arguments, got {count} | Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count} |
| `Langkah {fn} idak bulih 0` | The step of {fn} cannot be 0 | Langkah {fn} tidak boleh 0 |
| `Rentang tlalu gedang (pali banyak {max})` | Range is too large (maximum {max}) | Jarak terlalu besar (maksimal {max}) |
| `'{fn}' cuma untuk daftar dan teks` | '{fn}' is only for lists and text | '{fn}' hanya untuk daftar dan teks |
| `Daftar ado nilai yang idak bisa dibandingkan, jadi idak bisa trurut` | The list contains values that cannot be compared, so it cannot be sorted | Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan |
| `Pungsi {fn} butuh 1 atau 2 pendapat, dibagik {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' cuma untuk teks` | '{fn}' is only for text | '{fn}' hanya untuk teks |
| `'{fn}' butuh bilangan detik` | '{fn}' needs a number of seconds | '{fn}' butuh bilangan detik |
| `Waktu nantik {fn} harus antara 0 dan {max} detik` | The wait time of {fn} must be between 0 and {max} seconds | Waktu {fn} harus antara 0 dan {max} detik |
| `Barih {line}: '{word}' Cuma bulih dalom pungsi` | Line {line}: '{word}' is only allowed inside a function | Baris {line}: '{word}' hanya boleh di dalam fungsi |
| `Impor melingkar: {name}` | Circular import: {name} | Impor melingkar: {name} |
| `Dalom modul '{name}': {message}` | In '{name}': {message} | Dalam '{name}': {message} |
| `Berkas nyado besubok: {name}` | File not found: {name} | Berkas tidak ditemukan: {name} |
| `'{kw}' butuh gela berkas jadi teks` | '{kw}' needs a file name as text | '{kw}' butuh nama berkas berupa teks |
| `Barih {line}: '{word}' Cuma bulih dalom perulangan` | Line {line}: '{word}' is only allowed inside a loop | Baris {line}: '{word}' hanya boleh di dalam perulangan |
| `Nilai ini idak bisa diulang nge '{for_word}'` | This value cannot be repeated with '{for_word}' | Nilai ini tidak bisa diulang dengan '{for_word}' |
| `Untuk ngulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5)` | To repeat several times, use {range_fn}(n): {for_word} i {in_word} {range_fn}(5) | Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5) |
| `'{name}' lah diumumka jadi nilai konstan` | '{name}' is already declared as a constant | '{name}' sudah dideklarasikan sebagai konstanta |
| `'{name}' tu pasti ('{const_word}') dan dak bisa dituka` | '{name}' is a constant ('{const_word}') and cannot be changed | '{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah |
| `Gela lun diumumka: {name} (pakai '{var_word}' dulu)` | Name not declared: {name} (use '{var_word}' first) | Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu) |
| `Gela lun didefinisi: {name}` | Name not defined: {name} | Nama belum didefinisikan: {name} |
| `Tlalu dalam` | Too deep | Terlalu dalam |
| `Ekspresi nyado dikenal: {op}` | Unknown expression: {op} | Ekspresi tidak dikenal: {op} |
| `Barih {line}: sisi kiri '=' harus gela atau elemen daftar` | Line {line}: the left side of '=' must be a name or a list element | Baris {line}: sisi kiri '=' harus nama atau elemen daftar |
| `Barih {line}: Karakter nyado dikenal {text}` | Line {line}: unknown character {text} | Baris {line}: karakter tidak dikenal {text} |
| `Barih {line}: Urutan escape idak dikenal: \{c}` | Line {line}: unknown escape sequence: \{c} | Baris {line}: urutan escape tidak dikenal: \{c} |
| `Barih {line}: Diharapka {what}, besubok {text}` | Line {line}: expected {what}, found {text} | Baris {line}: diharapkan {what}, ditemukan {text} |
| `Barih {line}: diharapka '{word}' setelah gela, besubok {text}` | Line {line}: expected '{word}' after the name, found {text} | Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text} |
| `Barih {line}: '{text}' adolah kato cadangan untuk fitur berikutnya` | Line {line}: '{text}' is a reserved word for a future feature | Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya |
| `Barih {line}: Blok '{try_word}' harus dituhut '{catch_word}' dan blok penanganan` | Line {line}: block '{try_word}' must be followed by '{catch_word}' and a handler block | Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan |
| `Barih {line}: Idak nyangko {text}` | Line {line}: unexpected {text} | Baris {line}: tidak terduga {text} |
| `Idak bisa ngubah {value} jadi {target}` | Cannot convert {value} to {target} | Tidak bisa mengubah {value} menjadi {target} |
| `Pembagian nge nol` | Division by zero | Pembagian dengan nol |
| `Cuma daftar, kamus, dan teks yang bisa diindeks` | Only lists, maps, and text can be indexed | Hanya daftar, peta, dan teks yang bisa diindeks |
| `Indeks nyado tejangka: {index} (panjang {length})` | Index out of range: {index} (length {length}) | Indeks di luar jangkauan: {index} (panjang {length}) |
| `Indeks harus bilangan bulat` | The index must be a whole number | Indeks harus bilangan bulat |
| `Kunci nyado besubok: {key}` | Key not found: {key} | Kunci tidak ditemukan: {key} |
| `Kunci peta harus teks atau bilangan bulat` | Map keys must be text or whole numbers | Kunci peta harus teks atau bilangan bulat |
| `Setiap pasangan peta harus daftar [kunci, nilai]` | Each map pair must be a list [key, value] | Setiap pasangan peta harus berupa daftar [kunci, nilai] |
| `Tanda minus cuma untuk bilangan, idak {value}` | The minus sign is only for numbers, not {value} | Tanda minus hanya untuk bilangan, bukan {value} |
| `Operator {op} nyendak dipakai kek {left} dan {right}` | Operator {op} cannot be used on {left} and {right} | Operator {op} tidak bisa dipakai pada {left} dan {right} |
| `Pemisah harus teks` | The separator must be text | Pemisah harus berupa teks |
| `Teks nyendak diubah per hurup` | Text cannot be changed character by character | Teks tidak bisa diubah per huruf |
