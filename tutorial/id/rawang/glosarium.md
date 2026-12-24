# Glosarium

Ini glosarium lengkap untuk **Rawang** (status: `approved`, revisi 2), dibuat dari `dialects/rawang.json` dan `core/ids.json`. Glosarium ini memuat semua kata khusus, perbandingan, fungsi bawaan, kata yang dicadangkan, nama jenis, mode berkas, dan seluruh 68 pesan kesalahan dalam dialek Rawang. Untuk acuan Siulak asli, lihat [glosarium Siulak](../../id/glosarium.md).

## Kata khusus (tidak boleh dipakai sebagai nama barang)

| Rawang | Arti | English | Contoh |
|---|---|---|---|
| `mendeklerasikan_ubeh` | variabel: wadah bernama untuk menyimpan nilai | variable: a named container that stores a value | `mendeklerasikan_ubeh umur = 20` |
| `mendeklerasikan_konstanta` | konstanta: barang yang tidak boleh diubah | constant: a variable that cannot be changed | `mendeklerasikan_konstanta pi = 3.14` |
| `artui` | membuat fungsi | function: define your own function | `artui kuadrat(x) { bageuh_baluik x * x }` |
| `bageuh_baluik` | mengembalikan hasil dari fungsi | return: send a result back from a function | `bageuh_baluik x * x` |
| `kalew` | jika (percabangan) | if | `kalew x > 5 { ... }` |
| `anu_laing` | kalau tidak; `anu_laing kalew` = jika lainnya | else; `anu_laing kalew` = else if | `kalew x > 5 { ... } anu_laing { ... }` |
| `bape_lamiw` | perulangan selama syarat benar | while: repeat as long as a condition is true | `bape_lamiw i < 10 { ... }` |
| `ndek` | perulangan untuk setiap anggota | for: repeat for every item | `ndek x dali daftar { ... }` |
| `dali` | dalam (dipakai bersama `ndek`) | in (used with `ndek`) | `ndek x dali daftar { ... }` |
| `nto` | menghentikan perulangan | break: leave a loop immediately | `kalew i > 7 { nto }` |
| `terauh` | lompat ke putaran berikutnya | continue: skip to the next round of a loop | `kalew i % 2 samiw_janggi 0 { terauh }` |
| `nyitek` | mencetak nilai | print | `nyitek "Halo"` |
| `tamek` | membaca masukan pengguna (selalu teks) | input: read what the user types (always text) | `mendeklerasikan_ubeh nama = tamek()` |
| `betoi` | benar | true | `mendeklerasikan_ubeh ok = betoi` |
| `salauh` | salah | false | `mendeklerasikan_ubeh ok = salauh` |
| `kusau` | tidak ada nilai | null: no value | `mendeklerasikan_ubeh x = kusau` |
| `jangi` | dan | and | `kalew a > 1 jangi b > 1 { ... }` |
| `atau` | atau | or | `kalew a > 1 atau b > 1 { ... }` |
| `idok` | bukan | not | `kalew idok ok { ... }` |
| `bukek_blok` | awal blok, sama dengan `{` | begin a block, same as `{` | `kalew betoi bukek_blok ... tutangk_blok` |
| `tutangk_blok` | akhir blok, sama dengan `}` | end a block, same as `}` | `kalew betoi bukek_blok ... tutangk_blok` |
| `cuceukkan` | memilih satu cabang dari banyak | switch: choose one branch out of many | `cuceukkan hari { kalew 1 { ... } anu_laing { ... } }` |
| `impor` | mengambil (memuat) berkas program lain | import: load another program file | `impor "perkakas"` |
| `cube` | mencoba blok yang mungkin gagal | try: run a block that might fail | `cube { ... } selaing pesan { ... }` |
| `selaing` | menangani kesalahan dari `cube` | catch: handle an error from `cube` | `cube { ... } selaing pesan { ... }` |
| `tuok` | memunculkan kesalahan dengan pesan | raise: signal an error with a message | `tuok "pesan"` |

## Kata perbandingan

Sama persis dengan simbolnya, dan boleh dicampur.

