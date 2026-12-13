# bagskytte-korren
Parses, and visualizes Swedish Archery Federation Korren league results

## Export workbook data

Install dependencies and run the parser:

```powershell
python -m pip install -r requirements.txt
python scripts/parse_results.py
```

Put `.xls`/`.xlsx` league workbooks in `data/raw`. The script writes
`data/parsed/schedule.json`, `data/parsed/team_archer_results.json`, and
`data/parsed/team_results.json`, including round match scores and standings.
Override the folders with `--input-dir` and `--output-dir`.

## GitHub Pages

The static results page is in the repository root and reads the JSON files
from `data/parsed`. The season filter defaults to the current season when
available, otherwise the newest season in the data. Enable GitHub Pages in
the repository settings and publish from the `main` branch, root folder.
Re-run the parser and publish the updated JSON files whenever new results are
available.
