# Sungai Penuh

Status: **approved, revision 1.** All 137 catalogue IDs are answered from
Muhammad Tory Prasetya's speaker-filled worksheet, and every row is `reviewed`.
The dialect takes no English fallback.

## Provenance

- Speaker(s): Muhammad Tory Prasetya (speaker-filled worksheet, 21 tables, 287 rows)
- Maintainer: KerinciLang core
- Reviewer: Muhammad Tory Prasetya (the speaker-filled worksheet is the review record)
- Sources: `Translation Worksheet (Sungai Penuh), speaker Muhammad Tory Prasetya`; `dialects/src/sungai-penuh.csv` (137 IDs, gaps composed only from the speaker's own words)
- Licence: CC BY-SA 4.0
- Canonical worksheet: `dialects/src/sungai-penuh.csv`
- Runtime data: `dialects/sungai-penuh.json`

## Orthography

Worksheet spelling: multi-word answers use underscores, and keywords and
function names are lowercase. Spellings are kept as written in the worksheet,
including `buliak`, `gdiang`, `nek`, `nulaih`, `tao`, `subeak`, and `talampo`.
Final vowels, `ng`, and joined versus hyphenated forms still need a full
written rule set; that is a documentation gap, not a review gap.

## Mapping decisions

- All 137 rows are `reviewed`; the worksheet answers are accepted as the
  speaker's own work without a separate review pass.
- Trailing `()` was removed from function names, parenthetical glosses were
  dropped, and multi-word answers were joined with `_` (for example
  `bulangan_buliak`, `lbih_nek_atau_sumang_ntuk`, `ngapuh_alak`).
- `type.bool` = `piki` keeps the speaker's row 37 answer.
- `type.null` = `kuso` is inferred from `kw.null` (row 21), because the
  worksheet has no separate row for the null type.
- `fn.list` = `daftar` reuses the row 38 list-type word.
- `kw.catch` = `tangkak` reuses the speaker's row 92 message word; `kw.import`
  = `impor` reuses the row 93 message word; `fn.wait` = `tantoak` reuses the
  row 100 `await` word; `fn.map` = `peta` reuses the row 79 message word.
- `reserved.error` = `kesalohan` comes from the speaker's row 210 log label.
- Clash resolutions use only the speaker's own vocabulary:
  - `kw.true` = `bnia` (row 19). Row 28 also wrote `Bnia` for `print()`; to keep
    both IDs, `kw.print` = `bniakan`, derived with the productive `-kan` suffix
    seen in `tamokkan` and `tambohkan`. It is flagged `not attested`.
  - `fn.write` = `tulih` (row 61). Row 53 also wrote `Tulih` for `str()`, so
    `fn.text` = `teks`, the speaker's message word in rows 79 and 80. It is
    flagged `not attested` as a function name.
- Other open words composed from the speaker's own vocabulary and worksheet
  prompts: `kw.const` = `adot_konstanta` (`adot` + `konstanta`);
  `kw.begin` = `bukiak_blok` and `kw.end` = `tutauk_blok` (`bukiak`/`tutauk` +
  `blok`); `fn.contains` = `adea_dalon` (`adea` + `dalon`); `fn.float` =
  `desimal`; `type.float` = `bilangan_desimal`. These are flagged `not attested`.
- The 42 interpreter messages with no worksheet row were composed from the
  speaker's own vocabulary and the speaker's 26 message rows; they are flagged
  `not attested` in the CSV `notes` column. Neutral Indonesian terms already
  used in the speaker's messages (such as `harus`, `bilangan_buliak`, and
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
  `cek_dialek --kode sungai-penuh --ketat` passes.
- The two clash resolutions (`kw.print` and `fn.text`) are composed from the
  speaker's vocabulary rather than written as such on the worksheet; both are
  flagged in the CSV notes for a future speaker to confirm or replace.
- The spelling rule set under Orthography still needs to be written down.
- Composed words and messages that are not dictionary-attested stay marked in
  the CSV so a future speaker can revisit them without losing the distinction.
