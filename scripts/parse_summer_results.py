#!/usr/bin/env python3
"""Export Korren summer team and individual results from Excel workbooks."""

from __future__ import annotations

import argparse
import json
import re
import warnings
from collections import defaultdict, deque
from difflib import get_close_matches
from pathlib import Path
from typing import Any

from openpyxl.utils import get_column_letter

if __package__:
    from .data_metadata import record_data_updates
    from . import parse_winter_individual_results as individual
    from . import parse_winter_results as team
else:
    from data_metadata import record_data_updates
    import parse_winter_individual_results as individual
    import parse_winter_results as team


ROOT = Path(__file__).resolve().parents[1]
TEAM_NAME = re.compile(r"^(.+?)[,\s]+([BCLRT])(\d+)\s+Ute\s+(20\d{2})$", re.IGNORECASE)
SUMMER_YEAR = re.compile(r"\bUte\s+(20\d{2})\b", re.IGNORECASE)
TEAM_STYLES = {
    "barebow": "B",
    "compound": "C",
    "longbow": "L",
    "långbåge": "L",
    "recurve": "R",
    "traditional": "T",
    "traditionel": "T",
}


def schedule_rows(rows: list[list[Any]]) -> list[tuple[int, dict[str, Any]]]:
    schedule: list[tuple[int, dict[str, Any]]] = []
    round_number: int | None = None
    date_range = ""
    for row_number, row in enumerate(rows, start=1):
        first = team._text(team._cell(row, 0))
        second = team._text(team._cell(row, 1))
        round_match = team.ROUND_HEADER.fullmatch(first)
        if round_match:
            round_number = int(round_match.group(1))
            date_range = second
        elif (
            round_number is not None
            and first
            and second
            and (
                team._text(team._cell(row, 3)) == "--"
                or not any(team._text(team._cell(row, index)) for index in (2, 3, 4))
            )
        ):
            schedule.append((row_number, {
                "round": round_number,
                "date_range": date_range,
                "home_team": first,
                "away_team": second,
            }))
    return schedule


def parse_summer_schedule(rows: list[list[Any]]) -> list[dict[str, Any]]:
    return [fixture for _, fixture in schedule_rows(rows)]


