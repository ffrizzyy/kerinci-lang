# Glosarium

Ini glosarium lengkap untuk **Sungai Penuh** (status: `approved`, revisi 1), dibuat dari `dialects/sungai-penuh.json` dan `core/ids.json`. Glosarium ini memuat semua kata khusus, perbandingan, fungsi bawaan, kata yang dicadangkan, nama jenis, mode berkas, dan seluruh 68 pesan kesalahan dalam dialek Sungai Penuh. Untuk acuan Siulak asli, lihat [glosarium Siulak](../../id/glosarium.md).

## Kata khusus (tidak boleh dipakai sebagai nama barang)

| Sungai Penuh | Arti | English | Contoh |
|---|---|---|---|
| `adot` | variabel: wadah bernama untuk menyimpan nilai | variable: a named container that stores a value | `adot umur = 20` |
| `adot_konstanta` | konstanta: barang yang tidak boleh diubah | constant: a variable that cannot be changed | `adot_konstanta pi = 3.14` |
| `arti` | membuat fungsi | function: define your own function | `arti kuadrat(x) { balikkan x * x }` |
| `balikkan` | mengembalikan hasil dari fungsi | return: send a result back from a function | `balikkan x * x` |
| `kalo` | jika (percabangan) | if | `kalo x > 5 { ... }` |
| `laingnyo` | kalau tidak; `laingnyo kalo` = jika lainnya | else; `laingnyo kalo` = else if | `kalo x > 5 { ... } laingnyo { ... }` |
| `salamo` | perulangan selama syarat benar | while: repeat as long as a condition is true | `salamo i < 10 { ... }` |
| `ndok` | perulangan untuk setiap anggota | for: repeat for every item | `ndok x dalon daftar { ... }` |
| `dalon` | dalam (dipakai bersama `ndok`) | in (used with `ndok`) | `ndok x dalon daftar { ... }` |
| `ntai` | menghentikan perulangan | break: leave a loop immediately | `kalo i > 7 { ntai }` |
| `lanjauk` | lompat ke putaran berikutnya | continue: skip to the next round of a loop | `kalo i % 2 samang_ntuk 0 { lanjauk }` |
| `bniakan` | mencetak nilai | print | `bniakan "Halo"` |
| `tamokkan` | membaca masukan pengguna (selalu teks) | input: read what the user types (always text) | `adot nama = tamokkan()` |
| `bnia` | benar | true | `adot ok = bnia` |
| `salah` | salah | false | `adot ok = salah` |
| `kuso` | tidak ada nilai | null: no value | `adot x = kuso` |
| `ngan` | dan | and | `kalo a > 1 ngan b > 1 { ... }` |
| `atau` | atau | or | `kalo a > 1 atau b > 1 { ... }` |
| `nio` | bukan | not | `kalo nio ok { ... }` |
| `bukiak_blok` | awal blok, sama dengan `{` | begin a block, same as `{` | `kalo bnia bukiak_blok ... tutauk_blok` |
| `tutauk_blok` | akhir blok, sama dengan `}` | end a block, same as `}` | `kalo bnia bukiak_blok ... tutauk_blok` |
| `kirokan` | memilih satu cabang dari banyak | switch: choose one branch out of many | `kirokan hari { kalo 1 { ... } laingnyo { ... } }` |
| `impor` | mengambil (memuat) berkas program lain | import: load another program file | `impor "perkakas"` |
| `cubo` | mencoba blok yang mungkin gagal | try: run a block that might fail | `cubo { ... } tangkak pesan { ... }` |
| `tangkak` | menangani kesalahan dari `cubo` | catch: handle an error from `cubo` | `cubo { ... } tangkak pesan { ... }` |
| `imbehkan` | memunculkan kesalahan dengan pesan | raise: signal an error with a message | `imbehkan "pesan"` |

## Kata perbandingan

Sama persis dengan simbolnya, dan boleh dicampur.

| Sungai Penuh | Arti | English | Simbol | Contoh |
|---|---|---|---|---|
| `samang_ntuk` | sama dengan | equal to | `==` | `kalo a samang_ntuk b { ... }` |
| `idak_suman_ntuk` | tidak sama dengan | not equal to | `!=` | `kalo a idak_suman_ntuk b { ... }` |
| `lbih_gdiang` | lebih besar dari | greater than | `>` | `kalo a lbih_gdiang b { ... }` |
| `lbih_nek` | lebih kecil dari | less than | `<` | `kalo a lbih_nek b { ... }` |
| `lbih_gdiang_atau_suman_ntuk` | lebih besar atau sama | greater than or equal to | `>=` | `kalo a lbih_gdiang_atau_suman_ntuk b { ... }` |
| `lbih_nek_atau_sumang_ntuk` | lebih kecil atau sama | less than or equal to | `<=` | `kalo a lbih_nek_atau_sumang_ntuk b { ... }` |

