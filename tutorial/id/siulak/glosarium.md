# Glosarium

Ini glosarium lengkap untuk **Siulak** (status: `approved`, revisi 3), dibuat dari `dialects/siulak.json` dan `core/ids.json`. Glosarium ini memuat semua kata khusus, perbandingan, fungsi bawaan, kata yang dicadangkan, nama jenis, mode berkas, dan seluruh 68 pesan kesalahan dalam dialek Siulak. Untuk acuan Siulak asli, lihat [glosarium Siulak](../../id/glosarium.md).

## Kata khusus (tidak boleh dipakai sebagai nama barang)

| Siulak | Arti | English | Contoh |
|---|---|---|---|
| `barang` | variabel: wadah bernama untuk menyimpan nilai | variable: a named container that stores a value | `barang umur = 20` |
| `tetap` | konstanta: barang yang tidak boleh diubah | constant: a variable that cannot be changed | `tetap pi = 3.14` |
| `artikah` | membuat fungsi | function: define your own function | `artikah kuadrat(x) { balikkah x * x }` |
| `balikkah` | mengembalikan hasil dari fungsi | return: send a result back from a function | `balikkah x * x` |
| `kalu` | jika (percabangan) | if | `kalu x > 5 { ... }` |
| `lain` | kalau tidak; `lain kalu` = jika lainnya | else; `lain kalu` = else if | `kalu x > 5 { ... } lain { ... }` |
| `selamo` | perulangan selama syarat benar | while: repeat as long as a condition is true | `selamo i < 10 { ... }` |
| `untuk` | perulangan untuk setiap anggota | for: repeat for every item | `untuk x alem daftar { ... }` |
| `alem` | dalam (dipakai bersama `untuk`) | in (used with `untuk`) | `untuk x alem daftar { ... }` |
| `menti` | menghentikan perulangan | break: leave a loop immediately | `kalu i > 7 { menti }` |
| `teruskah` | lompat ke putaran berikutnya | continue: skip to the next round of a loop | `kalu i % 2 samo 0 { teruskah }` |
| `nyetak` | mencetak nilai | print | `nyetak "Halo"` |
| `tanyo` | membaca masukan pengguna (selalu teks) | input: read what the user types (always text) | `barang nama = tanyo()` |
| `betul` | benar | true | `barang ok = betul` |
| `salah` | salah | false | `barang ok = salah` |
| `kosong` | tidak ada nilai | null: no value | `barang x = kosong` |
| `ngan` | dan | and | `kalu a > 1 ngan b > 1 { ... }` |
| `apo` | atau | or | `kalu a > 1 apo b > 1 { ... }` |
| `idak` | bukan | not | `kalu idak ok { ... }` |
| `mulai` | awal blok, sama dengan `{` | begin a block, same as `{` | `kalu betul mulai ... abih` |
| `abih` | akhir blok, sama dengan `}` | end a block, same as `}` | `kalu betul mulai ... abih` |
| `cocokkah` | memilih satu cabang dari banyak | switch: choose one branch out of many | `cocokkah hari { kalu 1 { ... } lain { ... } }` |
| `ambik` | mengambil (memuat) berkas program lain | import: load another program file | `ambik "perkakas"` |
| `nyubo` | mencoba blok yang mungkin gagal | try: run a block that might fail | `nyubo { ... } nangkap pesan { ... }` |
| `nangkap` | menangani kesalahan dari `nyubo` | catch: handle an error from `nyubo` | `nyubo { ... } nangkap pesan { ... }` |
| `ngangkat` | memunculkan kesalahan dengan pesan | raise: signal an error with a message | `ngangkat "pesan"` |

## Kata perbandingan

Sama persis dengan simbolnya, dan boleh dicampur.

| Siulak | Arti | English | Simbol | Contoh |
|---|---|---|---|---|
| `samo` | sama dengan | equal to | `==` | `kalu a samo b { ... }` |
| `dak_samo` | tidak sama dengan | not equal to | `!=` | `kalu a dak_samo b { ... }` |
| `lebih_gedang_dari_pado` | lebih besar dari | greater than | `>` | `kalu a lebih_gedang_dari_pado b { ... }` |
| `lebih_kecik_dari_pado` | lebih kecil dari | less than | `<` | `kalu a lebih_kecik_dari_pado b { ... }` |
| `lebih_samo` | lebih besar atau sama | greater than or equal to | `>=` | `kalu a lebih_samo b { ... }` |
| `kurang_samo` | lebih kecil atau sama | less than or equal to | `<=` | `kalu a kurang_samo b { ... }` |

## Fungsi bawaan

