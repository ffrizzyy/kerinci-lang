# Glosarium

Ini glosarium lengkap untuk **Semurup** (status: `approved`, revisi 1), dibuat dari `dialects/semurup.json` dan `core/ids.json`. Glosarium ini memuat semua kata khusus, perbandingan, fungsi bawaan, kata yang dicadangkan, nama jenis, mode berkas, dan seluruh 68 pesan kesalahan dalam dialek Semurup. Untuk acuan Siulak asli, lihat [glosarium Siulak](../../id/glosarium.md).

## Kata khusus (tidak boleh dipakai sebagai nama barang)

| Semurup | Arti | English | Contoh |
|---|---|---|---|
| `netapka_variabel` | variabel: wadah bernama untuk menyimpan nilai | variable: a named container that stores a value | `netapka_variabel umur = 20` |
| `netapka_nilai_konstan` | konstanta: barang yang tidak boleh diubah | constant: a variable that cannot be changed | `netapka_nilai_konstan pi = 3.14` |
| `jlehka` | membuat fungsi | function: define your own function | `jlehka kuadrat(x) { balikka x * x }` |
| `balikka` | mengembalikan hasil dari fungsi | return: send a result back from a function | `balikka x * x` |
| `kalu` | jika (percabangan) | if | `kalu x > 5 { ... }` |
| `nge_lain` | kalau tidak; `nge_lain kalu` = jika lainnya | else; `nge_lain kalu` = else if | `kalu x > 5 { ... } nge_lain { ... }` |
| `selamu` | perulangan selama syarat benar | while: repeat as long as a condition is true | `selamu i < 10 { ... }` |
| `ntuk` | perulangan untuk setiap anggota | for: repeat for every item | `ntuk x dalom daftar { ... }` |
| `dalom` | dalam (dipakai bersama `ntuk`) | in (used with `ntuk`) | `ntuk x dalom daftar { ... }` |
| `benti` | menghentikan perulangan | break: leave a loop immediately | `kalu i > 7 { benti }` |
| `lanjutka` | lompat ke putaran berikutnya | continue: skip to the next round of a loop | `kalu i % 2 samu_nge 0 { lanjutka }` |
| `citak` | mencetak nilai | print | `citak "Halo"` |
| `masukka` | membaca masukan pengguna (selalu teks) | input: read what the user types (always text) | `netapka_variabel nama = masukka()` |
| `betul` | benar | true | `netapka_variabel ok = betul` |
| `salah` | salah | false | `netapka_variabel ok = salah` |
| `kosong` | tidak ada nilai | null: no value | `netapka_variabel x = kosong` |
| `dan` | dan | and | `kalu a > 1 dan b > 1 { ... }` |
| `atau` | atau | or | `kalu a > 1 atau b > 1 { ... }` |
| `idak` | bukan | not | `kalu idak ok { ... }` |
| `awal_mulai_blok` | awal blok, sama dengan `{` | begin a block, same as `{` | `kalu betul awal_mulai_blok ... akhir_blok` |
| `akhir_blok` | akhir blok, sama dengan `}` | end a block, same as `}` | `kalu betul awal_mulai_blok ... akhir_blok` |
| `cucokka` | memilih satu cabang dari banyak | switch: choose one branch out of many | `cucokka hari { kalu 1 { ... } nge_lain { ... } }` |
| `impor` | mengambil (memuat) berkas program lain | import: load another program file | `impor "perkakas"` |
| `cubo` | mencoba blok yang mungkin gagal | try: run a block that might fail | `cubo { ... } kecuali pesan { ... }` |
| `kecuali` | menangani kesalahan dari `cubo` | catch: handle an error from `cubo` | `cubo { ... } kecuali pesan { ... }` |
| `angkatka` | memunculkan kesalahan dengan pesan | raise: signal an error with a message | `angkatka "pesan"` |

## Kata perbandingan

Sama persis dengan simbolnya, dan boleh dicampur.

| Semurup | Arti | English | Simbol | Contoh |
|---|---|---|---|---|
| `samu_nge` | sama dengan | equal to | `==` | `kalu a samu_nge b { ... }` |
| `nyado_samu_nge` | tidak sama dengan | not equal to | `!=` | `kalu a nyado_samu_nge b { ... }` |
| `lebih_gedang_jak` | lebih besar dari | greater than | `>` | `kalu a lebih_gedang_jak b { ... }` |
| `lebih_kecik_jak` | lebih kecil dari | less than | `<` | `kalu a lebih_kecik_jak b { ... }` |
| `lebih_gedang_atau_samu_nge` | lebih besar atau sama | greater than or equal to | `>=` | `kalu a lebih_gedang_atau_samu_nge b { ... }` |
| `lebih_kecik_atau_samu_nge` | lebih kecil atau sama | less than or equal to | `<=` | `kalu a lebih_kecik_atau_samu_nge b { ... }` |

## Fungsi bawaan

