#!/usr/bin/env python3
"""Export junior and senior winter Korren archer scores from individual workbooks."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

if __package__:
    from .data_metadata import record_data_updates
else:
    from data_metadata import record_data_updates

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
ROUND_HEADER = re.compile(r"^OMG\s*(\d+)$", re.IGNORECASE)
JUNIOR_CLASS = re.compile(r"^[RBCLT]U\d+[MW]$", re.IGNORECASE)
JUNIOR_STYLES = {
    "R": "Recurve",
    "B": "Barebow",
    "C": "Compound",
    "L": "Longbow",
    "T": "Traditional",
}
SENIOR_STYLES = {
    "recurve": "Recurve",
    "recruve": "Recurve",
    "compound": "Compound",
    "barebow": "Barebow",
    "longbow": "Longbow",
    "långbåge": "Longbow",
    "traditional": "Traditional",
    "traditionell": "Traditional",
    "traditonel": "Traditional",
    "traditonell": "Traditional",
}
SENIOR_CLASS_GROUPS = {
    "Recurve": "RM/RW",
    "Barebow": "BM/BW",
    "Compound": "CM/CW",
    "Longbow": "LM/LW",
    "Traditional": "TM/TW",
}


def _cell(row: tuple[Any, ...] | list[Any], index: int) -> Any:
    return row[index] if index < len(row) else None


def _text(value: Any) -> str:
    return str(value).strip() if value is not None else ""


def _number(value: Any) -> int | float | None:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    if isinstance(value, float) and value.is_integer():
        return int(value)
    return value


def _season_from_name(filename: str) -> str:
    match = re.search(r"(?<!\d)(\d{2})\s+(\d{2})(?!\d)", filename)
    if not match:
        raise ValueError(f"{filename}: season not found in filename")
    return f"20{match.group(1)}/20{match.group(2)}"


def _round_columns(header: tuple[Any, ...] | list[Any]) -> tuple[list[tuple[int, int]], int | None]:
    rounds: list[tuple[int, int]] = []
    total_column: int | None = None
    for column, value in enumerate(header):
        text = _text(value)
        match = ROUND_HEADER.fullmatch(text)
        if match:
            rounds.append((int(match.group(1)), column))
        elif text.casefold().startswith("tot"):
            total_column = column
    if not rounds:
        raise ValueError("table header has no Omg round columns")
    return rounds, total_column


def _is_junior_header(row: tuple[Any, ...] | list[Any]) -> bool:
    return (
        _text(_cell(row, 1)).casefold() == "klass"
        and _text(_cell(row, 2)).casefold() == "namn"
        and _text(_cell(row, 3)).casefold() == "klubb"
    )


def _is_senior_header(row: tuple[Any, ...] | list[Any]) -> bool:
    return (
        _text(_cell(row, 1)).casefold() in {"klass", "kl"}
        and _text(_cell(row, 3)).casefold() == "klubb"
    )


def _records_for_archer(
    *,
    row: tuple[Any, ...] | list[Any],
    season: str,
    archer_type: str,
    style: str,
    class_code: str,
    rounds: list[tuple[int, int]],
    total_column: int | None,
    source: str,
) -> list[dict[str, Any]]:
    archer = _text(_cell(row, 2))
    club = _text(_cell(row, 3))
    if not archer or not club:
        return []

    position = _number(_cell(row, 0))
    total_score = _number(_cell(row, total_column)) if total_column is not None else None
    results = []
    for round_number, column in rounds:
        score = _number(_cell(row, column))
        if score is None or score == 0:
            continue
        results.append({
            "season": season,
            "archer_type": archer_type,
            "style": style,
            "class": class_code,
            "position": position,
            "round": round_number,
            "archer": archer,
            "club": club,
            "score": score,
            "total_score": total_score,
            "source": source,
        })
    return results


def parse_junior_rows(
    rows: list[tuple[Any, ...] | list[Any]], season: str, source: str
) -> list[dict[str, Any]]:
    results: list[dict[str, Any]] = []
    rounds: list[tuple[int, int]] = []
    total_column: int | None = None
    found_header = False

    for row in rows:
        if _is_junior_header(row):
            rounds, total_column = _round_columns(row)
            found_header = True
            continue

        class_code = _text(_cell(row, 1)).upper()
        if not found_header or not JUNIOR_CLASS.fullmatch(class_code):
            continue
        results.extend(_records_for_archer(
            row=row,
            season=season,
            archer_type="junior",
            style=JUNIOR_STYLES[class_code[0]],
            class_code=class_code,
            rounds=rounds,
            total_column=total_column,
            source=source,
        ))

    if not found_header:
        raise ValueError(f"{source}: junior table header not found")
    if not results:
        raise ValueError(f"{source}: no junior archer scores found")
    return results


def parse_senior_rows(
    rows: list[tuple[Any, ...] | list[Any]], season: str, source: str
) -> list[dict[str, Any]]:
    results: list[dict[str, Any]] = []
    rounds: list[tuple[int, int]] = []
    total_column: int | None = None
    style = ""
    found_header = False

    for row in rows:
        if _is_senior_header(row):
            rounds, total_column = _round_columns(row)
            style_label = _text(_cell(row, 2)).casefold()
            style = SENIOR_STYLES.get(style_label, "")
            if not style:
                raise ValueError(f"{source}: unknown senior bow style {style_label!r}")
            found_header = True
            continue

        if not found_header or not _text(_cell(row, 2)) or not _text(_cell(row, 3)):
            continue
        results.extend(_records_for_archer(
            row=row,
            season=season,
            archer_type="senior",
            style=style,
            class_code=SENIOR_CLASS_GROUPS[style],
            rounds=rounds,
            total_column=total_column,
            source=source,
        ))

    if not found_header:
        raise ValueError(f"{source}: senior table header not found")
    if not results:
        raise ValueError(f"{source}: no senior archer scores found")
    return results


def parse_workbook(path: Path) -> list[dict[str, Any]]:
    season = _season_from_name(path.stem)
    book = load_workbook(path, data_only=True, read_only=True)
    try:
        if path.stem.casefold().startswith("juninne"):
            sheet = next(
                (sheet for sheet in book.worksheets if sheet.title.casefold() == "junior"),
                None,
            )
            if sheet is None:
                raise ValueError(f"{path.name}: missing 'Junior' sheet")
            return parse_junior_rows(
                [list(row) for row in sheet.iter_rows(values_only=True)],
                season,
                path.name,
            )

        if path.stem.casefold().startswith("senior"):
            results: list[dict[str, Any]] = []
            for sheet in book.worksheets:
                results.extend(parse_senior_rows(
                    [list(row) for row in sheet.iter_rows(values_only=True)],
                    season,
                    path.name,
                ))
            return results

        raise ValueError(f"{path.name}: expected a JunINNE or Senior workbook")
    finally:
        book.close()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--input-dir",
        type=Path,
        default=ROOT / "data" / "raw" / "winter" / "individual",
        help="folder containing Junior and Senior workbooks",
    )
    parser.add_argument(
        "--output-file",
        type=Path,
        default=ROOT / "data" / "parsed" / "archer_results.json",
        help="JSON output file (default: data/parsed/archer_results.json)",
    )
    args = parser.parse_args()
    files = sorted(
        path for path in args.input_dir.iterdir()
        if path.is_file()
        and path.suffix.casefold() == ".xlsx"
        and not path.name.startswith("~$")
    )
    if not files:
        parser.error("no .xlsx Junior or Senior workbooks found")

    results: list[dict[str, Any]] = []
    for path in files:
        results.extend(parse_workbook(path))

    args.output_file.parent.mkdir(parents=True, exist_ok=True)
    args.output_file.write_text(
        json.dumps(results, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    record_data_updates(args.output_file.parent, "individual_results")
    print(f"Wrote {len(results)} individual archer results from {len(files)} workbooks.")


if __name__ == "__main__":
    main()