## Fungsi bawaan

Ini nama biasa, bukan kata khusus, jadi kamu boleh membuat barang atau fungsi dengan nama yang sama; milikmu akan dipakai di programmu.

| Sungai Penuh | Arti | English | Contoh |
|---|---|---|---|
| `daftar` | membuat daftar dari nilai-nilai | list: build a list from values | `daftar(1, 2, 3)` |
| `peta` | membuat peta (kunci dan nilai) | map / dictionary: build a map from pairs | `peta(["a", 1], ["b", 2])` |
| `panjan` | jumlah anggota daftar, peta, atau huruf dalam teks | length: number of items in a list or map, or letters in a text | `panjan("kerinci")` |
| `rentan` | daftar bilangan berurutan | range: a list of consecutive numbers | `rentan(1, 6)` |
| `tambohkan` | menambah anggota di ujung daftar | append: add an item at the end of a list | `tambohkan(daftar, "x")` |
| `adea_dalon` | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | contains: is it in the list, map (as a key), or text? | `adea_dalon(daftar, "x")` |
| `tesusun` | salinan daftar yang terurut | sort: a sorted copy of a list | `tesusun([3, 1, 2])` |
| `tabalik` | salinan daftar atau teks yang terbalik | reverse: a reversed copy of a list or text | `tabalik("abc")` |
| `pcah` | memecah teks menjadi daftar | split: break a text into a list | `pcah("a,b", ",")` |
| `gabun` | menyatukan daftar menjadi teks | join: join a list into one text | `gabun(["a", "b"], "-")` |
| `bulangan_buliak` | mengubah menjadi bilangan bulat | integer: convert to a whole number | `bulangan_buliak("42")` |
| `desimal` | mengubah menjadi bilangan desimal | decimal: convert to a decimal number | `desimal("2.5")` |
| `teks` | mengubah menjadi teks | string: convert to text | `teks(12)` |
| `ntuk` | menyebut jenis nilai | type: name the type of a value | `ntuk("a")` |
| `tamboh` | penjumlahan sebagai fungsi | add, as a function | `tamboh(2, 3)` |
| `kurang` | pengurangan sebagai fungsi | subtract, as a function | `kurang(5, 2)` |
| `kali` | perkalian sebagai fungsi | multiply, as a function | `kali(2, 3)` |
| `bagi` | pembagian sebagai fungsi | divide, as a function | `bagi(7, 2)` |
| `bukiak` | membuka berkas | open a file | `bukiak("a.txt", "nulaih")` |
| `baco` | membaca seluruh isi berkas; juga mode `"maco"` | read a whole file; also the file mode `"maco"` | `baco("a.txt")` |
| `tulih` | menulis ke berkas; juga mode `"nulaih"` | write to a file; also the file mode `"nulaih"` | `tulih("a.txt", "isi")` |
| `tutauk` | menutup berkas | close a file | `tutauk(f)` |
| `ngapuh_alak` | menghapus berkas | delete a file | `ngapuh_alak("a.txt")` |
| `tantoak` | menunggu sekian detik | wait for some seconds | `tantoak(2)` |

## Kata yang dicadangkan

Belum dipakai, tetapi tidak boleh dipakai sebagai nama supaya program tidak rusak di versi berikutnya.

| Sungai Penuh | Arti | English |
|---|---|---|
| `kesalohan` | kesalahan (disimpan untuk fitur berikutnya) | error (held back for a future feature) |

## Mode berkas

Kata-kata ini dipakai sebagai argumen kedua `bukiak`.

| Sungai Penuh | Arti | English | Contoh |
|---|---|---|---|
| `maco` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukiak` | read mode: open a file for reading; used as the second argument of `bukiak` | `bukiak("a.txt", "maco")` |
| `nulaih` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukiak` | write mode: create or replace a file's contents; used as the second argument of `bukiak` | `bukiak("a.txt", "nulaih")` |
| `tamboh` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukiak` | append mode: add to the end of a file; used as the second argument of `bukiak` | `bukiak("a.txt", "tamboh")` |

## Nama jenis dari `ntuk`

| Nilai | Hasil |
|---|---|
| bilangan bulat | `bilangan_buliak` |
| desimal | `bilangan_desimal` |
| teks | `tulih` |
| daftar | `daftar` |
| peta | `kamus` |
| fungsi | `guno` |
| tidak ada nilai | `kuso` |
| berkas terbuka | `alak` |
| benar / salah | `piki` |

## Kesalahan

Pesan-pesan ini dicetak oleh interpreter memakai kata-kata Sungai Penuh sendiri. Placeholder dalam kurung kurawal diisi saat program berjalan; dua kolom terakhir memberi arti bahasa Inggris dan Indonesia.

| Pesan dalam Sungai Penuh | Inggris | Indonesia |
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
