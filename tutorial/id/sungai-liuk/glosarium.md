# Glosarium

Ini glosarium lengkap untuk **Sungai Liuk** (status: `approved`, revisi 1), dibuat dari `dialects/sungai-liuk.json` dan `core/ids.json`. Glosarium ini memuat semua kata khusus, perbandingan, fungsi bawaan, kata yang dicadangkan, nama jenis, mode berkas, dan seluruh 68 pesan kesalahan dalam dialek Sungai Liuk. Untuk acuan Siulak asli, lihat [glosarium Siulak](../../id/glosarium.md).

## Kata khusus (tidak boleh dipakai sebagai nama barang)

| Sungai Liuk | Arti | English | Contoh |
|---|---|---|---|
| `jeloehkan_variable` | variabel: wadah bernama untuk menyimpan nilai | variable: a named container that stores a value | `jeloehkan_variable umur = 20` |
| `jeloehkan_konstan` | konstanta: barang yang tidak boleh diubah | constant: a variable that cannot be changed | `jeloehkan_konstan pi = 3.14` |
| `jeloeh` | membuat fungsi | function: define your own function | `jeloeh kuadrat(x) { baloik x * x }` |
| `baloik` | mengembalikan hasil dari fungsi | return: send a result back from a function | `baloik x * x` |
| `kalu` | jika (percabangan) | if | `kalu x > 5 { ... }` |
| `laing` | kalau tidak; `laing kalu` = jika lainnya | else; `laing kalu` = else if | `kalu x > 5 { ... } laing { ... }` |
| `selamu` | perulangan selama syarat benar | while: repeat as long as a condition is true | `selamu i < 10 { ... }` |
| `untuk` | perulangan untuk setiap anggota | for: repeat for every item | `untuk x dalong daftar { ... }` |
| `dalong` | dalam (dipakai bersama `untuk`) | in (used with `untuk`) | `untuk x dalong daftar { ... }` |
| `sudeah` | menghentikan perulangan | break: leave a loop immediately | `kalu i > 7 { sudeah }` |
| `lanjut` | lompat ke putaran berikutnya | continue: skip to the next round of a loop | `kalu i % 2 samu_dengu 0 { lanjut }` |
| `cetak` | mencetak nilai | print | `cetak "Halo"` |
| `masukan` | membaca masukan pengguna (selalu teks) | input: read what the user types (always text) | `jeloehkan_variable nama = masukan()` |
| `betew` | benar | true | `jeloehkan_variable ok = betew` |
| `saloah` | salah | false | `jeloehkan_variable ok = saloah` |
| `kusaw` | tidak ada nilai | null: no value | `jeloehkan_variable x = kusaw` |
| `dengu` | dan | and | `kalu a > 1 dengu b > 1 { ... }` |
| `atu` | atau | or | `kalu a > 1 atu b > 1 { ... }` |
| `ideak` | bukan | not | `kalu ideak ok { ... }` |
| `awal_blok_kode` | awal blok, sama dengan `{` | begin a block, same as `{` | `kalu betew awal_blok_kode ... akhir_blok_kode` |
| `akhir_blok_kode` | akhir blok, sama dengan `}` | end a block, same as `}` | `kalu betew awal_blok_kode ... akhir_blok_kode` |
| `pilih` | memilih satu cabang dari banyak | switch: choose one branch out of many | `pilih hari { kalu 1 { ... } laing { ... } }` |
| `ambaik` | mengambil (memuat) berkas program lain | import: load another program file | `ambaik "perkakas"` |
| `cubeo` | mencoba blok yang mungkin gagal | try: run a block that might fail | `cubeo { ... } kecuali pesan { ... }` |
| `kecuali` | menangani kesalahan dari `cubeo` | catch: handle an error from `cubeo` | `cubeo { ... } kecuali pesan { ... }` |
| `muncul` | memunculkan kesalahan dengan pesan | raise: signal an error with a message | `muncul "pesan"` |

## Kata perbandingan

Sama persis dengan simbolnya, dan boleh dicampur.

| Sungai Liuk | Arti | English | Simbol | Contoh |
|---|---|---|---|---|
| `samu_dengu` | sama dengan | equal to | `==` | `kalu a samu_dengu b { ... }` |
| `ideak_samu_dengu` | tidak sama dengan | not equal to | `!=` | `kalu a ideak_samu_dengu b { ... }` |
| `lebih_gedea_daripadu` | lebih besar dari | greater than | `>` | `kalu a lebih_gedea_daripadu b { ... }` |
| `lebih_nik_daripadu` | lebih kecil dari | less than | `<` | `kalu a lebih_nik_daripadu b { ... }` |
| `lebih_gedea_atau_samu_dengu` | lebih besar atau sama | greater than or equal to | `>=` | `kalu a lebih_gedea_atau_samu_dengu b { ... }` |
| `lebih_nik_atau_samu_dengu` | lebih kecil atau sama | less than or equal to | `<=` | `kalu a lebih_nik_atau_samu_dengu b { ... }` |

