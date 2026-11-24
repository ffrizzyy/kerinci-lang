# Siulak

Status: **draft, revision 2.** The 2026-11-21 speaker worksheet is mapped onto
all 137 catalogue IDs. Every row is `draft`. `reviewer` names the worksheet
speaker, Daynafasa Mahasti; it is a credit, not a completed review. The file
takes no English fallback.

The v0.5 vocabulary is still present. `LegacySiulak` in `kerincilang.py` remains
the headerless default, the missing-file shim, and the tutorial baseline. An
explicit `# dialek: siulak` or `--dialek siulak` selects this revision 2 file;
that is an intentional compatibility break for v0.5 programs run under that
header.

## Provenance

- `Translation Worksheet (Siulak).docx`, speaker Daynafasa Mahasti, 2026-11-21.
  The sheet has 287 rows and no ID column, so it was mapped by hand, not parsed.
- `dialects/src/siulak.csv` is the canonical answer file: 137 rows, one per
  catalogue ID, with the decision for every row in the `notes` column.
- `core/ids.json` supplies the IDs, tiers, namespaces, and neutral placeholders.
- `dialects/siulak.json` is the runtime data.
- `docs/02-vocabulary-worksheet.md` records the v0.5 decision history and the
  revision 2 mapping decisions.
- `kerincilang.py` holds the frozen v0.5 `LEGACY_WORDS` and `LEGACY_OPERATORS`
  used for blanks, missing rows, and the legacy default.

## Orthography

- Final `-u` is kept: `kalu`, `selamo`.
- Multi-word concepts use underscores: `lebih_gedang_dari_pado`,
  `lebih_kecik_dari_pado`, `kato_kato`.
- `lain kalu` stays two words.
- Keywords and function names are lowercase, and a trailing `()` from the
  worksheet is removed.
- Message placeholders stay neutral English (`{name}`, `{message}`, `{arity}`),
  never Indonesian (`{nama}`, `{pesan}`, `{n}`).

## Mapping decisions

- The worksheet is a single sheet with no ID column. Each row was matched to a
  catalogue ID by its English gloss and section; no row was machine-translated.
- A blank answer, an unusable answer, or no matching row keeps the frozen v0.5
  word. Those rows say so in the CSV note.