| Rawang | Arti | English | Simbol | Contoh |
|---|---|---|---|---|
| `samiw_janggi` | sama dengan | equal to | `==` | `kalew a samiw_janggi b { ... }` |
| `idok_samiw_jangi` | tidak sama dengan | not equal to | `!=` | `kalew a idok_samiw_jangi b { ... }` |
| `lebuih_gedo_jangi` | lebih besar dari | greater than | `>` | `kalew a lebuih_gedo_jangi b { ... }` |
| `lebuih_nek_jangi` | lebih kecil dari | less than | `<` | `kalew a lebuih_nek_jangi b { ... }` |
| `lebuih_gedo_atau_samiu_jangi` | lebih besar atau sama | greater than or equal to | `>=` | `kalew a lebuih_gedo_atau_samiu_jangi b { ... }` |
| `lebuih_nek_atau_samiu_jangi` | lebih kecil atau sama | less than or equal to | `<=` | `kalew a lebuih_nek_atau_samiu_jangi b { ... }` |

## Fungsi bawaan

Ini nama biasa, bukan kata khusus, jadi kamu boleh membuat barang atau fungsi dengan nama yang sama; milikmu akan dipakai di programmu.

| Rawang | Arti | English | Contoh |
|---|---|---|---|
| `daftar` | membuat daftar dari nilai-nilai | list: build a list from values | `daftar(1, 2, 3)` |
| `pemetaan` | membuat peta (kunci dan nilai) | map / dictionary: build a map from pairs | `pemetaan(["a", 1], ["b", 2])` |
| `panjau` | jumlah anggota daftar, peta, atau huruf dalam teks | length: number of items in a list or map, or letters in a text | `panjau("kerinci")` |
| `rentang` | daftar bilangan berurutan | range: a list of consecutive numbers | `rentang(1, 6)` |
| `tambeh_baluik` | menambah anggota di ujung daftar | append: add an item at the end of a list | `tambeh_baluik(daftar, "x")` |
| `meriseuh` | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | contains: is it in the list, map (as a key), or text? | `meriseuh(daftar, "x")` |
| `tesusang` | salinan daftar yang terurut | sort: a sorted copy of a list | `tesusang([3, 1, 2])` |
| `tebaleuk` | salinan daftar atau teks yang terbalik | reverse: a reversed copy of a list or text | `tebaleuk("abc")` |
| `pecauh` | memecah teks menjadi daftar | split: break a text into a list | `pecauh("a,b", ",")` |
| `selumpok` | menyatukan daftar menjadi teks | join: join a list into one text | `selumpok(["a", "b"], "-")` |
| `bilange_bulauk` | mengubah menjadi bilangan bulat | integer: convert to a whole number | `bilange_bulauk("42")` |
| `decimal` | mengubah menjadi bilangan desimal | decimal: convert to a decimal number | `decimal("2.5")` |
| `teks` | mengubah menjadi teks | string: convert to text | `teks(12)` |
| `tipe` | menyebut jenis nilai | type: name the type of a value | `tipe("a")` |
| `tambeh` | penjumlahan sebagai fungsi | add, as a function | `tambeh(2, 3)` |
| `kurang` | pengurangan sebagai fungsi | subtract, as a function | `kurang(5, 2)` |
| `kalui` | perkalian sebagai fungsi | multiply, as a function | `kalui(2, 3)` |
| `bagui` | pembagian sebagai fungsi | divide, as a function | `bagui(7, 2)` |
| `bukek` | membuka berkas | open a file | `bukek("a.txt", "nuloh")` |
| `baco` | membaca seluruh isi berkas; juga mode `"baco"` | read a whole file; also the file mode `"baco"` | `baco("a.txt")` |
| `tuloh` | menulis ke berkas; juga mode `"nuloh"` | write to a file; also the file mode `"nuloh"` | `tuloh("a.txt", "isi")` |
| `tutangk` | menutup berkas | close a file | `tutangk(f)` |
| `ngapuih_berkas` | menghapus berkas | delete a file | `ngapuih_berkas("a.txt")` |
| `tantok_bento` | menunggu sekian detik | wait for some seconds | `tantok_bento(2)` |

## Kata yang dicadangkan

Belum dipakai, tetapi tidak boleh dipakai sebagai nama supaya program tidak rusak di versi berikutnya.

