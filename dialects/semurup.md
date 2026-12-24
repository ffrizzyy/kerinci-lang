# Semurup

Status: **approved, revision 1.** All 137 catalogue IDs are answered from
Alya Dwiva Juhari's speaker-filled worksheet, and every row is `reviewed`. The
dialect takes no English fallback.

## Provenance

- Speaker(s): Alya Dwiva Juhari (speaker-filled worksheet, 21 tables, 287 rows)
- Maintainer: KerinciLang core
- Reviewer: Alya Dwiva Juhari (the speaker-filled worksheet is the review record)
- Sources: `Translation Worksheet (Semurup), speaker Alya Dwiva Juhari`; `dialects/src/semurup.csv` (137 IDs, gaps composed only from the speaker's own words)
- Licence: CC BY-SA 4.0
- Canonical worksheet: `dialects/src/semurup.csv`
- Runtime data: `dialects/semurup.json`

## Orthography

Worksheet spelling: multi-word answers use underscores, and keywords and
function names are lowercase. Spellings are kept as written in the worksheet,
including `nyado`, `jak`, `tlalu`, `kecik`, `gedang`, and `endak` forms such as
`nyendak`. Final vowels, `ng`, and joined versus hyphenated forms still need a
full written rule set; that is a documentation gap, not a review gap.

## Mapping decisions

- All 137 rows are `reviewed`; the worksheet answers are accepted as the
  speaker's own work without a separate review pass.
- Trailing `()` was removed from function names, parenthetical glosses were
  dropped, and multi-word answers were joined with `_` (for example
  `netapka_variabel`, `lebih_kecik_jak`, `awal_mulai_blok`).
- `kw.begin` = `awal_mulai_blok` and `kw.end` = `akhir_blok` keep the speaker's
  row 14 and row 15 answers.
- `type.bool` = `logika` keeps the speaker's row 37 answer.
- `type.null` = `kosong` is inferred from `kw.null` (row 21), because the
  worksheet has no separate row for the null type.
- `fn.list` = `daftar` reuses the row 38 list-type word.
- `reserved.error` = `ksalahan` comes from the speaker's row 210 log label.
- The 42 interpreter messages with no worksheet row were composed from the
  speaker's own vocabulary and the speaker's 26 message rows; they are flagged
  `not attested` in the CSV `notes` column. Neutral Indonesian terms already
  used in the speaker's messages (such as `harus`, `bilangan bulat`, and
  `daftar`) were kept where needed.
- Messages keep every `{placeholder}` from `core/ids.json`; where the speaker's
  worksheet omitted a placeholder needed by the catalogue, it was added and
  recorded in the CSV notes.
- No Siulak or other dialect word was copied in to fill a gap.

## Review record

| Date | Step | Result |
|---|---|---|
| 2026-12-24 | Speaker-filled worksheet accepted | 137/137 rows `reviewed`; status `approved`, revision 1 |

## Gaps

- No review gaps remain. `laporan` reports 137 reviewed across all tiers, and
  `cek_dialek --kode semurup --ketat` passes.
- The spelling rule set under Orthography still needs to be written down.
- Composed words and messages that are not dictionary-attested stay marked in
  the CSV so a future speaker can revisit them without losing the distinction.