## Fungsi bawaan

Ini nama biasa, bukan kata khusus, jadi kamu boleh membuat barang atau fungsi dengan nama yang sama; milikmu akan dipakai di programmu.

| Sungai Liuk | Arti | English | Contoh |
|---|---|---|---|
| `daftar` | membuat daftar dari nilai-nilai | list: build a list from values | `daftar(1, 2, 3)` |
| `peta` | membuat peta (kunci dan nilai) | map / dictionary: build a map from pairs | `peta(["a", 1], ["b", 2])` |
| `panjong` | jumlah anggota daftar, peta, atau huruf dalam teks | length: number of items in a list or map, or letters in a text | `panjong("kerinci")` |
| `jarak` | daftar bilangan berurutan | range: a list of consecutive numbers | `jarak(1, 6)` |
| `tambuh` | menambah anggota di ujung daftar | append: add an item at the end of a list | `tambuh(daftar, "x")` |
| `isi` | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | contains: is it in the list, map (as a key), or text? | `isi(daftar, "x")` |
| `tesusun` | salinan daftar yang terurut | sort: a sorted copy of a list | `tesusun([3, 1, 2])` |
| `tebaloik` | salinan daftar atau teks yang terbalik | reverse: a reversed copy of a list or text | `tebaloik("abc")` |
| `pisah` | memecah teks menjadi daftar | split: break a text into a list | `pisah("a,b", ",")` |
| `disatu` | menyatukan daftar menjadi teks | join: join a list into one text | `disatu(["a", "b"], "-")` |
| `bilangan_buloik` | mengubah menjadi bilangan bulat | integer: convert to a whole number | `bilangan_buloik("42")` |
| `desimal` | mengubah menjadi bilangan desimal | decimal: convert to a decimal number | `desimal("2.5")` |
| `katu` | mengubah menjadi teks | string: convert to text | `katu(12)` |
| `tipe` | menyebut jenis nilai | type: name the type of a value | `tipe("a")` |
| `tambah` | penjumlahan sebagai fungsi | add, as a function | `tambah(2, 3)` |
| `kuhang` | pengurangan sebagai fungsi | subtract, as a function | `kuhang(5, 2)` |
| `kali` | perkalian sebagai fungsi | multiply, as a function | `kali(2, 3)` |
| `bagi` | pembagian sebagai fungsi | divide, as a function | `bagi(7, 2)` |
| `bukeak` | membuka berkas | open a file | `bukeak("a.txt", "tulas")` |
| `bacew` | membaca seluruh isi berkas; juga mode `"baceo"` | read a whole file; also the file mode `"baceo"` | `bacew("a.txt")` |
| `tulas` | menulis ke berkas; juga mode `"tulas"` | write to a file; also the file mode `"tulas"` | `tulas("a.txt", "isi")` |
| `tutamp` | menutup berkas | close a file | `tutamp(f)` |
| `ngapus_berkas` | menghapus berkas | delete a file | `ngapus_berkas("a.txt")` |
| `nantaik` | menunggu sekian detik | wait for some seconds | `nantaik(2)` |

## Kata yang dicadangkan

Belum dipakai, tetapi tidak boleh dipakai sebagai nama supaya program tidak rusak di versi berikutnya.

| Sungai Liuk | Arti | English |
|---|---|---|
| `eror` | kesalahan (disimpan untuk fitur berikutnya) | error (held back for a future feature) |

## Mode berkas

Kata-kata ini dipakai sebagai argumen kedua `bukeak`.

| Sungai Liuk | Arti | English | Contoh |
|---|---|---|---|
| `baceo` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukeak` | read mode: open a file for reading; used as the second argument of `bukeak` | `bukeak("a.txt", "baceo")` |
| `tulas` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukeak` | write mode: create or replace a file's contents; used as the second argument of `bukeak` | `bukeak("a.txt", "tulas")` |
| `tambuh` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukeak` | append mode: add to the end of a file; used as the second argument of `bukeak` | `bukeak("a.txt", "tambuh")` |

## Nama jenis dari `tipe`

| Nilai | Hasil |
|---|---|
| bilangan bulat | `bilangan_buloik` |
| desimal | `bilangan_desimal` |
| teks | `katu` |
| daftar | `daftar` |
| peta | `kamus` |
| fungsi | `gunuk` |
| tidak ada nilai | `kusaw` |
| berkas terbuka | `berkas` |
| benar / salah | `boolean` |

## Kesalahan

Pesan-pesan ini dicetak oleh interpreter memakai kata-kata Sungai Liuk sendiri. Placeholder dalam kurung kurawal diisi saat program berjalan; dua kolom terakhir memberi arti bahasa Inggris dan Indonesia.

| Pesan dalam Sungai Liuk | Inggris | Indonesia |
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