| Rawang | Arti | English |
|---|---|---|
| `kesalahe` | kesalahan (disimpan untuk fitur berikutnya) | error (held back for a future feature) |

## Mode berkas

Kata-kata ini dipakai sebagai argumen kedua `bukek`.

| Rawang | Arti | English | Contoh |
|---|---|---|---|
| `baco` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukek` | read mode: open a file for reading; used as the second argument of `bukek` | `bukek("a.txt", "baco")` |
| `nuloh` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukek` | write mode: create or replace a file's contents; used as the second argument of `bukek` | `bukek("a.txt", "nuloh")` |
| `tambeh` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukek` | append mode: add to the end of a file; used as the second argument of `bukek` | `bukek("a.txt", "tambeh")` |

## Nama jenis dari `tipe`

| Nilai | Hasil |
|---|---|
| bilangan bulat | `bilange_bulauk` |
| desimal | `bilange_decimal` |
| teks | `teks` |
| daftar | `daftar` |
| peta | `kamus` |
| fungsi | `fungsui` |
| tidak ada nilai | `kusau` |
| berkas terbuka | `berkas` |
| benar / salah | `betoi_salauh` |

## Kesalahan

Pesan-pesan ini dicetak oleh interpreter memakai kata-kata Rawang sendiri. Placeholder dalam kurung kurawal diisi saat program berjalan; dua kolom terakhir memberi arti bahasa Inggris dan Indonesia.

| Pesan dalam Rawang | Inggris | Indonesia |
|---|---|---|
| `Fungsui butiuh {arity} argument fungsui {count}` | The function needs {arity} arguments, got {count} | Fungsi butuh {arity} argumen, diberi {count} |
| `Fungsui {fn} butiuh {arity} argumen, di bageuh {count}` | Function {fn} needs {arity} arguments, got {count} | Fungsi {fn} butuh {arity} argumen, diberi {count} |
| `Panggile fungsui dalo niau (lebeuh darui {max})` | Function calls are too deep (more than {max}). Is a function calling itself without stopping? | Panggilan fungsi terlalu dalam (lebih dari {max}). Mungkin fungsi memanggil dirinya tanpa henti? |
| `Panggile fungsui dalo niau` | Function calls are too deep | Panggilan fungsi terlalu dalam |
| `Angi di imbe idok fungsui` | What is being called is not a function | Yang dipanggil bukan fungsi |
| `Baruih {line}: header dialek idok valid: {text}` | Line {line}: invalid dialect header: {text} | Baris {line}: header dialek tidak valid: {text} |
| `Dialek {code} idok valid: {detail}` | Dialect {code} is not valid: {detail} | Dialek {code} tidak valid: {detail} |
| `Dialek sduik di kenau: {code}` | Unknown dialect: {code} | Dialek tidak dikenal: {code} |
| `Berkas leh tetutang: {path}` | File already closed: {path} | Berkas sudah ditutup: {path} |
| `'{fn}' butiuh berkas di bukek janggi {open_fn}` | '{fn}' needs a file opened with {open_fn} | '{fn}' butuh berkas yang dibuka dengan {open_fn} |
| `Salauh berkas {path}: {reason}` | File error {path}: {reason} | Kesalahan berkas {path}: {reason} |
| `Inoih folder, idok berkas: {path}` | This is a folder, not a file: {path} | Ini folder, bukan berkas: {path} |
| `Mode harus "{read}", "{write}", atau "{append}", idok {value}` | Mode must be "{read}", "{write}", or "{append}", not {value} | Mode harus "{read}", "{write}", atau "{append}", bukan {value} |
| `Berkas sduik basubeuk: {path}` | File not found: {path} | Berkas tidak ditemukan: {path} |
| `Berkas inoih idok teks UTF-8: {path}` | File is not UTF-8 text: {path} | Berkas bukan teks UTF-8: {path} |
| `'{fn}' butiuh namiu berkas jadiu teks` | '{fn}' needs a file name as text | '{fn}' butuh nama berkas berupa teks |
| `Siduik ado izin ndek berkas: {path}` | No permission for file: {path} | Tidak punya izin untuk berkas: {path} |
| `Berkas inoih di bukek nden '{mode}', idok bise dipake oleh '{fn}'` | This file is open for '{mode}', so it cannot be used by '{fn}' | Berkas ini dibuka untuk '{mode}', tidak bisa dipakai oleh '{fn}' |
| `'{fn}' cume ndek daftar, peta, janggi teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `Ndek meriseuh dali teks, angi di meriseuh harus teks` | To search in text, what you search for must also be text | Untuk mencari dalam teks, yang dicari juga harus teks |
| `Fungsui {fn} butiuh 1 atau 2 argumen, di bageuh {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' cume ndek daftar, peta, janggi teks` | '{fn}' is only for lists, maps, and text | '{fn}' hanya untuk daftar, peta, dan teks |
| `'{fn}' cume ndek daftar` | '{fn}' is only for lists | '{fn}' hanya untuk daftar |
| `Fungsui {fn} butiuh 1 atau 2 argumen, di bageuh {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `Argumen {fn} harus bilangan bulauk` | The arguments of {fn} must be whole numbers | Argumen {fn} harus bilangan bulat |
| `Fungsui {fn} butiuh 1, 2, atau 3 argumen, di bageuh {count}` | Function {fn} needs 1 to 3 arguments, got {count} | Fungsi {fn} butuh 1 sampai 3 argumen, diberi {count} |
| `Langkah {fn} idok bise 0` | The step of {fn} cannot be 0 | Langkah {fn} tidak boleh 0 |
| `Rentang dalo gedo (maksimum {max})` | Range is too large (maximum {max}) | Jarak terlalu besar (maksimal {max}) |
| `'{fn}' cume ndek daftar janggi teks` | '{fn}' is only for lists and text | '{fn}' hanya untuk daftar dan teks |
| `Daftar idok bise di tesusang, ado nilai angi idok bise di bandingkan` | The list contains values that cannot be compared, so it cannot be sorted | Daftar berisi nilai yang tidak bisa dibandingkan, jadi tidak bisa diurutkan |
| `Fungsui {fn} butiuh 1 atau 2 argumen, di bageuh {count}` | Function {fn} needs 1 or 2 arguments, got {count} | Fungsi {fn} butuh 1 atau 2 argumen, diberi {count} |
| `'{fn}' cume ndek teks` | '{fn}' is only for text | '{fn}' hanya untuk teks |
| `'{fn}' butiuh bilangan waktiu` | '{fn}' needs a number of seconds | '{fn}' butuh bilangan detik |
| `Waktiu tantok {fn} harus antara 0 janggi {max}` | The wait time of {fn} must be between 0 and {max} seconds | Waktu {fn} harus antara 0 dan {max} detik |
| `Baris {line}: '{word}' cume buleuh dali fungsui` | Line {line}: '{word}' is only allowed inside a function | Baris {line}: '{word}' hanya boleh di dalam fungsi |
| `Impor melingkau {name}` | Circular import: {name} | Impor melingkar: {name} |
| `Dali modul '{name}': {message}` | In '{name}': {message} | Dalam '{name}': {message} |
| `Berkas sduik besubeuk: {name}` | File not found: {name} | Berkas tidak ditemukan: {name} |
| `'{kw}' butiuh namiu berkas jadiu teks` | '{kw}' needs a file name as text | '{kw}' butuh nama berkas berupa teks |
| `Baris {line}: '{word}' cume buleuh dali perulangan` | Line {line}: '{word}' is only allowed inside a loop | Baris {line}: '{word}' hanya boleh di dalam perulangan |
| `Nilai inoih idok bise diulang janggi '{for_word}'` | This value cannot be repeated with '{for_word}' | Nilai ini tidak bisa diulang dengan '{for_word}' |
| `Ndek ngulang banyok kali, pake {range_fn}(n): {for_word} i {in_word} {range_fn}(5)` | To repeat several times, use {range_fn}(n): {for_word} i {in_word} {range_fn}(5) | Untuk mengulang beberapa kali, pakai {range_fn}(n): {for_word} i {in_word} {range_fn}(5) |
| `'{name}' leh dideklarasikan jadiu konstanta` | '{name}' is already declared as a constant | '{name}' sudah dideklarasikan sebagai konstanta |
| `'{name}' adaleh konstanta ('{const_word}') dan idok bise diubeh` | '{name}' is a constant ('{const_word}') and cannot be changed | '{name}' adalah konstanta ('{const_word}') dan tidak bisa diubah |
| `Namiu siduik dideklarasikan: {name} (pake '{var_word}' dului)` | Name not declared: {name} (use '{var_word}' first) | Nama belum dideklarasikan: {name} (pakai '{var_word}' dulu) |
| `Siduik ado namiu {name}` | Name not defined: {name} | Nama belum didefinisikan: {name} |
| `Dalo niau` | Too deep | Terlalu dalam |
| `Ekspresui sduik di kenau: {op}` | Unknown expression: {op} | Ekspresi tidak dikenal: {op} |
| `Baruih {line}: sisi kiho '=' harus namiu atau elemen daftar` | Line {line}: the left side of '=' must be a name or a list element | Baris {line}: sisi kiri '=' harus nama atau elemen daftar |
| `Baris {line}: karakter sduik di kenau {text}` | Line {line}: unknown character {text} | Baris {line}: karakter tidak dikenal {text} |
| `Baris {line}: urute escape idok di kenau: \{c}` | Line {line}: unknown escape sequence: \{c} | Baris {line}: urutan escape tidak dikenal: \{c} |
| `Baris {line}: di harapkan {what}, besubeuk {text}` | Line {line}: expected {what}, found {text} | Baris {line}: diharapkan {what}, ditemukan {text} |
| `Baruih {line}: di harapkan '{word}' kok namiu, besubeuk {text}` | Line {line}: expected '{word}' after the name, found {text} | Baris {line}: diharapkan '{word}' setelah nama, ditemukan {text} |
| `Baruih {line}: '{text}' adaleh katew cadangan ndek fitur maseu depan` | Line {line}: '{text}' is a reserved word for a future feature | Baris {line}: '{text}' adalah kata cadangan untuk fitur berikutnya |
| `Baris {line}: blok '{try_word}' harus di tuhang '{catch_word}' dan blok penanganan` | Line {line}: block '{try_word}' must be followed by '{catch_word}' and a handler block | Baris {line}: blok '{try_word}' harus diikuti '{catch_word}' dan blok penanganan |
| `Baris {line}: idok nyengkeu {text}` | Line {line}: unexpected {text} | Baris {line}: tidak terduga {text} |
| `Ndok di ubeh {value} jadiu {target}` | Cannot convert {value} to {target} | Tidak bisa mengubah {value} menjadi {target} |
| `Baguy jangi nol` | Division by zero | Pembagian dengan nol |
| `Cume daftar, peta, janggi teks angi bise diindeks` | Only lists, maps, and text can be indexed | Hanya daftar, peta, dan teks yang bisa diindeks |
| `Indeks kok luo jangkauan: {index} (panjau {length})` | Index out of range: {index} (length {length}) | Indeks di luar jangkauan: {index} (panjang {length}) |
| `Indeks harus bilangan bulauk` | The index must be a whole number | Indeks harus bilangan bulat |
| `Kuncui sduik besubeuk: {key}` | Key not found: {key} | Kunci tidak ditemukan: {key} |
| `Kuncui peta harus teks atau bilangan bulauk` | Map keys must be text or whole numbers | Kunci peta harus teks atau bilangan bulat |
| `Galew pasange peta harus daftar [kuncui, nilai]` | Each map pair must be a list [key, value] | Setiap pasangan peta harus berupa daftar [kunci, nilai] |
| `Tanda kurang cume ndek bilangan, idok {value}` | The minus sign is only for numbers, not {value} | Tanda minus hanya untuk bilangan, bukan {value} |
| `Operator {op} idok bise dipake kok {left} janggi {right}` | Operator {op} cannot be used on {left} and {right} | Operator {op} tidak bisa dipakai pada {left} dan {right} |
| `Pemisah harus teks` | The separator must be text | Pemisah harus berupa teks |
| `Teks idok bise di ubeh per urif` | Text cannot be changed character by character | Teks tidak bisa diubah per huruf |
