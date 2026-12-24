# Glosarium

Ini glosarium lengkap untuk **Koto Payang** (status: `approved`, revisi 2), dibuat dari `dialects/koto-payang.json` dan `core/ids.json`. Glosarium ini memuat semua kata khusus, perbandingan, fungsi bawaan, kata yang dicadangkan, nama jenis, mode berkas, dan seluruh 68 pesan kesalahan dalam dialek Koto Payang. Untuk acuan Siulak asli, lihat [glosarium Siulak](../../id/glosarium.md).

## Kata khusus (tidak boleh dipakai sebagai nama barang)

| Koto Payang | Arti | English | Contoh |
|---|---|---|---|
| `netakka_variabel` | variabel: wadah bernama untuk menyimpan nilai | variable: a named container that stores a value | `netakka_variabel umur = 20` |
| `netakka_konstanta` | konstanta: barang yang tidak boleh diubah | constant: a variable that cannot be changed | `netakka_konstanta pi = 3.14` |
| `jeloehka` | membuat fungsi | function: define your own function | `jeloehka kuadrat(x) { baluikka x * x }` |
| `baluikka` | mengembalikan hasil dari fungsi | return: send a result back from a function | `baluikka x * x` |
| `kalu` | jika (percabangan) | if | `kalu x > 5 { ... }` |
| `nga_laen` | kalau tidak; `nga_laen kalu` = jika lainnya | else; `nga_laen kalu` = else if | `kalu x > 5 { ... } nga_laen { ... }` |
| `selamu` | perulangan selama syarat benar | while: repeat as long as a condition is true | `selamu i < 10 { ... }` |
| `ndik` | perulangan untuk setiap anggota | for: repeat for every item | `ndik x daling daftar { ... }` |
| `daling` | dalam (dipakai bersama `ndik`) | in (used with `ndik`) | `ndik x daling daftar { ... }` |
| `slese` | menghentikan perulangan | break: leave a loop immediately | `kalu i > 7 { slese }` |
| `lanjutka` | lompat ke putaran berikutnya | continue: skip to the next round of a loop | `kalu i % 2 samu_dinga 0 { lanjutka }` |
| `nytak` | mencetak nilai | print | `nytak "Halo"` |
| `masukka` | membaca masukan pengguna (selalu teks) | input: read what the user types (always text) | `netakka_variabel nama = masukka()` |
| `betiu` | benar | true | `netakka_variabel ok = betiu` |
| `salah` | salah | false | `netakka_variabel ok = salah` |
| `kusao` | tidak ada nilai | null: no value | `netakka_variabel x = kusao` |
| `nga` | dan | and | `kalu a > 1 nga b > 1 { ... }` |
| `atau` | atau | or | `kalu a > 1 atau b > 1 { ... }` |
| `iduak` | bukan | not | `kalu iduak ok { ... }` |
| `mulai` | awal blok, sama dengan `{` | begin a block, same as `{` | `kalu betiu mulai ... selesai` |
| `selesai` | akhir blok, sama dengan `}` | end a block, same as `}` | `kalu betiu mulai ... selesai` |
| `cocokka` | memilih satu cabang dari banyak | switch: choose one branch out of many | `cocokka hari { kalu 1 { ... } nga_laen { ... } }` |
| `impor` | mengambil (memuat) berkas program lain | import: load another program file | `impor "perkakas"` |
| `cubea` | mencoba blok yang mungkin gagal | try: run a block that might fail | `cubea { ... } kecuali pesan { ... }` |
| `kecuali` | menangani kesalahan dari `cubea` | catch: handle an error from `cubea` | `cubea { ... } kecuali pesan { ... }` |
| `timbaoka` | memunculkan kesalahan dengan pesan | raise: signal an error with a message | `timbaoka "pesan"` |

## Kata perbandingan

Sama persis dengan simbolnya, dan boleh dicampur.

| Koto Payang | Arti | English | Simbol | Contoh |
|---|---|---|---|---|
| `samu_dinga` | sama dengan | equal to | `==` | `kalu a samu_dinga b { ... }` |
| `iduak_samu_dinga` | tidak sama dengan | not equal to | `!=` | `kalu a iduak_samu_dinga b { ... }` |
| `lebih_geduang_dari` | lebih besar dari | greater than | `>` | `kalu a lebih_geduang_dari b { ... }` |
| `lebih_nik_dari` | lebih kecil dari | less than | `<` | `kalu a lebih_nik_dari b { ... }` |
| `lebih_geduang_atau_samu_dinga` | lebih besar atau sama | greater than or equal to | `>=` | `kalu a lebih_geduang_atau_samu_dinga b { ... }` |
| `lebih_nik_atau_samu_dinga` | lebih kecil atau sama | less than or equal to | `<=` | `kalu a lebih_nik_atau_samu_dinga b { ... }` |

