# bagskytte-korren
Parses and visualizes Swedish Archery Federation Korren league results.

## Run locally

From the repository root, start a local web server:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. The page reads the existing JSON files in
`data/parsed`; parsing the workbooks is only needed to update the data.
Select a winter or summer season to see its results. The update date reflects
the selected season's dataset.
Skytteligan shows rounds reported for each season. Missing scores are
displayed as 0 but do not count toward the average. On mobile, select an archer
to expand the round results.

## Prerequisites

- Python and pip for the local server, parsers, and Python tests.
- Node.js for the dashboard tests.

The development environment has Python 3.11 and Node.js 24. Supported
version ranges have not been established.

## Export workbook data

Download the result workbooks from the
[Swedish Archery Federation's Korren page](https://www.bagskytte.se/tavlingar--resultat/korren).
Put team division workbooks (filenames beginning with `Inne-`) in
`data/raw/winter/team`, and individual junior and senior workbooks in
`data/raw/winter/individual`.

Install dependencies and run the team parser:

```powershell
python -m pip install -r requirements.txt
python scripts\parse_winter_results.py
```

The script writes
`data/parsed/schedule.json`, `data/parsed/team_archer_results.json`, and
`data/parsed/team_results.json`, including round match scores and standings.
Override the folders with `--input-dir` and `--output-dir`.
An unnumbered team heading is matched to a numbered fixture team only when
there is one possible match. Other unmatched headings are retained as written
and reported as warnings. The parser rejects more than three archer scores for
the same team and round.

Parse individual workbooks separately with:

```powershell
python scripts\parse_winter_individual_results.py
```

This writes `data/parsed/archer_results.json`, with one record per archer and
round, including class, position, and season total. Zero-score rounds are
omitted because they indicate that no points were submitted. Override the input
folder with `--input-dir` and the output file with `--output-file`. Each parser
also updates `data/parsed/metadata.json`; run both parsers before publishing so
the page can show the latest result update date.

### Summer results

Put summer team and individual workbooks in `data/raw/summer/team` and
`data/raw/summer/individual`, respectively, then run:

```powershell
python scripts\parse_summer_results.py
```

This writes the same four result datasets and a separate metadata file to
`data/parsed/summer`. Summer seasons use their year (for example, `2023`);
the default output does not overwrite winter data. Use `--team-input-dir`,
`--individual-input-dir`, or `--output-dir` to override these paths.
Unmatched team headings and round matches missing from the schedule are
retained and reported as warnings, as are repeated individual entries with
the same archer, club, class, and round. Warnings identify the workbook,
sheet, cells, and recorded values to help correct the source; possible
schedule matches are suggestions, not automatic corrections. Re-run the
parser after editing the raw files. As with winter results, more than three
archer scores for a team in a round are rejected.

Repeated individual entries are preserved as recorded and can lead to
duplicate round scores and incorrect averages until the source is corrected.

## Tests

After installing the Python dependencies, run the tests from the repository root:

```powershell
python -m unittest discover -s tests
node --test tests\test_dashboard.js
```

## GitHub Pages

The static results page is in the repository root and reads the JSON files
from `data/parsed`. The season filter defaults to the latest available season,
ordering each summer before the winter that follows it. Enable GitHub Pages in
the repository settings and publish from the `main` branch, root folder.
Re-run the parser and publish the updated JSON files whenever new results are
available.

## Contributing and license

Report problems or propose changes through the repository's issues or pull
requests. No license file is currently included; contact the project owner
about reuse permissions.

## Data Quality

See [raw data issues](data/RAW_DATA_ISSUES.md) for workbook and cell locations
to investigate.

The results come from manually maintained Excel workbooks, and the individual
results parser does not correct the problems below.

### Match details

Some published team scores do not match the sum of their archers' scores.
Both are kept as recorded in the source workbooks; they are not corrected or
adjusted to agree. The Matcher tab flags these discrepancies. If a team has
multiple matches in the same round, the same archer scores are shown for each
match.

### Club names

The same club is spelled in different ways, for example:

| In the files | Probably meant |
| --- | --- |
| Brömölla BK | Bromölla BK |
| Götebrogs PSSK | Göteborgs PSSK |
| Kamlar BS | Kalmar BS |
| Kalrshamns BSK | Karlshamns BSK |
| Västervks BSK | Västerviks BSK |

Each spelling counts as a separate club, so the **KLUBBAR** card is too high (at
least 9 extra clubs in 2026/2027). It can also split one archer into several
rows in Skytteliga, and a club search misses the other spellings.

Some clubs also appear as both `BK` and `BSK`.

### Classes in the senior lists (Seniorbästalistan)

- **Class does not match the bow style tab**, such as `RM` or `RW` on a Barebow
  tab, or `BW` on a Recurve tab. There are also invalid codes such as `CQ` and
  `MW`. This affects nine rows across all seasons. The site takes the bow style
  from the tab and ignores the `Klass` column, so an archer on the wrong tab is
  shown under the wrong bow style.
- **Men's and women's classes are mixed up**, such as a man listed as `BW`.
  64 archers (same name and club) appear in both an M and a W class, 15 of them
  within the same season. The site combines these classes (for example `BM/BW`),
  so this is not visible today, but it would affect any results split by gender.

### Archer names

The same person can be written with different capitalisation or with a middle
name abbreviated. Each spelling counts as a separate archer in the **SKYTTAR**
card and in Skytteliga.
