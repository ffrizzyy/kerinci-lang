# Rawang

Status: **approved, revision 2.** All 137 catalogue IDs are answered from
Muhammad Adjie Alfarisi's worksheet, and every row is `reviewed`. The speaker
confirmed the vocabulary; the dialect takes no English fallback.

## Provenance

- Speaker(s): Muhammad Adjie Alfarisi (worksheet draft, 21 tables, 308 rows)
- Maintainer: KerinciLang core
- Reviewer: Muhammad Adjie Alfarisi
- Sources: the Rawang translation worksheet (speaker draft); `dialects/src/rawang.csv` (137 IDs, composed only from the speaker's own words)
- Licence: CC BY-SA 4.0
- Canonical worksheet: `dialects/src/rawang.csv`
- Runtime data: `dialects/rawang.json`

## Orthography

Worksheet spelling: multi-word answers use underscores (for example
`bukek_blok`), and keywords and function names are lowercase. Final vowels,
`ng`, glottal stops, and hyphenated versus joined forms still need a written
rule set; that is a documentation gap, not a review gap.

## Mapping decisions

- All 137 rows are `reviewed`.
- Multi-word answers are underscore-joined. Compositions built from the
  speaker's own words stay flagged "not attested" in the CSV `notes` column
  because they are not dictionary entries, but the speaker confirmed them in
  review.
- Words are composed only from the speaker's vocabulary. No Siulak word was
  copied in to fill a gap.

## Review record

| Date | Step | Result |
|---|---|---|
| 2026-12-14 | Speaker review | 137/137 rows `reviewed`; status `approved`, revision 2 |

## Gaps

- No review gaps remain. `laporan` reports 137 reviewed across all tiers.
- The spelling rule set under Orthography still needs to be written down.
- Composed words that are not dictionary-attested stay marked in the CSV so a
  future speaker can revisit them without losing the distinction.