def parse_team_workbook(
    path: Path,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
    match = TEAM_NAME.fullmatch(path.stem)
    if not match:
        raise ValueError(f"{path.name}: unrecognized summer team filename")
    style_name, style_code, division, season = match.groups()
    style_code = style_code.upper()
    if TEAM_STYLES.get(style_name.casefold()) != style_code:
        raise ValueError(f"{path.name}: bow style and division code do not match")
    metadata = {
        "season": season,
        "style": individual.JUNIOR_STYLES[style_code].upper(),
        "division": f"Div {int(division)}",
        "source": path.name,
    }

    sheets = team._load_sheets(path)
    round_sheets: dict[int, tuple[str, list[list[Any]]]] = {}
    for name, rows in sheets.items():
        round_match = team.ROUND_SHEET.fullmatch(name)
        if round_match:
            round_number = int(round_match.group(1))
            if round_number in round_sheets:
                raise ValueError(f"{path.name}: duplicate round sheet for Omg{round_number}")
            round_sheets[round_number] = (name, rows)
    schedules = [
        (name, schedule)
        for name, rows in sheets.items()
        if not team.ROUND_SHEET.fullmatch(name)
        if (schedule := schedule_rows(rows))
    ]
    if len(schedules) != 1:
        raise ValueError(f"{path.name}: expected one summer schedule sheet, found {len(schedules)}")
    schedule_name, located_schedule = schedules[0]
    schedule = [fixture for _, fixture in located_schedule]
    missing_rounds = sorted({fixture["round"] for fixture in schedule} - round_sheets.keys())
    if missing_rounds:
        raise ValueError(f"{path.name}: missing round sheets: {missing_rounds}")

    teams = {
        fixture[key].casefold(): fixture[key]
        for fixture in schedule
        for key in ("home_team", "away_team")
    }
    archer_results: list[dict[str, Any]] = []
    team_results: list[dict[str, Any]] = []
    for round_number, (sheet_name, rows) in sorted(round_sheets.items()):
        fixtures = [fixture for fixture in schedule if fixture["round"] == round_number]
        try:
            archers = team.parse_archer_results(rows, teams, round_number)
            result = team.parse_team_results(rows, fixtures, round_number)
        except ValueError as error:
            raise ValueError(f"{path.name}: Omg{round_number}: {error}") from error
        unmatched_teams = {
            archer["club"].casefold(): archer["club"]
            for archer in archers if archer["club"].casefold() not in teams
        }
        fixture_keys = {
            (fixture["home_team"].casefold(), fixture["away_team"].casefold())
            for fixture in fixtures
        }
        extra_matches = {
            (match["home_team"].casefold(), match["away_team"].casefold())
            for match in result["matches"]
            if (match["home_team"].casefold(), match["away_team"].casefold()) not in fixture_keys
        }
        for row_number, row in enumerate(rows, start=1):
            first = team._text(team._cell(row, 0))
            second = team._text(team._cell(row, 1))
            if first.casefold() in unmatched_teams and not second:
                candidates = set(get_close_matches(first.casefold(), teams, n=3, cutoff=0.8))
                references = [
                    f"{schedule_name}!{'A' if fixture['home_team'].casefold() in candidates else 'B'}"
                    f"{number} ({fixture['home_team']!r} vs {fixture['away_team']!r})"
                    for number, fixture in located_schedule
                    if fixture["round"] == round_number
                    and (fixture["home_team"].casefold() in candidates
                         or fixture["away_team"].casefold() in candidates)
                ]
                warnings.warn(
                    f"{path.name}: {sheet_name}!A{row_number}: unmatched team heading {first!r}; "
                    f"possible schedule references to verify: {', '.join(references) or 'none'}",
                    stacklevel=2,
                )
            match_key = (first.casefold(), second.casefold())
            if match_key in extra_matches and (
                team._text(team._cell(row, 3)) == "--"
                or team._number(team._cell(row, 2)) is not None
                or team._number(team._cell(row, 4)) is not None
            ):
                related = [
                    (number, fixture) for number, fixture in located_schedule
                    if fixture["round"] == round_number
                    and (match_key[0] in (fixture["home_team"].casefold(), fixture["away_team"].casefold())
                         or match_key[1] in (fixture["home_team"].casefold(), fixture["away_team"].casefold()))
                ]
                references = [
                    f"{schedule_name}!A{number}:B{number} "
                    f"({fixture['home_team']!r} vs {fixture['away_team']!r})"
                    for number, fixture in related
                ]
                warnings.warn(
                    f"{path.name}: {sheet_name}!A{row_number}:B{row_number}: unmatched match "
                    f"{first!r} vs {second!r}; related schedule fixtures: "
                    f"{', '.join(references) or 'none'}",
                    stacklevel=2,
                )
        archer_results.extend({**metadata, **archer} for archer in archers)
        team_results.append({**metadata, **result})

    return (
        [{**metadata, **fixture} for fixture in schedule],
        archer_results,
        team_results,
    )


def is_summer_senior_header(row: list[Any]) -> bool:
    return (
        individual._text(individual._cell(row, 2)).casefold() == "klubb"
        and any(individual.ROUND_HEADER.fullmatch(individual._text(value)) for value in row)
    )


def parse_summer_senior_rows(rows: list[list[Any]], season: str, source: str) -> list[dict[str, Any]]:
    adapted_rows = []
    for row in rows:
        adapted_rows.append([
            individual._cell(row, 0), "KL" if is_summer_senior_header(row) else "", *row[1:],
        ])
    return individual.parse_senior_rows(adapted_rows, season, source)


def individual_score_locations(
    rows: list[list[Any]], sheet_name: str, junior: bool
) -> dict[tuple[str, str, str, int, int | float], deque[str]]:
    locations: dict[tuple[str, str, str, int, int | float], deque[str]] = defaultdict(deque)
    rounds: list[tuple[int, int]] = []
    style = ""
    for row_number, row in enumerate(rows, start=1):
        is_header = individual._is_junior_header(row) if junior else is_summer_senior_header(row)
        if is_header:
            rounds, _ = individual._round_columns(row)
            if not junior:
                style = individual.SENIOR_STYLES.get(individual._text(individual._cell(row, 1)).casefold(), "")
            continue
        if not rounds:
            continue
        class_code = individual._text(individual._cell(row, 1)).upper() if junior else (
            individual.SENIOR_CLASS_GROUPS.get(style, "")
        )
        if not class_code or (junior and not individual.JUNIOR_CLASS.fullmatch(class_code)):
            continue
        archer = individual._text(individual._cell(row, 2 if junior else 1))
        club = individual._text(individual._cell(row, 3 if junior else 2))
        if not archer or not club:
            continue
        for round_number, column in rounds:
            score = individual._number(individual._cell(row, column))
            if score is not None and score != 0:
                locations[(class_code, archer, club, round_number, score)].append(
                    f"{sheet_name}!{get_column_letter(column + 1)}{row_number}"
                )
    return locations


def parse_individual_workbook(path: Path) -> list[dict[str, Any]]:
    year = SUMMER_YEAR.search(path.stem)
    if not year:
        raise ValueError(f"{path.name}: summer season not found in filename")
    name = re.sub(r"^x\s+", "", path.stem, flags=re.IGNORECASE).casefold()
    if name.startswith("junkorre"):
        junior = True
        parser = individual.parse_junior_rows
        has_header = individual._is_junior_header
    elif name.startswith("senior"):
        junior = False
        parser = parse_summer_senior_rows
        has_header = is_summer_senior_header
    else:
        raise ValueError(f"{path.name}: expected a summer junior or senior workbook")

    results: list[dict[str, Any]] = []
    seen: dict[tuple[str, str, str, int], list[tuple[str, int | float]]] = defaultdict(list)
    for sheet_name, rows in team._load_sheets(path).items():
        if any(has_header(row) for row in rows):
            sheet_results = parser(rows, year.group(1), path.name)
            locations = individual_score_locations(rows, sheet_name, junior)
            for result in sheet_results:
                key = (result["class"], result["archer"], result["club"], result["round"])
                location_key = (*key, result["score"])
                if not locations[location_key]:
                    raise ValueError(f"{path.name}: cannot locate parsed individual score in {sheet_name}")
                seen[key].append((locations[location_key].popleft(), result["score"]))
            results.extend(sheet_results)
    if not results:
        raise ValueError(f"{path.name}: no individual archer scores found")
    for (class_code, archer, club, round_number), entries in seen.items():
        if len(entries) > 1:
            references = ", ".join(f"{location} ({score})" for location, score in entries)
            warnings.warn(
                f"{path.name}: repeated individual entry for {archer!r}, {club!r}, "
                f"{class_code}, round {round_number}: {references}; all source scores retained",
                stacklevel=2,
            )
    return results


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--team-input-dir", type=Path, default=ROOT / "data" / "raw" / "summer" / "team",
    )
    parser.add_argument(
        "--individual-input-dir", type=Path, default=ROOT / "data" / "raw" / "summer" / "individual",
    )
    parser.add_argument(
        "--output-dir", type=Path, default=ROOT / "data" / "parsed" / "summer",
    )
    args = parser.parse_args()

    def workbooks(directory: Path) -> list[Path]:
        files = sorted(
            path for path in directory.iterdir()
            if path.is_file()
            and path.suffix.casefold() in {".xls", ".xlsx"}
            and not path.name.startswith("~$")
        )
        if not files:
            raise ValueError(f"no Excel workbooks found in {directory}")
        return files

    schedules: list[dict[str, Any]] = []
    archers: list[dict[str, Any]] = []
    team_results: list[dict[str, Any]] = []
    for path in workbooks(args.team_input_dir):
        workbook_schedule, workbook_archers, workbook_teams = parse_team_workbook(path)
        schedules.extend(workbook_schedule)
        archers.extend(workbook_archers)
        team_results.extend(workbook_teams)

    individual_results: list[dict[str, Any]] = []
    for path in workbooks(args.individual_input_dir):
        individual_results.extend(parse_individual_workbook(path))

    args.output_dir.mkdir(parents=True, exist_ok=True)
    for filename, records in (
        ("schedule.json", schedules),
        ("team_archer_results.json", archers),
        ("team_results.json", team_results),
        ("archer_results.json", individual_results),
    ):
        (args.output_dir / filename).write_text(
            json.dumps(records, ensure_ascii=False, indent=2, default=team._json_default) + "\n",
            encoding="utf-8",
        )
    record_data_updates(args.output_dir, "schedule", "team_results", "individual_results")
    print(
        f"Wrote {len(schedules)} fixtures, {len(archers)} team archer scores, "
        f"{len(team_results)} team round results and {len(individual_results)} individual scores."
    )


if __name__ == "__main__":
    main()
