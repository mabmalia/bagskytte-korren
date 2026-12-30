#!/usr/bin/env python3
"""Export winter Korren schedules, archer scores and team results from Excel workbooks."""

from __future__ import annotations

import argparse
import json
import re
import warnings
from datetime import date, datetime
from pathlib import Path
from typing import Any

if __package__:
    from .data_metadata import record_data_updates
else:
    from data_metadata import record_data_updates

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
    counts: dict[str, int] = {}
    base_names: dict[str, list[str]] = {}
    for team in teams.values():
        base = re.sub(r"\s+\d+$", "", team.casefold())
        base_names.setdefault(base, []).append(team)

    for row in rows:
        archer = _text(_cell(row, 0))
        value = _cell(row, 1)
        if archer and not _text(value):
            normalized = archer.casefold()
            candidates = base_names.get(normalized, [])
            current_club = teams.get(normalized)
            if current_club is None:
                current_club = candidates[0] if len(candidates) == 1 else archer
            continue

        score = _number(value)
        if current_club and archer and score is not None:
            counts[current_club] = counts.get(current_club, 0) + 1
            if counts[current_club] > 3:
                raise ValueError(f"Omg{round_number}: more than three archers for {current_club}")
            results.append({
                "round": round_number,
                "club": current_club,
                "archer": archer,
                "score": score,
            })
        elif not archer:
            current_club = None

    return results


def parse_team_standings(rows: list[list[Any]]) -> list[dict[str, Any]]:
    header_index = next(
        (
            index
            for index, row in enumerate(rows)
            if [_text(_cell(row, column)).upper() for column in (7, 8, 9, 10, 12)]
            == ["M", "V", "O", "F", "P"]
        ),
        None,
    )
    if header_index is None:
        raise ValueError("standings header not found")

    standings: list[dict[str, Any]] = []
    for row in rows[header_index + 1:]:
        club = _text(_cell(row, 6))
        if not club:
            break
        standings.append({
            "position": len(standings) + 1,
            "club": club,
            "matches_played": _number(_cell(row, 7)),
            "wins": _number(_cell(row, 8)),
            "draws": _number(_cell(row, 9)),
            "losses": _number(_cell(row, 10)),
            "total_score": _number(_cell(row, 11)),
            "points": _number(_cell(row, 12)),
        })

    if not standings:
        raise ValueError("standings table is empty")
    return standings


def parse_team_results(
    rows: list[list[Any]],
    fixtures: list[dict[str, Any]],
    round_number: int,
) -> dict[str, Any]:
    matches: dict[tuple[str, str], dict[str, Any]] = {}
    for fixture in fixtures:
        key = (fixture["home_team"].casefold(), fixture["away_team"].casefold())
        matches[key] = {
            "home_team": fixture["home_team"],
            "home_score": None,
            "away_team": fixture["away_team"],
            "away_score": None,
        }

    for row in rows:
        home_team = _text(_cell(row, 0))
        away_team = _text(_cell(row, 1))
        home_score = _number(_cell(row, 2))
        away_score = _number(_cell(row, 4))
        if not home_team or not away_team:
            continue
        if _text(_cell(row, 3)) != "--" and home_score is None and away_score is None:
            continue

        key = (home_team.casefold(), away_team.casefold())
        match = matches.setdefault(key, {
            "home_team": home_team,
            "home_score": None,
            "away_team": away_team,
            "away_score": None,
        })
        match["home_score"] = home_score
        match["away_score"] = away_score

    date_range = fixtures[0]["date_range"] if fixtures else ""
    if not date_range:
        for row in rows:
            round_match = ROUND_HEADER.fullmatch(_text(_cell(row, 0)))
            if round_match and int(round_match.group(1)) == round_number:
                date_range = _text(_cell(row, 1))
                break

    return {
        "round": round_number,
        "date_range": date_range,
        "matches": list(matches.values()),
        "standings": parse_team_standings(rows),
    }


def _season_from_name(filename: str) -> str | None:
    match = re.search(r"(?<!\d)(\d{2})\s+(\d{2})(?!\d)", filename)
    if not match:
        return None
    return f"20{match.group(1)}/20{match.group(2)}"


def parse_workbook(
    path: Path,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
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
    team_results: list[dict[str, Any]] = []

    round_sheets = {
        int(match.group(1)): (name, rows)
        for name, rows in sheets.items()
        if (match := ROUND_SHEET.fullmatch(name))
    }
    schedule_rounds = sorted({fixture["round"] for fixture in schedule})
    unmatched_teams: set[str] = set()
    for round_number in schedule_rounds:
        if round_number not in round_sheets:
            raise ValueError(f"{path.name}: missing 'Omg{round_number}' sheet")
        _, rows = round_sheets[round_number]
        try:
            round_results = parse_archer_results(rows, teams, round_number)
        except ValueError as error:
            raise ValueError(f"{path.name}: {error}") from error
        unmatched_teams.update(
            result["club"] for result in round_results if result["club"].casefold() not in teams
        )
        results.extend({**metadata, **result} for result in round_results)

    if unmatched_teams:
        warnings.warn(
            f"{path.name}: team headings not matched to fixtures: {', '.join(sorted(unmatched_teams))}",
            stacklevel=2,
        )

    for round_number in sorted(round_sheets):
        _, rows = round_sheets[round_number]
        round_fixtures = [fixture for fixture in schedule if fixture["round"] == round_number]
        try:
            round_team_results = parse_team_results(rows, round_fixtures, round_number)
        except ValueError as error:
            raise ValueError(f"{path.name}: Omg{round_number}: {error}") from error
        team_results.append({**metadata, **round_team_results})

    return schedules, results, team_results


def _json_default(value: Any) -> str:
    if isinstance(value, (date, datetime)):
        return value.isoformat()
    raise TypeError(f"Cannot serialize {type(value).__name__} to JSON")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--input-dir", type=Path, default=ROOT / "data" / "raw" / "winter" / "team",
        help="folder containing Korren division workbooks (default: data/raw/winter/team)",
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
        and path.stem.casefold().startswith("inne-")
        and not path.name.startswith("~$")
    )
    if not files:
        parser.error(f"no .xls or .xlsx workbooks found in {args.input_dir}")

    schedules: list[dict[str, Any]] = []
    results: list[dict[str, Any]] = []
    team_results: list[dict[str, Any]] = []
    for path in files:
        workbook_schedule, workbook_results, workbook_team_results = parse_workbook(path)
        schedules.extend(workbook_schedule)
        results.extend(workbook_results)
        team_results.extend(workbook_team_results)

    args.output_dir.mkdir(parents=True, exist_ok=True)
    (args.output_dir / "schedule.json").write_text(
        json.dumps(schedules, ensure_ascii=False, indent=2, default=_json_default) + "\n",
        encoding="utf-8",
    )
    (args.output_dir / "team_archer_results.json").write_text(
        json.dumps(results, ensure_ascii=False, indent=2, default=_json_default) + "\n",
        encoding="utf-8",
    )
    (args.output_dir / "team_results.json").write_text(
        json.dumps(team_results, ensure_ascii=False, indent=2, default=_json_default) + "\n",
        encoding="utf-8",
    )
    record_data_updates(args.output_dir, "schedule", "team_results")
    print(
        f"Wrote {len(schedules)} fixtures, {len(results)} archer results and "
        f"{len(team_results)} team round results."
    )


if __name__ == "__main__":
    main()
