# Raw data issues

This inventory records known and automatically detected issues in the current
raw workbooks, checked on 30 December 2026. Sheet names and cell references use
Excel notation. It is not a complete audit: absence from this list does not
guarantee that a workbook is correct. Some entries are potential issues, not
confirmed errors.

Check the original published results before editing a workbook. Do not change
team scores solely to make them match archer-score sums: the published source
may itself contain discrepancies. Re-run the appropriate parser after making
verified corrections; the app reads parsed JSON, not the workbooks directly.
The [README](../README.md#export-workbook-data) has the commands.

<!-- Inventory tables generated from the current source workbooks. -->

## Team headings that do not match scheduled teams

These archer-score headings could not be matched by the parser to a team in
the workbook schedule. Check the names and team numbers against the official
source; similar names are not proof that two teams are the same.
Until resolved, affected archer scores may not appear in match details.

### Winter (106 heading occurrences)

| Workbook | Sheet and cell |
| --- | --- |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg1!A29` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg2!A29` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg3!A29` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg4!A29` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg5!A29` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg6!A29` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg7!A29` |
| [Inne-22 23, Compound, div 3.xls](<raw/winter/team/Inne-22 23, Compound, div 3.xls>) | `Omg1!A29` |
| [Inne-22 23, Compound, div 3.xls](<raw/winter/team/Inne-22 23, Compound, div 3.xls>) | `Omg2!A29` |
| [Inne-22 23, Recurve, div 1.xls](<raw/winter/team/Inne-22 23, Recurve, div 1.xls>) | `Omg1!A21` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg1!A14` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg2!A14` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg3!A14` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg4!A14` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg5!A14` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg6!A14` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg7!A14` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg1!A49` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg2!A49` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg3!A49` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg4!A44` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg5!A44` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg6!A44` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg7!A44` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg1!A39` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg2!A39` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg3!A39` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg4!A39` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg5!A39` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg6!A39` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg7!A39` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg1!A44` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg2!A44` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg3!A44` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg4!A29` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg5!A29` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg6!A29` |
| [Inne-23 24, Recurve, div 4.xls](<raw/winter/team/Inne-23 24, Recurve, div 4.xls>) | `Omg5!A14` |
| [Inne-23 24, Recurve, div 4.xls](<raw/winter/team/Inne-23 24, Recurve, div 4.xls>) | `Omg6!A14` |
| [Inne-23 24, Recurve, div 4.xls](<raw/winter/team/Inne-23 24, Recurve, div 4.xls>) | `Omg7!A14` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg1!A44` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg2!A44` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg3!A44` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg4!A44` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg5!A44` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg6!A44` |
| [Inne-23 24, Traditional, div 1.xls](<raw/winter/team/Inne-23 24, Traditional, div 1.xls>) | `Omg7!A44` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg1!A24` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg2!A24` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg3!A24` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg4!A24` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg5!A24` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg6!A24` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg1!A49` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg2!A24` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg3!A24` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg4!A24` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg5!A24` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg6!A24` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg7!A14` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg1!A34` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg2!A34` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg3!A34` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg4!A34` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg5!A34` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg6!A34` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg1!A39` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg2!A39` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg3!A39` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg4!A39` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg5!A39` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg6!A39` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg7!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg1!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg1!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg2!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg2!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg3!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg3!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg4!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg4!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg5!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg5!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg6!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg6!A39` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg7!A29` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg7!A39` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg1!A39` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg2!A39` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg3!A39` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg4!A39` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg5!A19` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg6!A19` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg7!A19` |
| [Inne-26 27, Barebow, div 1.xls](<raw/winter/team/Inne-26 27, Barebow, div 1.xls>) | `Omg1!A39` |
| [Inne-26 27, Barebow, div 1.xls](<raw/winter/team/Inne-26 27, Barebow, div 1.xls>) | `Omg2!A39` |
| [Inne-26 27, Barebow, div 1.xls](<raw/winter/team/Inne-26 27, Barebow, div 1.xls>) | `Omg3!A39` |
| [Inne-26 27, Compound, div 3.xls](<raw/winter/team/Inne-26 27, Compound, div 3.xls>) | `Omg1!A39` |
| [Inne-26 27, Compound, div 3.xls](<raw/winter/team/Inne-26 27, Compound, div 3.xls>) | `Omg2!A39` |
| [Inne-26 27, Compound, div 3.xls](<raw/winter/team/Inne-26 27, Compound, div 3.xls>) | `Omg3!A39` |
| [Inne-26 27, Recurve, div 5.xls](<raw/winter/team/Inne-26 27, Recurve, div 5.xls>) | `Omg1!A19` |
| [Inne-26 27, Recurve, div 5.xls](<raw/winter/team/Inne-26 27, Recurve, div 5.xls>) | `Omg2!A19` |
| [Inne-26 27, Recurve, div 5.xls](<raw/winter/team/Inne-26 27, Recurve, div 5.xls>) | `Omg3!A19` |
| [Inne-26 27, Traditional, div 2.xls](<raw/winter/team/Inne-26 27, Traditional, div 2.xls>) | `Omg1!A34` |
| [Inne-26 27, Traditional, div 2.xls](<raw/winter/team/Inne-26 27, Traditional, div 2.xls>) | `Omg2!A34` |
| [Inne-26 27, Traditional, div 2.xls](<raw/winter/team/Inne-26 27, Traditional, div 2.xls>) | `Omg3!A34` |

### Summer (98 heading occurrences)

| Workbook | Sheet and cell |
| --- | --- |
| [Barebow B1 Ute 2023.xlsx](<raw/summer/team/Barebow B1 Ute 2023.xlsx>) | `Omg 1!A21` |
| [Barebow B1 Ute 2023.xlsx](<raw/summer/team/Barebow B1 Ute 2023.xlsx>) | `Omg 2!A19` |
| [Barebow B1 Ute 2023.xlsx](<raw/summer/team/Barebow B1 Ute 2023.xlsx>) | `Omg 3!A19` |
| [Barebow B1 Ute 2023.xlsx](<raw/summer/team/Barebow B1 Ute 2023.xlsx>) | `Omg 4!A19` |
| [Barebow B1 Ute 2023.xlsx](<raw/summer/team/Barebow B1 Ute 2023.xlsx>) | `Omg 5!A20` |
| [Barebow B1 Ute 2024.xlsx](<raw/summer/team/Barebow B1 Ute 2024.xlsx>) | `Omg 1!A21` |
| [Barebow B1 Ute 2024.xlsx](<raw/summer/team/Barebow B1 Ute 2024.xlsx>) | `Omg 2!A19` |
| [Barebow B1 Ute 2024.xlsx](<raw/summer/team/Barebow B1 Ute 2024.xlsx>) | `Omg 3!A19` |
| [Barebow B1 Ute 2024.xlsx](<raw/summer/team/Barebow B1 Ute 2024.xlsx>) | `Omg 4!A19` |
| [Barebow B1 Ute 2024.xlsx](<raw/summer/team/Barebow B1 Ute 2024.xlsx>) | `Omg 5!A39` |
| [Barebow B1 Ute 2025.xlsx](<raw/summer/team/Barebow B1 Ute 2025.xlsx>) | `Omg 1!A21` |
| [Barebow B1 Ute 2025.xlsx](<raw/summer/team/Barebow B1 Ute 2025.xlsx>) | `Omg 2!A19` |
| [Barebow B1 Ute 2025.xlsx](<raw/summer/team/Barebow B1 Ute 2025.xlsx>) | `Omg 3!A19` |
| [Barebow B1 Ute 2025.xlsx](<raw/summer/team/Barebow B1 Ute 2025.xlsx>) | `Omg 4!A19` |
| [Barebow B1 Ute 2025.xlsx](<raw/summer/team/Barebow B1 Ute 2025.xlsx>) | `Omg 5!A19` |
| [Barebow B1 Ute 2026.xlsx](<raw/summer/team/Barebow B1 Ute 2026.xlsx>) | `Omg 1!A21` |
| [Barebow B1 Ute 2026.xlsx](<raw/summer/team/Barebow B1 Ute 2026.xlsx>) | `Omg 2!A19` |
| [Barebow B1 Ute 2026.xlsx](<raw/summer/team/Barebow B1 Ute 2026.xlsx>) | `Omg 3!A19` |
| [Barebow B1 Ute 2026.xlsx](<raw/summer/team/Barebow B1 Ute 2026.xlsx>) | `Omg 4!A19` |
| [Barebow B1 Ute 2026.xlsx](<raw/summer/team/Barebow B1 Ute 2026.xlsx>) | `Omg 5!A19` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 1!A14` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 1!A24` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 2!A14` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 2!A24` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 3!A14` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 3!A24` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 4!A14` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 4!A24` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 5!A14` |
| [Barebow B3 Ute 2025.xlsx](<raw/summer/team/Barebow B3 Ute 2025.xlsx>) | `Omg 5!A24` |
| [Barebow B6 Ute 2026.xlsx](<raw/summer/team/Barebow B6 Ute 2026.xlsx>) | `Omg 1!A21` |
| [Barebow B6 Ute 2026.xlsx](<raw/summer/team/Barebow B6 Ute 2026.xlsx>) | `Omg 2!A19` |
| [Barebow B6 Ute 2026.xlsx](<raw/summer/team/Barebow B6 Ute 2026.xlsx>) | `Omg 3!A19` |
| [Barebow B6 Ute 2026.xlsx](<raw/summer/team/Barebow B6 Ute 2026.xlsx>) | `Omg 4!A19` |
| [Barebow B6 Ute 2026.xlsx](<raw/summer/team/Barebow B6 Ute 2026.xlsx>) | `Omg 5!A19` |
| [Compound C2 Ute 2025.xlsx](<raw/summer/team/Compound C2 Ute 2025.xlsx>) | `Omg 1!A34` |
| [Compound C2 Ute 2025.xlsx](<raw/summer/team/Compound C2 Ute 2025.xlsx>) | `Omg 2!A34` |
| [Compound C2 Ute 2025.xlsx](<raw/summer/team/Compound C2 Ute 2025.xlsx>) | `Omg 3!A34` |
| [Compound C2 Ute 2025.xlsx](<raw/summer/team/Compound C2 Ute 2025.xlsx>) | `Omg 4!A34` |
| [Compound C2 Ute 2025.xlsx](<raw/summer/team/Compound C2 Ute 2025.xlsx>) | `Omg 5!A34` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 1!A29` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 2!A29` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 3!A29` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 4!A29` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 5!A29` |
| [Longbow L2 Ute 2023.xlsx](<raw/summer/team/Longbow L2 Ute 2023.xlsx>) | `Omg 1!A36` |
| [Longbow L2 Ute 2023.xlsx](<raw/summer/team/Longbow L2 Ute 2023.xlsx>) | `Omg 2!A34` |
| [Longbow L2 Ute 2023.xlsx](<raw/summer/team/Longbow L2 Ute 2023.xlsx>) | `Omg 3!A29` |
| [Longbow L2 Ute 2023.xlsx](<raw/summer/team/Longbow L2 Ute 2023.xlsx>) | `Omg 4!A29` |
| [Longbow L2 Ute 2023.xlsx](<raw/summer/team/Longbow L2 Ute 2023.xlsx>) | `Omg 5!A30` |
| [Långbåge L2 Ute 2025.xlsx](<raw/summer/team/Långbåge L2 Ute 2025.xlsx>) | `Omg 1!A14` |
| [Långbåge L2 Ute 2025.xlsx](<raw/summer/team/Långbåge L2 Ute 2025.xlsx>) | `Omg 2!A14` |
| [Långbåge L2 Ute 2025.xlsx](<raw/summer/team/Långbåge L2 Ute 2025.xlsx>) | `Omg 3!A14` |
| [Långbåge L2 Ute 2025.xlsx](<raw/summer/team/Långbåge L2 Ute 2025.xlsx>) | `Omg 4!A14` |
| [Långbåge L2 Ute 2025.xlsx](<raw/summer/team/Långbåge L2 Ute 2025.xlsx>) | `Omg 5!A14` |
| [Recurve R1 Ute 2023.xlsx](<raw/summer/team/Recurve R1 Ute 2023.xlsx>) | `Omg 1!A41` |
| [Recurve R1 Ute 2023.xlsx](<raw/summer/team/Recurve R1 Ute 2023.xlsx>) | `Omg 2!A39` |
| [Recurve R1 Ute 2023.xlsx](<raw/summer/team/Recurve R1 Ute 2023.xlsx>) | `Omg 3!A39` |
| [Recurve R1 Ute 2023.xlsx](<raw/summer/team/Recurve R1 Ute 2023.xlsx>) | `Omg 4!A39` |
| [Recurve R1 Ute 2023.xlsx](<raw/summer/team/Recurve R1 Ute 2023.xlsx>) | `Omg 5!A40` |
| [Recurve R3 Ute 2025.xlsx](<raw/summer/team/Recurve R3 Ute 2025.xlsx>) | `Omg 1!A34` |
| [Recurve R3 Ute 2025.xlsx](<raw/summer/team/Recurve R3 Ute 2025.xlsx>) | `Omg 2!A34` |
| [Recurve R3 Ute 2025.xlsx](<raw/summer/team/Recurve R3 Ute 2025.xlsx>) | `Omg 3!A34` |
| [Recurve R3 Ute 2025.xlsx](<raw/summer/team/Recurve R3 Ute 2025.xlsx>) | `Omg 4!A34` |
| [Recurve R3 Ute 2025.xlsx](<raw/summer/team/Recurve R3 Ute 2025.xlsx>) | `Omg 5!A34` |
| [Recurve R4 Ute 2023.xlsx](<raw/summer/team/Recurve R4 Ute 2023.xlsx>) | `Omg 4!A25` |
| [Recurve R4 Ute 2025.xlsx](<raw/summer/team/Recurve R4 Ute 2025.xlsx>) | `Omg 1!A34` |
| [Recurve R4 Ute 2025.xlsx](<raw/summer/team/Recurve R4 Ute 2025.xlsx>) | `Omg 2!A34` |
| [Recurve R4 Ute 2025.xlsx](<raw/summer/team/Recurve R4 Ute 2025.xlsx>) | `Omg 3!A34` |
| [Recurve R4 Ute 2025.xlsx](<raw/summer/team/Recurve R4 Ute 2025.xlsx>) | `Omg 4!A34` |
| [Recurve R4 Ute 2025.xlsx](<raw/summer/team/Recurve R4 Ute 2025.xlsx>) | `Omg 5!A34` |
| [Recurve R4 Ute 2026.xlsx](<raw/summer/team/Recurve R4 Ute 2026.xlsx>) | `Omg 1!A29` |
| [Recurve R4 Ute 2026.xlsx](<raw/summer/team/Recurve R4 Ute 2026.xlsx>) | `Omg 2!A29` |
| [Recurve R4 Ute 2026.xlsx](<raw/summer/team/Recurve R4 Ute 2026.xlsx>) | `Omg 3!A29` |
| [Recurve R5 Ute 2023.xlsx](<raw/summer/team/Recurve R5 Ute 2023.xlsx>) | `Omg 1!A41` |
| [Recurve R5 Ute 2023.xlsx](<raw/summer/team/Recurve R5 Ute 2023.xlsx>) | `Omg 2!A39` |
| [Recurve R5 Ute 2023.xlsx](<raw/summer/team/Recurve R5 Ute 2023.xlsx>) | `Omg 3!A39` |
| [Recurve R5 Ute 2023.xlsx](<raw/summer/team/Recurve R5 Ute 2023.xlsx>) | `Omg 4!A39` |
| [Traditional T1 Ute 2023.xlsx](<raw/summer/team/Traditional T1 Ute 2023.xlsx>) | `Omg 1!A29` |
| [Traditional T1 Ute 2023.xlsx](<raw/summer/team/Traditional T1 Ute 2023.xlsx>) | `Omg 2!A27` |
| [Traditional T1 Ute 2023.xlsx](<raw/summer/team/Traditional T1 Ute 2023.xlsx>) | `Omg 3!A27` |
| [Traditional T1 Ute 2023.xlsx](<raw/summer/team/Traditional T1 Ute 2023.xlsx>) | `Omg 4!A27` |
| [Traditional T1 Ute 2023.xlsx](<raw/summer/team/Traditional T1 Ute 2023.xlsx>) | `Omg 5!A28` |
| [Traditionel T1 Ute 2026.xlsx](<raw/summer/team/Traditionel T1 Ute 2026.xlsx>) | `Omg 1!A41` |
| [Traditionel T1 Ute 2026.xlsx](<raw/summer/team/Traditionel T1 Ute 2026.xlsx>) | `Omg 2!A39` |
| [Traditionel T1 Ute 2026.xlsx](<raw/summer/team/Traditionel T1 Ute 2026.xlsx>) | `Omg 3!A39` |
| [Traditionel T1 Ute 2026.xlsx](<raw/summer/team/Traditionel T1 Ute 2026.xlsx>) | `Omg 4!A39` |
| [Traditionel T1 Ute 2026.xlsx](<raw/summer/team/Traditionel T1 Ute 2026.xlsx>) | `Omg 5!A39` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 1!A14` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 2!A14` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 3!A14` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 4!A14` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 5!A14` |
| [Traditionel, T2 Ute 2025.xlsx](<raw/summer/team/Traditionel, T2 Ute 2025.xlsx>) | `Omg 1!A24` |
| [Traditionel, T2 Ute 2025.xlsx](<raw/summer/team/Traditionel, T2 Ute 2025.xlsx>) | `Omg 2!A24` |
| [Traditionel, T2 Ute 2025.xlsx](<raw/summer/team/Traditionel, T2 Ute 2025.xlsx>) | `Omg 3!A24` |
| [Traditionel, T2 Ute 2025.xlsx](<raw/summer/team/Traditionel, T2 Ute 2025.xlsx>) | `Omg 4!A24` |
| [Traditionel, T2 Ute 2025.xlsx](<raw/summer/team/Traditionel, T2 Ute 2025.xlsx>) | `Omg 5!A19` |

## Matches not matched to the schedule

These round-sheet team pairs are absent from the same round's schedule.
Check team names, ordering, and the original source before editing; the app
may display the scheduled fixture without its recorded score.

### Winter (68 match pairs)

| Workbook | Sheet and cell |
| --- | --- |
| [Inne-22 23, Barebow, div 1.xls](<raw/winter/team/Inne-22 23, Barebow, div 1.xls>) | `Omg5!A10:B10` |
| [Inne-22 23, Barebow, div 2.xls](<raw/winter/team/Inne-22 23, Barebow, div 2.xls>) | `Omg5!A10:B10` |
| [Inne-22 23, Barebow, div 3.xls](<raw/winter/team/Inne-22 23, Barebow, div 3.xls>) | `Omg5!A10:B10` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg5!A10:B10` |
| [Inne-22 23, Compound, div 1.xls](<raw/winter/team/Inne-22 23, Compound, div 1.xls>) | `Omg7!A10:B10` |
| [Inne-22 23, Compound, div 2.xls](<raw/winter/team/Inne-22 23, Compound, div 2.xls>) | `Omg7!A8:B8` |
| [Inne-22 23, Compound, div 3.xls](<raw/winter/team/Inne-22 23, Compound, div 3.xls>) | `Omg7!A8:B8` |
| [Inne-22 23, Traditional, div 1.xls](<raw/winter/team/Inne-22 23, Traditional, div 1.xls>) | `Omg1!A10:B10` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg1!A9:B9` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg2!A7:B7` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg3!A9:B9` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg4!A10:B10` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg5!A9:B9` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg6!A9:B9` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg7!A10:B10` |
| [Inne-23 24, Barebow, div 2.xls](<raw/winter/team/Inne-23 24, Barebow, div 2.xls>) | `Omg7!A10:B10` |
| [Inne-23 24, Barebow, div 3.xls](<raw/winter/team/Inne-23 24, Barebow, div 3.xls>) | `Omg7!A10:B10` |
| [Inne-23 24, Barebow, div 4.xls](<raw/winter/team/Inne-23 24, Barebow, div 4.xls>) | `Omg7!A10:B10` |
| [Inne-23 24, Barebow, div 5.xls](<raw/winter/team/Inne-23 24, Barebow, div 5.xls>) | `Omg7!A10:B10` |
| [Inne-23 24, Recurve, div 1.xls](<raw/winter/team/Inne-23 24, Recurve, div 1.xls>) | `Omg1!A10:B10` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg1!A10:B10` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg2!A10:B10` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg3!A8:B8` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg4!A8:B8` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg5!A10:B10` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg6!A8:B8` |
| [Inne-23 24, Recurve, div 2.xls](<raw/winter/team/Inne-23 24, Recurve, div 2.xls>) | `Omg7!A5:B5` |
| [Inne-23 24, Recurve, div 3.xls](<raw/winter/team/Inne-23 24, Recurve, div 3.xls>) | `Omg1!A10:B10` |
| [Inne-23 24, Recurve, div 4.xls](<raw/winter/team/Inne-23 24, Recurve, div 4.xls>) | `Omg1!A10:B10` |
| [Inne-24 25, Barebow, div 1.xls](<raw/winter/team/Inne-24 25, Barebow, div 1.xls>) | `Omg7!A10:B10` |
| [Inne-24 25, Barebow, div 2.xls](<raw/winter/team/Inne-24 25, Barebow, div 2.xls>) | `Omg7!A10:B10` |
| [Inne-24 25, Barebow, div 3.xls](<raw/winter/team/Inne-24 25, Barebow, div 3.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Barebow, div 4.xls](<raw/winter/team/Inne-24 25, Barebow, div 4.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Barebow, div 6.xls](<raw/winter/team/Inne-24 25, Barebow, div 6.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Compound, div 1.xls](<raw/winter/team/Inne-24 25, Compound, div 1.xls>) | `Omg6!A10:B10` |
| [Inne-24 25, Compound, div 2.xls](<raw/winter/team/Inne-24 25, Compound, div 2.xls>) | `Omg6!A10:B10` |
| [Inne-24 25, Compound, div 3.xls](<raw/winter/team/Inne-24 25, Compound, div 3.xls>) | `Omg6!A10:B10` |
| [Inne-24 25, Compound, div 4.xls](<raw/winter/team/Inne-24 25, Compound, div 4.xls>) | `Omg6!A10:B10` |
| [Inne-24 25, Longbow, div 1.xls](<raw/winter/team/Inne-24 25, Longbow, div 1.xls>) | `Omg6!A10:B10` |
| [Inne-24 25, Longbow, div 2.xls](<raw/winter/team/Inne-24 25, Longbow, div 2.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg7!A7:B7` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg7!A8:B8` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg7!A9:B9` |
| [Inne-24 25, Longbow, div 3.xls](<raw/winter/team/Inne-24 25, Longbow, div 3.xls>) | `Omg7!A10:B10` |
| [Inne-24 25, Recurve, div 1.xls](<raw/winter/team/Inne-24 25, Recurve, div 1.xls>) | `Omg1!A10:B10` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg1!A10:B10` |
| [Inne-24 25, Recurve, div 3.xls](<raw/winter/team/Inne-24 25, Recurve, div 3.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Recurve, div 4.xls](<raw/winter/team/Inne-24 25, Recurve, div 4.xls>) | `Omg5!A10:B10` |
| [Inne-24 25, Recurve, div 5.xls](<raw/winter/team/Inne-24 25, Recurve, div 5.xls>) | `Omg5!A10:B10` |
| [Inne-25 26, Barebow, div 1.xls](<raw/winter/team/Inne-25 26, Barebow, div 1.xls>) | `Omg7!A10:B10` |
| [Inne-25 26, Barebow, div 2.xls](<raw/winter/team/Inne-25 26, Barebow, div 2.xls>) | `Omg6!A10:B10` |
| [Inne-25 26, Barebow, div 3.xls](<raw/winter/team/Inne-25 26, Barebow, div 3.xls>) | `Omg6!A10:B10` |
| [Inne-25 26, Barebow, div 4.xls](<raw/winter/team/Inne-25 26, Barebow, div 4.xls>) | `Omg6!A10:B10` |
| [Inne-25 26, Barebow, div 5.xls](<raw/winter/team/Inne-25 26, Barebow, div 5.xls>) | `Omg6!A10:B10` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg6!A10:B10` |
| [Inne-25 26, Compound, div 1.xls](<raw/winter/team/Inne-25 26, Compound, div 1.xls>) | `Omg3!A10:B10` |
| [Inne-25 26, Compound, div 2.xls](<raw/winter/team/Inne-25 26, Compound, div 2.xls>) | `Omg3!A10:B10` |
| [Inne-25 26, Compound, div 3.xls](<raw/winter/team/Inne-25 26, Compound, div 3.xls>) | `Omg3!A10:B10` |
| [Inne-25 26, Longbow, div 1.xls](<raw/winter/team/Inne-25 26, Longbow, div 1.xls>) | `Omg1!A10:B10` |
| [Inne-25 26, Longbow, div 2.xls](<raw/winter/team/Inne-25 26, Longbow, div 2.xls>) | `Omg1!A10:B10` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg1!A10:B10` |
| [Inne-25 26, Recurve, div 3.xls](<raw/winter/team/Inne-25 26, Recurve, div 3.xls>) | `Omg3!A10:B10` |
| [Inne-25 26, Recurve, div 4.xls](<raw/winter/team/Inne-25 26, Recurve, div 4.xls>) | `Omg3!A10:B10` |
| [Inne-26 27, Barebow, div 1.xls](<raw/winter/team/Inne-26 27, Barebow, div 1.xls>) | `Omg4!A10:B10` |
| [Inne-26 27, Barebow, div 3.xls](<raw/winter/team/Inne-26 27, Barebow, div 3.xls>) | `Omg1!A10:B10` |
| [Inne-26 27, Barebow, div 5.xls](<raw/winter/team/Inne-26 27, Barebow, div 5.xls>) | `Omg5!A11:B11` |

### Summer (10 match pairs)

| Workbook | Sheet and cell |
| --- | --- |
| [Recurve R3 Ute 2024.xlsx](<raw/summer/team/Recurve R3 Ute 2024.xlsx>) | `Omg 5!A8:B8` |
| [Traditionel T2 Ute 2026.xlsx](<raw/summer/team/Traditionel T2 Ute 2026.xlsx>) | `Omg 1!A10:B10` |
| [Traditionel T2 Ute 2026.xlsx](<raw/summer/team/Traditionel T2 Ute 2026.xlsx>) | `Omg 3!A9:B9` |
| [Traditionel T2 Ute 2026.xlsx](<raw/summer/team/Traditionel T2 Ute 2026.xlsx>) | `Omg 4!A7:B7` |
| [Traditionel T2 Ute 2026.xlsx](<raw/summer/team/Traditionel T2 Ute 2026.xlsx>) | `Omg 5!A9:B9` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 1!A9:B9` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 2!A7:B7` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 3!A7:B7` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 4!A7:B7` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 5!A7:B7` |

## Team score and archer-score sum differ

Each cell below contains a recorded team score that differs from the sum of
the recorded archers matched to that team and round. These are source-data
discrepancies, not instructions to force values to agree. Check the original
published source; preserve the recorded values unless a correction is verified.
Teams without matched archer scores cannot be checked by this comparison.
If a team plays multiple matches in a round, the same archer scores are
compared with each match. The app flags mismatches for displayed fixtures.

### Winter (90 team-score cells)

87 concern scheduled fixtures; 3 concern
result rows not matched to the schedule.

| Workbook | Sheet and cell |
| --- | --- |
| [Inne-22 23, Barebow, div 1.xls](<raw/winter/team/Inne-22 23, Barebow, div 1.xls>) | `Omg3!E11` |
| [Inne-22 23, Barebow, div 2.xls](<raw/winter/team/Inne-22 23, Barebow, div 2.xls>) | `Omg7!E7` |
| [Inne-22 23, Barebow, div 3.xls](<raw/winter/team/Inne-22 23, Barebow, div 3.xls>) | `Omg1!E7` |
| [Inne-22 23, Barebow, div 3.xls](<raw/winter/team/Inne-22 23, Barebow, div 3.xls>) | `Omg1!E9` |
| [Inne-22 23, Barebow, div 3.xls](<raw/winter/team/Inne-22 23, Barebow, div 3.xls>) | `Omg1!E11` |
| [Inne-22 23, Barebow, div 4.xls](<raw/winter/team/Inne-22 23, Barebow, div 4.xls>) | `Omg1!E7` |
| [Inne-22 23, Compound, div 3.xls](<raw/winter/team/Inne-22 23, Compound, div 3.xls>) | `Omg4!E8` |
| [Inne-22 23, Compound, div 3.xls](<raw/winter/team/Inne-22 23, Compound, div 3.xls>) | `Omg6!C7` |
| [Inne-22 23, Longbow, div 1.xls](<raw/winter/team/Inne-22 23, Longbow, div 1.xls>) | `Omg2!E10` |
| [Inne-22 23, Longbow, div 2.xls](<raw/winter/team/Inne-22 23, Longbow, div 2.xls>) | `Omg3!E7` |
| [Inne-22 23, Longbow, div 2.xls](<raw/winter/team/Inne-22 23, Longbow, div 2.xls>) | `Omg5!C10` |
| [Inne-22 23, Longbow, div 3.xls](<raw/winter/team/Inne-22 23, Longbow, div 3.xls>) | `Omg4!C7` |
| [Inne-22 23, Longbow, div 3.xls](<raw/winter/team/Inne-22 23, Longbow, div 3.xls>) | `Omg4!E9` |
| [Inne-22 23, Longbow, div 3.xls](<raw/winter/team/Inne-22 23, Longbow, div 3.xls>) | `Omg4!C11` |
| [Inne-22 23, Longbow, div 3.xls](<raw/winter/team/Inne-22 23, Longbow, div 3.xls>) | `Omg6!E11` |
| [Inne-22 23, Recurve, div 1.xls](<raw/winter/team/Inne-22 23, Recurve, div 1.xls>) | `Omg1!E7` |
| [Inne-22 23, Recurve, div 1.xls](<raw/winter/team/Inne-22 23, Recurve, div 1.xls>) | `Omg7!E10` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg1!C10` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg4!C8` |
| [Inne-22 23, Recurve, div 3.xls](<raw/winter/team/Inne-22 23, Recurve, div 3.xls>) | `Omg7!C9` |
| [Inne-22 23, Recurve, div 4.xls](<raw/winter/team/Inne-22 23, Recurve, div 4.xls>) | `Omg5!C7` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg3!E8` |
| [Inne-23 24, Barebow, div 1.xls](<raw/winter/team/Inne-23 24, Barebow, div 1.xls>) | `Omg6!C8` |
| [Inne-23 24, Barebow, div 3.xls](<raw/winter/team/Inne-23 24, Barebow, div 3.xls>) | `Omg5!C8` |
| [Inne-23 24, Barebow, div 5.xls](<raw/winter/team/Inne-23 24, Barebow, div 5.xls>) | `Omg1!E8` |
| [Inne-23 24, Barebow, div 5.xls](<raw/winter/team/Inne-23 24, Barebow, div 5.xls>) | `Omg2!E8` |
| [Inne-23 24, Barebow, div 5.xls](<raw/winter/team/Inne-23 24, Barebow, div 5.xls>) | `Omg2!C10` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg2!C7` |
| [Inne-23 24, Longbow, div 2.xls](<raw/winter/team/Inne-23 24, Longbow, div 2.xls>) | `Omg3!C7` |
| [Inne-23 24, Longbow, div 3.xls](<raw/winter/team/Inne-23 24, Longbow, div 3.xls>) | `Omg2!E7` |
| [Inne-23 24, Recurve, div 1.xls](<raw/winter/team/Inne-23 24, Recurve, div 1.xls>) | `Omg2!E10` |
| [Inne-23 24, Recurve, div 3.xls](<raw/winter/team/Inne-23 24, Recurve, div 3.xls>) | `Omg2!C9` |
| [Inne-23 24, Traditional, div 2.xls](<raw/winter/team/Inne-23 24, Traditional, div 2.xls>) | `Omg6!E7` |
| [Inne-24 25, Barebow, div 1.xls](<raw/winter/team/Inne-24 25, Barebow, div 1.xls>) | `Omg1!E7` |
| [Inne-24 25, Barebow, div 1.xls](<raw/winter/team/Inne-24 25, Barebow, div 1.xls>) | `Omg3!E7` |
| [Inne-24 25, Barebow, div 1.xls](<raw/winter/team/Inne-24 25, Barebow, div 1.xls>) | `Omg4!C9` |
| [Inne-24 25, Barebow, div 3.xls](<raw/winter/team/Inne-24 25, Barebow, div 3.xls>) | `Omg2!E9` |
| [Inne-24 25, Barebow, div 4.xls](<raw/winter/team/Inne-24 25, Barebow, div 4.xls>) | `Omg4!E9` |
| [Inne-24 25, Barebow, div 4.xls](<raw/winter/team/Inne-24 25, Barebow, div 4.xls>) | `Omg5!C7` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg2!E10` |
| [Inne-24 25, Barebow, div 5.xls](<raw/winter/team/Inne-24 25, Barebow, div 5.xls>) | `Omg5!E10` (result not matched to schedule) |
| [Inne-24 25, Compound, div 2.xls](<raw/winter/team/Inne-24 25, Compound, div 2.xls>) | `Omg6!C7` |
| [Inne-24 25, Compound, div 3.xls](<raw/winter/team/Inne-24 25, Compound, div 3.xls>) | `Omg1!C8` |
| [Inne-24 25, Compound, div 4.xls](<raw/winter/team/Inne-24 25, Compound, div 4.xls>) | `Omg3!E7` |
| [Inne-24 25, Longbow, div 1.xls](<raw/winter/team/Inne-24 25, Longbow, div 1.xls>) | `Omg3!E10` |
| [Inne-24 25, Longbow, div 2.xls](<raw/winter/team/Inne-24 25, Longbow, div 2.xls>) | `Omg5!C10` (result not matched to schedule) |
| [Inne-24 25, Longbow, div 2.xls](<raw/winter/team/Inne-24 25, Longbow, div 2.xls>) | `Omg7!C8` |
| [Inne-24 25, Recurve, div 1.xls](<raw/winter/team/Inne-24 25, Recurve, div 1.xls>) | `Omg5!E7` |
| [Inne-24 25, Recurve, div 1.xls](<raw/winter/team/Inne-24 25, Recurve, div 1.xls>) | `Omg7!E8` |
| [Inne-24 25, Recurve, div 2.xls](<raw/winter/team/Inne-24 25, Recurve, div 2.xls>) | `Omg3!C9` |
| [Inne-24 25, Recurve, div 3.xls](<raw/winter/team/Inne-24 25, Recurve, div 3.xls>) | `Omg2!C7` |
| [Inne-24 25, Recurve, div 5.xls](<raw/winter/team/Inne-24 25, Recurve, div 5.xls>) | `Omg2!C7` |
| [Inne-24 25, Recurve, div 5.xls](<raw/winter/team/Inne-24 25, Recurve, div 5.xls>) | `Omg4!E10` |
| [Inne-24 25, Traditional, div 1.xls](<raw/winter/team/Inne-24 25, Traditional, div 1.xls>) | `Omg4!C10` |
| [Inne-24 25, Traditional, div 2.xls](<raw/winter/team/Inne-24 25, Traditional, div 2.xls>) | `Omg5!C7` |
| [Inne-24 25, Traditional, div 2.xls](<raw/winter/team/Inne-24 25, Traditional, div 2.xls>) | `Omg7!C8` |
| [Inne-25 26, Barebow, div 1.xls](<raw/winter/team/Inne-25 26, Barebow, div 1.xls>) | `Omg1!C10` |
| [Inne-25 26, Barebow, div 1.xls](<raw/winter/team/Inne-25 26, Barebow, div 1.xls>) | `Omg5!C7` |
| [Inne-25 26, Barebow, div 1.xls](<raw/winter/team/Inne-25 26, Barebow, div 1.xls>) | `Omg6!E9` |
| [Inne-25 26, Barebow, div 2.xls](<raw/winter/team/Inne-25 26, Barebow, div 2.xls>) | `Omg1!E10` |
| [Inne-25 26, Barebow, div 3.xls](<raw/winter/team/Inne-25 26, Barebow, div 3.xls>) | `Omg5!E10` |
| [Inne-25 26, Barebow, div 4.xls](<raw/winter/team/Inne-25 26, Barebow, div 4.xls>) | `Omg2!C8` |
| [Inne-25 26, Barebow, div 4.xls](<raw/winter/team/Inne-25 26, Barebow, div 4.xls>) | `Omg3!E8` |
| [Inne-25 26, Barebow, div 4.xls](<raw/winter/team/Inne-25 26, Barebow, div 4.xls>) | `Omg7!C7` |
| [Inne-25 26, Barebow, div 6.xls](<raw/winter/team/Inne-25 26, Barebow, div 6.xls>) | `Omg1!C8` |
| [Inne-25 26, Compound, div 1.xls](<raw/winter/team/Inne-25 26, Compound, div 1.xls>) | `Omg2!C11` |
| [Inne-25 26, Compound, div 1.xls](<raw/winter/team/Inne-25 26, Compound, div 1.xls>) | `Omg3!C10` (result not matched to schedule) |
| [Inne-25 26, Compound, div 2.xls](<raw/winter/team/Inne-25 26, Compound, div 2.xls>) | `Omg5!E10` |
| [Inne-25 26, Longbow, div 2.xls](<raw/winter/team/Inne-25 26, Longbow, div 2.xls>) | `Omg4!C11` |
| [Inne-25 26, Longbow, div 2.xls](<raw/winter/team/Inne-25 26, Longbow, div 2.xls>) | `Omg7!C10` |
| [Inne-25 26, Longbow, div 2.xls](<raw/winter/team/Inne-25 26, Longbow, div 2.xls>) | `Omg7!E11` |
| [Inne-25 26, Recurve, div 1.xls](<raw/winter/team/Inne-25 26, Recurve, div 1.xls>) | `Omg6!E7` |
| [Inne-25 26, Recurve, div 2.xls](<raw/winter/team/Inne-25 26, Recurve, div 2.xls>) | `Omg5!C10` |
| [Inne-25 26, Recurve, div 2.xls](<raw/winter/team/Inne-25 26, Recurve, div 2.xls>) | `Omg7!C6` |
| [Inne-25 26, Recurve, div 2.xls](<raw/winter/team/Inne-25 26, Recurve, div 2.xls>) | `Omg7!C11` |
| [Inne-25 26, Recurve, div 3.xls](<raw/winter/team/Inne-25 26, Recurve, div 3.xls>) | `Omg3!E9` |
| [Inne-25 26, Traditional, div 1.xls](<raw/winter/team/Inne-25 26, Traditional, div 1.xls>) | `Omg4!E10` |
| [Inne-25 26, Traditional, div 2.xls](<raw/winter/team/Inne-25 26, Traditional, div 2.xls>) | `Omg4!C10` |
| [Inne-26 27, Barebow, div 1.xls](<raw/winter/team/Inne-26 27, Barebow, div 1.xls>) | `Omg2!C10` |
| [Inne-26 27, Barebow, div 3.xls](<raw/winter/team/Inne-26 27, Barebow, div 3.xls>) | `Omg1!E7` |
| [Inne-26 27, Barebow, div 3.xls](<raw/winter/team/Inne-26 27, Barebow, div 3.xls>) | `Omg1!E12` |
| [Inne-26 27, Compound, div 2.xls](<raw/winter/team/Inne-26 27, Compound, div 2.xls>) | `Omg3!C7` |
| [Inne-26 27, Compound, div 3.xls](<raw/winter/team/Inne-26 27, Compound, div 3.xls>) | `Omg3!C8` |
| [Inne-26 27, Longbow, div 1.xls](<raw/winter/team/Inne-26 27, Longbow, div 1.xls>) | `Omg1!E9` |
| [Inne-26 27, Longbow, div 2.xls](<raw/winter/team/Inne-26 27, Longbow, div 2.xls>) | `Omg3!C8` |
| [Inne-26 27, Longbow, div 2.xls](<raw/winter/team/Inne-26 27, Longbow, div 2.xls>) | `Omg3!E10` |
| [Inne-26 27, Longbow, div 3.xls](<raw/winter/team/Inne-26 27, Longbow, div 3.xls>) | `Omg1!C7` |
| [Inne-26 27, Longbow, div 3.xls](<raw/winter/team/Inne-26 27, Longbow, div 3.xls>) | `Omg1!E11` |
| [Inne-26 27, Recurve, div 3.xls](<raw/winter/team/Inne-26 27, Recurve, div 3.xls>) | `Omg1!C9` |
| [Inne-26 27, Recurve, div 3.xls](<raw/winter/team/Inne-26 27, Recurve, div 3.xls>) | `Omg3!C7` |

### Summer (53 team-score cells)

52 concern scheduled fixtures; 1 concern
result rows not matched to the schedule.

| Workbook | Sheet and cell |
| --- | --- |
| [Barebow B1 Ute 2025.xlsx](<raw/summer/team/Barebow B1 Ute 2025.xlsx>) | `Omg 4!E7` |
| [Barebow B1 Ute 2026.xlsx](<raw/summer/team/Barebow B1 Ute 2026.xlsx>) | `Omg 4!C9` |
| [Barebow B2 Ute 2023.xlsx](<raw/summer/team/Barebow B2 Ute 2023.xlsx>) | `Omg 2!E7` |
| [Barebow B2 Ute 2026.xlsx](<raw/summer/team/Barebow B2 Ute 2026.xlsx>) | `Omg 3!E8` |
| [Barebow B2 Ute 2026.xlsx](<raw/summer/team/Barebow B2 Ute 2026.xlsx>) | `Omg 3!C9` |
| [Barebow B2 Ute 2026.xlsx](<raw/summer/team/Barebow B2 Ute 2026.xlsx>) | `Omg 4!C7` |
| [Barebow B3 Ute 2026.xlsx](<raw/summer/team/Barebow B3 Ute 2026.xlsx>) | `Omg 1!C10` |
| [Barebow B3 Ute 2026.xlsx](<raw/summer/team/Barebow B3 Ute 2026.xlsx>) | `Omg 1!E10` |
| [Barebow B3 Ute 2026.xlsx](<raw/summer/team/Barebow B3 Ute 2026.xlsx>) | `Omg 3!C8` |
| [Barebow B5 Ute 2023.xlsx](<raw/summer/team/Barebow B5 Ute 2023.xlsx>) | `Omg 3!E7` |
| [Barebow B5 Ute 2024.xlsx](<raw/summer/team/Barebow B5 Ute 2024.xlsx>) | `Omg 3!E9` |
| [Barebow B6 Ute 2023.xlsx](<raw/summer/team/Barebow B6 Ute 2023.xlsx>) | `Omg 5!E9` |
| [Barebow B6 Ute 2025.xlsx](<raw/summer/team/Barebow B6 Ute 2025.xlsx>) | `Omg 4!E8` |
| [Barebow B6 Ute 2026.xlsx](<raw/summer/team/Barebow B6 Ute 2026.xlsx>) | `Omg 4!C8` |
| [Compound C1 Ute 2024.xlsx](<raw/summer/team/Compound C1 Ute 2024.xlsx>) | `Omg 3!C7` |
| [Compound C1 Ute 2025.xlsx](<raw/summer/team/Compound C1 Ute 2025.xlsx>) | `Omg 5!E9` |
| [Compound C1 Ute 2026.xlsx](<raw/summer/team/Compound C1 Ute 2026.xlsx>) | `Omg 1!C11` |
| [Compound C2 Ute 2023.xlsx](<raw/summer/team/Compound C2 Ute 2023.xlsx>) | `Omg 3!C8` |
| [Compound C2 Ute 2023.xlsx](<raw/summer/team/Compound C2 Ute 2023.xlsx>) | `Omg 4!C7` |
| [Compound C2 Ute 2024.xlsx](<raw/summer/team/Compound C2 Ute 2024.xlsx>) | `Omg 2!C8` |
| [Compound C2 Ute 2025.xlsx](<raw/summer/team/Compound C2 Ute 2025.xlsx>) | `Omg 1!E10` |
| [Compound C2 Ute 2026.xlsx](<raw/summer/team/Compound C2 Ute 2026.xlsx>) | `Omg 5!C9` |
| [Compound C3 Ute 2024.xlsx](<raw/summer/team/Compound C3 Ute 2024.xlsx>) | `Omg 1!E11` |
| [Compound C3 Ute 2024.xlsx](<raw/summer/team/Compound C3 Ute 2024.xlsx>) | `Omg 2!E8` |
| [Compound C3 Ute 2025.xlsx](<raw/summer/team/Compound C3 Ute 2025.xlsx>) | `Omg 1!E11` |
| [Compound C3 Ute 2026.xlsx](<raw/summer/team/Compound C3 Ute 2026.xlsx>) | `Omg 3!C7` |
| [Compound C4 Ute 2023.xlsx](<raw/summer/team/Compound C4 Ute 2023.xlsx>) | `Omg 1!C11` |
| [Compound C4 Ute 2023.xlsx](<raw/summer/team/Compound C4 Ute 2023.xlsx>) | `Omg 3!C8` |
| [Compound C4 Ute 2024.xlsx](<raw/summer/team/Compound C4 Ute 2024.xlsx>) | `Omg 3!C7` |
| [Compound C4 Ute 2024.xlsx](<raw/summer/team/Compound C4 Ute 2024.xlsx>) | `Omg 3!C8` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 4!E9` |
| [Compound C5 Ute 2025.xlsx](<raw/summer/team/Compound C5 Ute 2025.xlsx>) | `Omg 5!C9` |
| [Longbow L1 Ute 2023.xlsx](<raw/summer/team/Longbow L1 Ute 2023.xlsx>) | `Omg 3!C9` |
| [Longbow L1 Ute 2023.xlsx](<raw/summer/team/Longbow L1 Ute 2023.xlsx>) | `Omg 5!E9` |
| [Långbåge L1 Ute 2024.xlsx](<raw/summer/team/Långbåge L1 Ute 2024.xlsx>) | `Omg 2!C9` |
| [Långbåge L1 Ute 2024.xlsx](<raw/summer/team/Långbåge L1 Ute 2024.xlsx>) | `Omg 3!E9` |
| [Långbåge L1 Ute 2025.xlsx](<raw/summer/team/Långbåge L1 Ute 2025.xlsx>) | `Omg 4!E7` |
| [Långbåge L3 Ute 2025.xlsx](<raw/summer/team/Långbåge L3 Ute 2025.xlsx>) | `Omg 3!C7` |
| [Långbåge L4 Ute 2024.xlsx](<raw/summer/team/Långbåge L4 Ute 2024.xlsx>) | `Omg 3!C7` |
| [Recurve R2 Ute 2025.xlsx](<raw/summer/team/Recurve R2 Ute 2025.xlsx>) | `Omg 1!E9` |
| [Recurve R2 Ute 2026.xlsx](<raw/summer/team/Recurve R2 Ute 2026.xlsx>) | `Omg 1!E11` |
| [Recurve R3 Ute 2026.xlsx](<raw/summer/team/Recurve R3 Ute 2026.xlsx>) | `Omg 5!E8` |
| [Recurve R4 Ute 2025.xlsx](<raw/summer/team/Recurve R4 Ute 2025.xlsx>) | `Omg 3!C7` |
| [Recurve R5 Ute 2023.xlsx](<raw/summer/team/Recurve R5 Ute 2023.xlsx>) | `Omg 1!E9` |
| [Recurve R5 Ute 2024.xlsx](<raw/summer/team/Recurve R5 Ute 2024.xlsx>) | `Omg 4!E7` |
| [Recurve R5 Ute 2024.xlsx](<raw/summer/team/Recurve R5 Ute 2024.xlsx>) | `Omg 4!C10` |
| [Recurve R5 Ute 2024.xlsx](<raw/summer/team/Recurve R5 Ute 2024.xlsx>) | `Omg 5!E11` |
| [Recurve R5 Ute 2025.xlsx](<raw/summer/team/Recurve R5 Ute 2025.xlsx>) | `Omg 5!E9` |
| [Traditional T2 Ute 2023.xlsx](<raw/summer/team/Traditional T2 Ute 2023.xlsx>) | `Omg 3!C9` |
| [Traditionel T1 Ute 2024.xlsx](<raw/summer/team/Traditionel T1 Ute 2024.xlsx>) | `Omg 2!E7` |
| [Traditionel T2 Ute 2026.xlsx](<raw/summer/team/Traditionel T2 Ute 2026.xlsx>) | `Omg 1!C10` (result not matched to schedule) |
| [Traditionel T2 Ute 2026.xlsx](<raw/summer/team/Traditionel T2 Ute 2026.xlsx>) | `Omg 4!C8` |
| [Traditionel, T1 Ute 2025.xlsx](<raw/summer/team/Traditionel, T1 Ute 2025.xlsx>) | `Omg 1!C10` |

## Repeated summer individual entries

The same archer, club, class, and round appear more than once. Confirm
whether these are duplicate records or distinct people before changing them.
The app retains both scores; repeated entries can distort averages.

| Workbook | Sheet and cell |
| --- | --- |
| [x Seniorbästalistan Ute 2023 Slut.xls](<raw/summer/individual/x Seniorbästalistan Ute 2023 Slut.xls>) | `OMG5!D345`, `OMG5!D362` |
| [x Seniorbästalistan Ute 2023 Slut.xls](<raw/summer/individual/x Seniorbästalistan Ute 2023 Slut.xls>) | `OMG5!E345`, `OMG5!E362` |
| [x Seniorbästalistan Ute 2023 Slut.xls](<raw/summer/individual/x Seniorbästalistan Ute 2023 Slut.xls>) | `OMG5!F345`, `OMG5!F362` |
| [x Seniorbästalistan Ute 2023 Slut.xls](<raw/summer/individual/x Seniorbästalistan Ute 2023 Slut.xls>) | `OMG5!G345`, `OMG5!G362` |
| [x Seniorbästalistan Ute 2023 Slut.xls](<raw/summer/individual/x Seniorbästalistan Ute 2023 Slut.xls>) | `OMG5!H345`, `OMG5!H362` |

## Winter senior class does not match the bow-style table

These class cells contain an invalid code or a class inconsistent with the
bow-style table. The app currently uses the table's bow style rather than
the class cell. Verify both fields against the official source.

| Workbook | Sheet and cell |
| --- | --- |
| [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) | `Senior!B364` |
| [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) | `Senior!B487` |
| [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) | `Senior!B89` |
| [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) | `Senior!B150` |
| [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) | `Barebow!B11` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Recurve!B73` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Compound!B80` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Barebow!B12` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Barebow!B220` |

## Winter senior entries with inconsistent class suffixes

These 64 groups have the same recorded name and club but
appear with both M and W class suffixes across winter workbooks. A group
may represent different people; do not infer identity or gender from a name.
Compare the linked class cells and verify the source before changing them.
Some groups occur within one season; others span multiple seasons.

| Group | Workbook and class cell |
| --- | --- |
| 1 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B20`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B17`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B26`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Recurve!B22`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Recurve!B9` |
| 2 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B33`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B43`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Recurve!B141`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B101`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B63`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Recurve!B31`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Longbow!B81` |
| 3 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B39`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B41` |
| 4 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B65`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B69`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B471`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Recurve!B71` |
| 5 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B111`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B154`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B671`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B112`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B690`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Recurve!B114`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B38`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Recurve!B95`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B75` |
| 6 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B129`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B131` |
| 7 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B131`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B67`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B68`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Recurve!B83`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B136` |
| 8 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B162`, [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B357`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B147`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B331`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B652`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B164`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B298`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B376`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B689`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B105`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B54`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B33`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B59`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B36` |
| 9 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B180`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B173`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B193`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B14`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B84` |
| 10 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B183`, [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B527`, [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B661`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B127`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B176`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B312`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B627`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B662`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B92`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Longbow!B75`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B47`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B18`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B15` |
| 11 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B186`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B170`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B191`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B7`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B81` |
| 12 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B197`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B178`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B201`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B16`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B67` |
| 13 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B221`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B212`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B238`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B58`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B30` |
| 14 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B228`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B222`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B235` |
| 15 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B239`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B219`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B263`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B66`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B44` |
| 16 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B242`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B227`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B59`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B42` |
| 17 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B243`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B194`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B211`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B24` |
| 18 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B246`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B213`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B227`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B39`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B73` |
| 19 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B247`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B266`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B260`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B81`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B55` |
| 20 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B255`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B318`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B134` |
| 21 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B276`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B187`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B210`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B31` |
| 22 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B313`, [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B666`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B628`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B523`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B712`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B57`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B9` |
| 23 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B353`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B399`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B64`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B37` |
| 24 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B358`, [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B569`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B360`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B398`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B83`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B57`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B41` |
| 25 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B404`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B643`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B677`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B21`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B31` |
| 26 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B412`, [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B689`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B468`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B625`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B452`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B658`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B6`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B45`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B193`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B58` |
| 27 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B417`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B415`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B672`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B186`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B17`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B62` |
| 28 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B425`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B415` |
| 29 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B474`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B455`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B89`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B182` |
| 30 | [Seniorbästalistan 22 23 Omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 22 23 Omg 7.xlsx>) `Senior!B506`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B107`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Recurve!B101`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Recurve!B77` |
| 31 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B155`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B317`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B515`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B22` |
| 32 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B216`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B229`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B46`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B36` |
| 33 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B226`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B248`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B108` |
| 34 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B238`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B243`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B51`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B38` |
| 35 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B247`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B255`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B69` |
| 36 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B248`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B316`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B112` |
| 37 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B259`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B199` |
| 38 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B267`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B242`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B124` |
| 39 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B369`, [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B537` |
| 40 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B421`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B470`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B157`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B247`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B57` |
| 41 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B438`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B148` |
| 42 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B454`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B159`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B210` |
| 43 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B494`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B507` |
| 44 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B595`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B182`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B643`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Longbow!B101` |
| 45 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B664`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B702`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B43`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B42` |
| 46 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B666`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B710` |
| 47 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B674`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B679`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B30`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B65` |
| 48 | [Seniorbästalistan 23 24, SLUT.xlsx](<raw/winter/individual/Seniorbästalistan 23 24, SLUT.xlsx>) `Senior!B681`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B651`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B700`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Longbow!B29`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B28` |
| 49 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B106`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Recurve!B135`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B116`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Recurve!B165` |
| 50 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B212`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B41`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B23` |
| 51 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B213`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B23`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B13` |
| 52 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B244`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B65`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B35` |
| 53 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B262`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B72` |
| 54 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B279`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B119`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B68` |
| 55 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B305`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B126` |
| 56 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B349`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B86`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B20`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B23` |
| 57 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B362`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B581`, [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B674`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Longbow!B5`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Traditional!B6`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B7` |
| 58 | [Seniorbästalistan 24 25, Slut omg 7.xlsx](<raw/winter/individual/Seniorbästalistan 24 25, Slut omg 7.xlsx>) `Senior!B691`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B54` |
| 59 | [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B84`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B44`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B72` |
| 60 | [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B37`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B64` |
| 61 | [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B48`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B74`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Traditional!B71` |
| 62 | [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B97`, [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Barebow!B73`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B97`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Barebow!B76` |
| 63 | [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B100`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B54` |
| 64 | [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) `Compound!B130`, [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) `Compound!B98` |

## Club and archer name variations

Spelling variations and abbreviations can split clubs or archers and affect
search and counts. The [README](../README.md#club-names) lists previously
identified club-name variants; the following exact typo cells were found
in the current workbooks. Other variants and archer-name differences have
not been exhaustively located and require manual review.

| Workbook | Sheet and cell |
| --- | --- |
| [JunINNE Resultat 26 27, Omg 3.xlsx](<raw/winter/individual/JunINNE Resultat 26 27, Omg 3.xlsx>) | `Junior!D155` |
| [JunINNE Resultat 26 27, Omg 3.xlsx](<raw/winter/individual/JunINNE Resultat 26 27, Omg 3.xlsx>) | `Junior!D264` |
| [JunINNE Resultat 26 27, Omg 3.xlsx](<raw/winter/individual/JunINNE Resultat 26 27, Omg 3.xlsx>) | `Junior!D317` |
| [Seniorbästalistan 25 26, SLUTRESULTAT.xlsx](<raw/winter/individual/Seniorbästalistan 25 26, SLUTRESULTAT.xlsx>) | `Barebow!D189` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Barebow!D28` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Longbow!D69` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Longbow!D102` |
| [Seniorbästalistan 26 27, Omg 3.xlsx](<raw/winter/individual/Seniorbästalistan 26 27, Omg 3.xlsx>) | `Longbow!D111` |

## Rechecking after corrections

Run the winter team and individual parsers and the summer parser using the
[README commands](../README.md#export-workbook-data). The summer parser
prints workbook, sheet, cell, and source-value details for unmatched team
headings, unmatched matches, and repeated individual entries. Winter's team
parser warns about unmatched headings. The score-comparison and class
inventories above are a snapshot and are not automatically refreshed.