## Fungsi bawaan

Ini nama biasa, bukan kata khusus, jadi kamu boleh membuat barang atau fungsi dengan nama yang sama; milikmu akan dipakai di programmu.

| Koto Payang | Arti | English | Contoh |
|---|---|---|---|
| `daftar` | membuat daftar dari nilai-nilai | list: build a list from values | `daftar(1, 2, 3)` |
| `peta` | membuat peta (kunci dan nilai) | map / dictionary: build a map from pairs | `peta(["a", 1], ["b", 2])` |
| `panja` | jumlah anggota daftar, peta, atau huruf dalam teks | length: number of items in a list or map, or letters in a text | `panja("kerinci")` |
| `rentang` | daftar bilangan berurutan | range: a list of consecutive numbers | `rentang(1, 6)` |
| `tambahka` | menambah anggota di ujung daftar | append: add an item at the end of a list | `tambahka(daftar, "x")` |
| `meriksu` | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | contains: is it in the list, map (as a key), or text? | `meriksu(daftar, "x")` |
| `terurut` | salinan daftar yang terurut | sort: a sorted copy of a list | `terurut([3, 1, 2])` |
| `tebaluik` | salinan daftar atau teks yang terbalik | reverse: a reversed copy of a list or text | `tebaluik("abc")` |
| `pecah` | memecah teks menjadi daftar | split: break a text into a list | `pecah("a,b", ",")` |
| `basatau` | menyatukan daftar menjadi teks | join: join a list into one text | `basatau(["a", "b"], "-")` |
| `bilangan_buluak` | mengubah menjadi bilangan bulat | integer: convert to a whole number | `bilangan_buluak("42")` |
| `desimal` | mengubah menjadi bilangan desimal | decimal: convert to a decimal number | `desimal("2.5")` |
| `tulisan` | mengubah menjadi teks | string: convert to text | `tulisan(12)` |
| `tipe` | menyebut jenis nilai | type: name the type of a value | `tipe("a")` |
| `tambah` | penjumlahan sebagai fungsi | add, as a function | `tambah(2, 3)` |
| `kura` | pengurangan sebagai fungsi | subtract, as a function | `kura(5, 2)` |
| `kali` | perkalian sebagai fungsi | multiply, as a function | `kali(2, 3)` |
| `bagi` | pembagian sebagai fungsi | divide, as a function | `bagi(7, 2)` |
| `bukuak` | membuka berkas | open a file | `bukuak("a.txt", "tulaih")` |
| `bacea` | membaca seluruh isi berkas; juga mode `"bacea"` | read a whole file; also the file mode `"bacea"` | `bacea("a.txt")` |
| `tulaih` | menulis ke berkas; juga mode `"tulaih"` | write to a file; also the file mode `"tulaih"` | `tulaih("a.txt", "isi")` |
| `tutamp` | menutup berkas | close a file | `tutamp(f)` |
| `ngapih_berkas` | menghapus berkas | delete a file | `ngapih_berkas("a.txt")` |
| `nunggu` | menunggu sekian detik | wait for some seconds | `nunggu(2)` |

## Kata yang dicadangkan

Belum dipakai, tetapi tidak boleh dipakai sebagai nama supaya program tidak rusak di versi berikutnya.

| Koto Payang | Arti | English |
|---|---|---|
| `kesalahan` | kesalahan (disimpan untuk fitur berikutnya) | error (held back for a future feature) |

## Mode berkas

Kata-kata ini dipakai sebagai argumen kedua `bukuak`.

| Koto Payang | Arti | English | Contoh |
|---|---|---|---|
| `bacea` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukuak` | read mode: open a file for reading; used as the second argument of `bukuak` | `bukuak("a.txt", "bacea")` |
| `tulaih` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukuak` | write mode: create or replace a file's contents; used as the second argument of `bukuak` | `bukuak("a.txt", "tulaih")` |
| `tambah` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukuak` | append mode: add to the end of a file; used as the second argument of `bukuak` | `bukuak("a.txt", "tambah")` |

## Nama jenis dari `tipe`

| Nilai | Hasil |
|---|---|
| bilangan bulat | `bilangan_buluak` |
| desimal | `bilangan_bakoma` |
| teks | `tulisan` |
| daftar | `daftar` |
| peta | `kamus` |
| fungsi | `pungsi` |
| tidak ada nilai | `kusao` |
| berkas terbuka | `berkas` |
| benar / salah | `betiu_salah` |

## Kesalahan

Pesan-pesan ini dicetak oleh interpreter memakai kata-kata Koto Payang sendiri. Placeholder dalam kurung kurawal diisi saat program berjalan; dua kolom terakhir memberi arti bahasa Inggris dan Indonesia.

| Pesan dalam Koto Payang | Inggris | Indonesia |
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
