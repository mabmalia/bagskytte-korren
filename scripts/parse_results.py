#!/usr/bin/env python3
"""Export Korren schedules and archer scores from Excel workbooks to JSON."""

from __future__ import annotations

import argparse
import json
import re
from datetime import date, datetime
from pathlib import Path
from typing import Any

import xlrd
from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
ROUND_HEADER = re.compile(r"^Omg\s*(\d+)$", re.IGNORECASE)
ROUND_SHEET = re.compile(r"^Omg\s*(\d+)$", re.IGNORECASE)


def _cell(row: list[Any], index: int) -> Any:
    return row[index] if index < len(row) else None


def _text(value: Any) -> str:
    return str(value).strip() if value is not None else ""


def _number(value: Any) -> int | float | None:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    if isinstance(value, float) and value.is_integer():
        return int(value)
    return value


def _load_sheets(path: Path) -> dict[str, list[list[Any]]]:
    if path.suffix.lower() == ".xls":
        book = xlrd.open_workbook(path)
        try:
            return {
                sheet.name: [sheet.row_values(index) for index in range(sheet.nrows)]
                for sheet in book.sheets()
            }
        finally:
            book.release_resources()

    book = load_workbook(path, data_only=True, read_only=True)
    try:
        return {
            sheet.title: [list(row) for row in sheet.iter_rows(values_only=True)]
            for sheet in book.worksheets
        }
    finally:
        book.close()


def parse_schedule(rows: list[list[Any]]) -> list[dict[str, Any]]:
    schedule: list[dict[str, Any]] = []
    current_round: int | None = None
    date_range = ""

    for row in rows:
        first = _text(_cell(row, 1))
        second = _text(_cell(row, 2))
        round_match = ROUND_HEADER.fullmatch(first)
        if round_match:
            current_round = int(round_match.group(1))
            date_range = second
            continue

        if current_round is None or _text(_cell(row, 4)) != "--":
            continue
        if not first or not second:
            continue

        schedule.append({
            "round": current_round,
            "date_range": date_range,
            "home_team": first,
            "away_team": second,
        })

    return schedule


def parse_archer_results(
    rows: list[list[Any]], teams: dict[str, str], round_number: int
) -> list[dict[str, Any]]:
    results: list[dict[str, Any]] = []
    current_club: str | None = None

    for row in rows:
        archer = _text(_cell(row, 0))
        normalized = archer.casefold()
        if normalized in teams:
            current_club = teams[normalized]
            continue

        score = _number(_cell(row, 1))
        if current_club and archer and score is not None:
            results.append({
                "round": round_number,
                "club": current_club,
                "archer": archer,
                "score": score,
            })

    return results


def _season_from_name(filename: str) -> str | None:
    match = re.search(r"(?<!\d)(\d{2})\s+(\d{2})(?!\d)", filename)
    if not match:
        return None
    return f"20{match.group(1)}/20{match.group(2)}"


def parse_workbook(path: Path) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    sheets = _load_sheets(path)
    schedule_rows = next(
        (rows for name, rows in sheets.items() if name.casefold() == "lottning"),
        None,
    )
    if schedule_rows is None:
        raise ValueError(f"{path.name}: missing 'Lottning' sheet")

    schedule = parse_schedule(schedule_rows)
    if not schedule:
        raise ValueError(f"{path.name}: no fixtures found in 'Lottning' sheet")

    style = ""
    division = ""
    for row in schedule_rows:
        possible_division = _text(_cell(row, 2))
        if re.fullmatch(r"Div\s+\d+", possible_division, re.IGNORECASE):
            style = _text(_cell(row, 1))
            division = possible_division
            break
    if not style:
        raise ValueError(f"{path.name}: could not find style and division in 'Lottning'")

    teams: dict[str, str] = {}
    for fixture in schedule:
        for key in ("home_team", "away_team"):
            team = fixture[key]
            teams.setdefault(team.casefold(), team)

    metadata = {
        "season": _season_from_name(path.stem),
        "style": style,
        "division": division,
        "source": path.name,
    }
    schedules = [{**metadata, **fixture} for fixture in schedule]
    results: list[dict[str, Any]] = []

    round_sheets = {
        int(match.group(1)): (name, rows)
        for name, rows in sheets.items()
        if (match := ROUND_SHEET.fullmatch(name))
    }
    for round_number in sorted({fixture["round"] for fixture in schedule}):
        if round_number not in round_sheets:
            raise ValueError(f"{path.name}: missing 'Omg{round_number}' sheet")
        _, rows = round_sheets[round_number]
        results.extend(
            {**metadata, **result}
            for result in parse_archer_results(rows, teams, round_number)
        )

    return schedules, results


def _json_default(value: Any) -> str:
    if isinstance(value, (date, datetime)):
        return value.isoformat()
    raise TypeError(f"Cannot serialize {type(value).__name__} to JSON")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--input-dir", type=Path, default=ROOT / "data" / "raw",
        help="folder containing .xls/.xlsx workbooks (default: data/raw)",
    )
    parser.add_argument(
        "--output-dir", type=Path, default=ROOT / "data" / "parsed",
        help="folder for JSON output (default: data/parsed)",
    )
    args = parser.parse_args()

    files = sorted(
        path for path in args.input_dir.iterdir()
        if path.is_file()
        and path.suffix.lower() in {".xls", ".xlsx"}
        and not path.name.startswith("~$")
    )
    if not files:
        parser.error(f"no .xls or .xlsx workbooks found in {args.input_dir}")

    schedules: list[dict[str, Any]] = []
    results: list[dict[str, Any]] = []
    for path in files:
        workbook_schedule, workbook_results = parse_workbook(path)
        schedules.extend(workbook_schedule)
        results.extend(workbook_results)

    args.output_dir.mkdir(parents=True, exist_ok=True)
    (args.output_dir / "schedule.json").write_text(
        json.dumps(schedules, ensure_ascii=False, indent=2, default=_json_default) + "\n",
        encoding="utf-8",
    )
    (args.output_dir / "archer_results.json").write_text(
        json.dumps(results, ensure_ascii=False, indent=2, default=_json_default) + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(schedules)} fixtures and {len(results)} archer results.")


if __name__ == "__main__":
    main()
