# bagskytte-korren
Parses, and visualizes Swedish Archery Federation Korren league results

## Export workbook data

Install dependencies and run the parser:

```powershell
python -m pip install -r requirements.txt
python scripts/parse_results.py
```

Put `.xls`/`.xlsx` league workbooks in `data/raw`. The script writes
`data/parsed/schedule.json` and `data/parsed/archer_results.json`. Override
the folders with `--input-dir` and `--output-dir`.

## GitHub Pages

The static results page is in the repository root and reads the JSON files
from `data/parsed`. Enable GitHub Pages in the repository settings and publish
from the `main` branch, root folder. Re-run the parser and publish the updated
JSON files whenever new results are available.