Ini nama biasa, bukan kata khusus, jadi kamu boleh membuat barang atau fungsi dengan nama yang sama; milikmu akan dipakai di programmu.

| Siulak | Arti | English | Contoh |
|---|---|---|---|
| `daftar` | membuat daftar dari nilai-nilai | list: build a list from values | `daftar(1, 2, 3)` |
| `peta` | membuat peta (kunci dan nilai) | map / dictionary: build a map from pairs | `peta(["a", 1], ["b", 2])` |
| `panjang` | jumlah anggota daftar, peta, atau huruf dalam teks | length: number of items in a list or map, or letters in a text | `panjang("kerinci")` |
| `jarak` | daftar bilangan berurutan | range: a list of consecutive numbers | `jarak(1, 6)` |
| `nambahkah` | menambah anggota di ujung daftar | append: add an item at the end of a list | `nambahkah(daftar, "x")` |
| `isi` | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | contains: is it in the list, map (as a key), or text? | `isi(daftar, "x")` |
| `terurut` | salinan daftar yang terurut | sort: a sorted copy of a list | `terurut([3, 1, 2])` |
| `tibalik` | salinan daftar atau teks yang terbalik | reverse: a reversed copy of a list or text | `tibalik("abc")` |
| `pecah` | memecah teks menjadi daftar | split: break a text into a list | `pecah("a,b", ",")` |
| `disatu` | menyatukan daftar menjadi teks | join: join a list into one text | `disatu(["a", "b"], "-")` |
| `bilangan` | mengubah menjadi bilangan bulat | integer: convert to a whole number | `bilangan("42")` |
| `pecahan` | mengubah menjadi bilangan desimal | decimal: convert to a decimal number | `pecahan("2.5")` |
| `kato_kato` | mengubah menjadi teks | string: convert to text | `kato_kato(12)` |
| `mecem` | menyebut jenis nilai | type: name the type of a value | `mecem("a")` |
| `tambah` | penjumlahan sebagai fungsi | add, as a function | `tambah(2, 3)` |
| `kurang` | pengurangan sebagai fungsi | subtract, as a function | `kurang(5, 2)` |
| `kali` | perkalian sebagai fungsi | multiply, as a function | `kali(2, 3)` |
| `bagi` | pembagian sebagai fungsi | divide, as a function | `bagi(7, 2)` |
| `bukak` | membuka berkas | open a file | `bukak("a.txt", "tulis")` |
| `baco` | membaca seluruh isi berkas; juga mode `"baco"` | read a whole file; also the file mode `"baco"` | `baco("a.txt")` |
| `tulih` | menulis ke berkas; juga mode `"tulis"` | write to a file; also the file mode `"tulis"` | `tulih("a.txt", "isi")` |
| `tutut` | menutup berkas | close a file | `tutut(f)` |
| `apus` | menghapus berkas | delete a file | `apus("a.txt")` |
| `nantik` | menunggu sekian detik | wait for some seconds | `nantik(2)` |

## Kata yang dicadangkan

Belum dipakai, tetapi tidak boleh dipakai sebagai nama supaya program tidak rusak di versi berikutnya.

| Siulak | Arti | English |
|---|---|---|
| `kelihu` | kesalahan (disimpan untuk fitur berikutnya) | error (held back for a future feature) |

## Mode berkas

Kata-kata ini dipakai sebagai argumen kedua `bukak`.

| Siulak | Arti | English | Contoh |
|---|---|---|---|
| `baco` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukak` | read mode: open a file for reading; used as the second argument of `bukak` | `bukak("a.txt", "baco")` |
| `tulis` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukak` | write mode: create or replace a file's contents; used as the second argument of `bukak` | `bukak("a.txt", "tulis")` |
| `nambahkah` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukak` | append mode: add to the end of a file; used as the second argument of `bukak` | `bukak("a.txt", "nambahkah")` |

## Nama jenis dari `mecem`

| Nilai | Hasil |
|---|---|
| bilangan bulat | `bilangan` |
| desimal | `pecahan` |
| teks | `kato` |
| daftar | `daftar` |
| peta | `peta` |
| fungsi | `guno` |
| tidak ada nilai | `kosong` |
| berkas terbuka | `berkas` |
| benar / salah | `boolean` |

## Kesalahan

Pesan-pesan ini dicetak oleh interpreter memakai kata-kata Siulak sendiri. Placeholder dalam kurung kurawal diisi saat program berjalan; dua kolom terakhir memberi arti bahasa Inggris dan Indonesia.

| Pesan dalam Siulak | Inggris | Indonesia |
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
