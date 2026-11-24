# Siulak

Status: **review, revision 2.** The 2026-11-21 speaker worksheet is mapped onto
all 137 catalogue IDs. On 2026-11-24 the worksheet speaker, Daynafasa Mahasti,
confirmed 134 rows, which are now `reviewed`. Three rows stay `draft`
placeholders: `type.bool`, `fn.range`, and `reserved.error`. The file takes no
English fallback.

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
  Kerinci word chosen yet"), not an answer. It stays a `draft` placeholder.
- `reserved.error` stays `kelihu`: worksheet row 210 offers `salah` for "error",
  but `salah` is already `kw.false`. It stays a `draft` placeholder.
- Two alternatives were resolved explicitly: `kw.break` = `menti` (row 7,
  `Menti/lah sudah`) and `kw.in` = `alem` (row 6, `Alem/lalem`).
- `fn.range` keeps v0.5 `jarak`: worksheet row 48 supplied only `()`. It stays a
  `draft` placeholder.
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
| 2026-11-24 | Speaker confirmation | 134 rows `reviewed`; `type.bool`, `fn.range`, `reserved.error` stay `draft` placeholders; status `review` |

## Coverage

`python3 tools/lembar_kerja.py laporan --kode siulak` reports 137 IDs, Tier 1
32/32 reviewed, Tier 2 102/104 reviewed, Tier 3 0/1 reviewed, 0 errors, 0
warnings. The file is ready for `review`. It is not ready for `approved`: Tier 2
still has the `type.bool` and `fn.range` placeholders.

## Known gaps

- `type.bool` is the English placeholder `boolean`; no Siulak word was chosen.
- `reserved.error` is `kelihu`; the worksheet's `salah` clashes with `kw.false`
  and the word's use is unsettled.
- `fn.range` keeps v0.5 `jarak`; the worksheet row was blank.
- 64 message templates keep the v0.5 Indonesian wording.
- Tier 3 has no reviewed row, so `approved` is out of reach until
  `reserved.error` is settled.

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
| `fn.range` | `jarak` | placeholder: worksheet row 48 gave only `()`; kept v0.5, not speaker-confirmed |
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
| `type.bool` | `boolean` | placeholder: worksheet row 37 was an open question; kept the v0.5 English placeholder, not speaker-confirmed |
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
| `reserved.error` | `kelihu` | placeholder: row 210 `salah` clashes with `kw.false`; kept v0.5, not speaker-confirmed |

## Change policy

- A `draft` row is provisional; only a Siulak speaker can confirm or replace it.
  The three placeholders in this revision are the only `draft` rows.
- Promotion to `approved` needs every Tier 1 and Tier 2 row reviewed and a named
  reviewer. `review` is satisfied now; the two Tier 2 placeholders block
  `approved`, and a new revision is needed once they are settled.
- No Siulak word changes silently. Update `dialects/src/siulak.csv` and
  `dialects/siulak.json` together, refresh this note, regenerate the grammar and
  affected examples, and run the suite.
- The neutral placeholders are part of the contract; a translated placeholder
  is a validation error.

## Authority

`dialects/siulak.json` is the runtime data. `dialects/src/siulak.csv` is the
canonical answer file. This note explains the mapping and the review state; it
does not replace either one.