Ini nama biasa, bukan kata khusus, jadi kamu boleh membuat barang atau fungsi dengan nama yang sama; milikmu akan dipakai di programmu.

| Semurup | Arti | English | Contoh |
|---|---|---|---|
| `daftar` | membuat daftar dari nilai-nilai | list: build a list from values | `daftar(1, 2, 3)` |
| `pemetaan` | membuat peta (kunci dan nilai) | map / dictionary: build a map from pairs | `pemetaan(["a", 1], ["b", 2])` |
| `panjang` | jumlah anggota daftar, peta, atau huruf dalam teks | length: number of items in a list or map, or letters in a text | `panjang("kerinci")` |
| `rentang` | daftar bilangan berurutan | range: a list of consecutive numbers | `rentang(1, 6)` |
| `tambahka` | menambah anggota di ujung daftar | append: add an item at the end of a list | `tambahka(daftar, "x")` |
| `merikso` | memeriksa apakah ada di dalam daftar, peta (kunci), atau teks | contains: is it in the list, map (as a key), or text? | `merikso(daftar, "x")` |
| `trurut` | salinan daftar yang terurut | sort: a sorted copy of a list | `trurut([3, 1, 2])` |
| `tebalik` | salinan daftar atau teks yang terbalik | reverse: a reversed copy of a list or text | `tebalik("abc")` |
| `pecah` | memecah teks menjadi daftar | split: break a text into a list | `pecah("a,b", ",")` |
| `gabung` | menyatukan daftar menjadi teks | join: join a list into one text | `gabung(["a", "b"], "-")` |
| `bilangan_bulat` | mengubah menjadi bilangan bulat | integer: convert to a whole number | `bilangan_bulat("42")` |
| `desimal` | mengubah menjadi bilangan desimal | decimal: convert to a decimal number | `desimal("2.5")` |
| `tek` | mengubah menjadi teks | string: convert to text | `tek(12)` |
| `mecom` | menyebut jenis nilai | type: name the type of a value | `mecom("a")` |
| `tambah` | penjumlahan sebagai fungsi | add, as a function | `tambah(2, 3)` |
| `kurang` | pengurangan sebagai fungsi | subtract, as a function | `kurang(5, 2)` |
| `kali` | perkalian sebagai fungsi | multiply, as a function | `kali(2, 3)` |
| `bagi` | pembagian sebagai fungsi | divide, as a function | `bagi(7, 2)` |
| `bukak` | membuka berkas | open a file | `bukak("a.txt", "tulih")` |
| `baco` | membaca seluruh isi berkas; juga mode `"baco"` | read a whole file; also the file mode `"baco"` | `baco("a.txt")` |
| `tulih` | menulis ke berkas; juga mode `"tulih"` | write to a file; also the file mode `"tulih"` | `tulih("a.txt", "isi")` |
| `tutup` | menutup berkas | close a file | `tutup(f)` |
| `ngapus_berkas` | menghapus berkas | delete a file | `ngapus_berkas("a.txt")` |
| `nantik_sbnta_nit` | menunggu sekian detik | wait for some seconds | `nantik_sbnta_nit(2)` |

## Kata yang dicadangkan

Belum dipakai, tetapi tidak boleh dipakai sebagai nama supaya program tidak rusak di versi berikutnya.

| Semurup | Arti | English |
|---|---|---|
| `ksalahan` | kesalahan (disimpan untuk fitur berikutnya) | error (held back for a future feature) |

## Mode berkas

Kata-kata ini dipakai sebagai argumen kedua `bukak`.

| Semurup | Arti | English | Contoh |
|---|---|---|---|
| `baco` | mode baca: membuka berkas untuk dibaca; dipakai sebagai argumen kedua `bukak` | read mode: open a file for reading; used as the second argument of `bukak` | `bukak("a.txt", "baco")` |
| `tulih` | mode tulis: membuat atau mengganti isi berkas; dipakai sebagai argumen kedua `bukak` | write mode: create or replace a file's contents; used as the second argument of `bukak` | `bukak("a.txt", "tulih")` |
| `tambah` | mode tambah: menambah isi di ujung berkas; dipakai sebagai argumen kedua `bukak` | append mode: add to the end of a file; used as the second argument of `bukak` | `bukak("a.txt", "tambah")` |

## Nama jenis dari `mecom`

| Nilai | Hasil |
|---|---|
| bilangan bulat | `bilangan_bulat` |
| desimal | `bilangan_bekoma` |
| teks | `teks` |
| daftar | `daftar` |
| peta | `kamus` |
| fungsi | `pungsi` |
| tidak ada nilai | `kosong` |
| berkas terbuka | `berkas` |
| benar / salah | `logika` |

## Kesalahan

Pesan-pesan ini dicetak oleh interpreter memakai kata-kata Semurup sendiri. Placeholder dalam kurung kurawal diisi saat program berjalan; dua kolom terakhir memberi arti bahasa Inggris dan Indonesia.

| Pesan dalam Semurup | Inggris | Indonesia |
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