- `type.bool` stays `boolean`: worksheet row 37 was an open question ("no
  Kerinci word chosen yet"), not an answer.
- `reserved.error` stays `kelihu`: worksheet row 210 offers `salah` for "error",
  but `salah` is already `kw.false`.
- Two alternatives were resolved explicitly: `kw.break` = `menti` (row 7,
  `Menti/lah sudah`) and `kw.in` = `alem` (row 6, `Alem/lalem`).
- `fn.range` keeps v0.5 `jarak`: worksheet row 48 supplied only `()`.
- `fn.list` and `fn.map` use `daftar` and `peta`, the type names on rows 38 and
  39, because the worksheet's `len()`/`range()` rows do not name a list or map
  constructor.
- The eight `examples/*.krc` files and their comments were translated to
  revision 2 so their `# dialek: siulak` headers agree with their words. The
  tutorial was deliberately left on v0.5.

## Messages

All 68 `msg.*` IDs are filled. Four take the worksheet wording because the
placeholder set matches the catalogue exactly:

- `msg.call.not_function`: `Ngan diimbau idak guno`
- `msg.value.index_type`: `Indeks harus bilangan bulat`
- `msg.value.key_type`: `Kunci peta harus teks apo bilangan bulat`
- `msg.value.text_immutable`: `Teks idak bisa diubah per huruf`

The other 64 keep the v0.5 `id_gloss` wording. Many worksheet sentences drop,
rename, or add a placeholder; adopting them would break the message contract.
`tests/test_siulak.py` checks every placeholder set against `core/ids.json`.

## Review record

| Date | Step | Result |
|---|---|---|
| 2026-11-21 | Worksheet received | 287 rows, speaker Daynafasa Mahasti; no ID column |
| 2026-11-21 | Hand mapping | 137/137 answered; 69 words, 68 messages; every row `draft` |
| 2026-11-21 | Revision 2 committed | `draft`, reviewer Daynafasa Mahasti (worksheet speaker); no English fallback |

## Coverage

`python3 tools/lembar_kerja.py laporan --kode siulak` reports 137 IDs, Tier 1
32/32, Tier 2 104/104, Tier 3 1/1, 0 errors, 0 warnings, 0 reviewed. The file is
not ready for `review` or `approved`: all 137 rows still need a Siulak speaker.

## Known gaps

- No row is `reviewed`; the reviewer field records the worksheet speaker, not a
  completed review.
- `type.bool` is the English placeholder `boolean`.
- `reserved.error` is `kelihu`; the worksheet's `salah` clashes with `kw.false`.
- 64 message templates keep the v0.5 Indonesian wording.
- `fn.range` keeps v0.5 `jarak`; the worksheet row was blank.

## Words

The 69 word IDs, grouped by namespace. The JSON is sorted by ID; this table is
grouped for review.

### kw

| ID | Word | Note |
|---|---|---|
| `kw.and` | `ngan` |  |
| `kw.begin` | `mulai` | same as `{` / `}` |
| `kw.break` | `menti` | worksheet row 7 gave `Menti/lah sudah`; chose `menti` |
| `kw.catch` | `nangkap` |  |
| `kw.const` | `tetap` |  |
| `kw.continue` | `teruskah` |  |
| `kw.else` | `lain` |  |
| `kw.end` | `abih` | same as `{` / `}` |
| `kw.false` | `salah` |  |
| `kw.for` | `untuk` |  |
| `kw.func` | `artikah` |  |
| `kw.if` | `kalu` |  |
| `kw.import` | `ambik` |  |
| `kw.in` | `alem` | worksheet row 6 gave `Alem/lalem`; chose `alem` |
| `kw.input` | `tanyo` |  |
| `kw.not` | `idak` |  |
| `kw.null` | `kosong` |  |
| `kw.or` | `apo` |  |
| `kw.print` | `nyetak` |  |
| `kw.raise` | `ngangkat` |  |
| `kw.return` | `balikkah` |  |
| `kw.switch` | `cocokkah` |  |
| `kw.true` | `betul` |  |
| `kw.try` | `nyubo` |  |
| `kw.var` | `barang` |  |
| `kw.while` | `selamo` |  |

### op

| ID | Word | Note |
|---|---|---|
| `op.eq` | `samo` |  |
| `op.ge` | `lebih_samo` |  |
| `op.gt` | `lebih_gedang_dari_pado` |  |
| `op.le` | `kurang_samo` |  |
| `op.lt` | `lebih_kecik_dari_pado` |  |
| `op.ne` | `dak_samo` |  |

### fn

| ID | Word | Note |
|---|---|---|
| `fn.add` | `tambah` |  |
| `fn.append` | `nambahkah` |  |
| `fn.close` | `tutut` |  |
| `fn.contains` | `isi` |  |
| `fn.delete` | `apus` |  |
| `fn.div` | `bagi` |  |
| `fn.float` | `pecahan` |  |
| `fn.int` | `bilangan` |  |
| `fn.join` | `disatu` |  |
| `fn.length` | `panjang` |  |
| `fn.list` | `daftar` | worksheet row 38 (list type) |
| `fn.map` | `peta` | worksheet row 39 (dict type) |
| `fn.mul` | `kali` |  |
| `fn.open` | `bukak` |  |
| `fn.range` | `jarak` | worksheet row 48 gave only `()`; kept v0.5 |
| `fn.read` | `baco` |  |
| `fn.reverse` | `tibalik` |  |
| `fn.sort` | `terurut` |  |
| `fn.split` | `pecah` |  |
| `fn.sub` | `kurang` |  |
| `fn.text` | `kato_kato` |  |
| `fn.type` | `mecem` |  |
| `fn.wait` | `nantik` |  |
| `fn.write` | `tulih` |  |

### type

| ID | Word | Note |
|---|---|---|
| `type.bool` | `boolean` | worksheet row 37 was an open question; kept the v0.5 English placeholder |
| `type.file` | `berkas` |  |
| `type.float` | `pecahan` |  |
| `type.func` | `guno` |  |
| `type.int` | `bilangan` |  |
| `type.list` | `daftar` |  |
| `type.map` | `peta` |  |
| `type.null` | `kosong` |  |
| `type.str` | `kato` |  |

### mode

| ID | Word | Note |
|---|---|---|
| `mode.append` | `nambahkah` |  |
| `mode.read` | `baco` |  |
| `mode.write` | `tulis` |  |

### reserved

| ID | Word | Note |
|---|---|---|
| `reserved.error` | `kelihu` | row 210 `salah` clashes with `kw.false`; kept v0.5 |

## Change policy

- A `draft` row is provisional; only a Siulak speaker can confirm or replace it.
- Promotion to `review` or `approved` requires every Tier 1 and Tier 2 row
  reviewed. Naming the worksheet speaker in `reviewer` does not satisfy that:
  the rows are still `draft`, and no review pass has happened.
- No Siulak word changes silently. Update `dialects/src/siulak.csv` and
  `dialects/siulak.json` together, refresh this note, regenerate the grammar and
  affected examples, and run the suite.
- The neutral placeholders are part of the contract; a translated placeholder
  is a validation error.

## Authority

`dialects/siulak.json` is the runtime data. `dialects/src/siulak.csv` is the
canonical answer file. This note explains the mapping and the review state; it
does not replace either one.
