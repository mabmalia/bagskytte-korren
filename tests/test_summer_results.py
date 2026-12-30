import unittest
import warnings
from pathlib import Path
from unittest.mock import patch

from scripts.parse_summer_results import (
    parse_individual_workbook,
    parse_summer_schedule,
    parse_team_workbook,
)


class SummerScheduleTests(unittest.TestCase):
    def test_extracts_rounds_from_summer_columns(self):
        rows = [
            ["Omg 1", "1 maj - 7 maj"],
            ["Club A", "Club B", "", "--"],
            ["Club C", "Club D"],
            ["Club C", ""],
            ["Omg 2", "8 maj - 14 maj"],
            ["Club B", "Club A", "", "--"],
        ]
        self.assertEqual(
            parse_summer_schedule(rows),
            [
                {"round": 1, "date_range": "1 maj - 7 maj", "home_team": "Club A", "away_team": "Club B"},
                {"round": 1, "date_range": "1 maj - 7 maj", "home_team": "Club C", "away_team": "Club D"},
                {"round": 2, "date_range": "8 maj - 14 maj", "home_team": "Club B", "away_team": "Club A"},
            ],
        )

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_team_workbook_reuses_results_and_extracts_summer_metadata(self, load_sheets):
        load_sheets.return_value = {
            "Barebow, B1, Lottning": [
                ["Omg 1", "1 maj - 7 maj"],
                ["Club A", "Club B", "", "--"],
            ],
            "Omg 1": [
                ["Omg 1", "1 maj - 7 maj", "", "", "", "", "", "M", "V", "O", "F", "", "P"],
                ["Club A", "Club B", 500, "--", 490, "", "Club A", 1, 1, 0, 0, 500, 2],
                ["", "", "", "", "", "", "Club B", 1, 0, 0, 1, 490, 0],
                ["Club A", ""],
                ["Archer One", 250],
                ["Archer Two", 250],
                ["", ""],
            ],
        }
        schedule, archers, standings = parse_team_workbook(Path("Barebow B1 Ute 2023.xlsx"))
        self.assertEqual(schedule[0]["season"], "2023")
        self.assertEqual(schedule[0]["style"], "BAREBOW")
        self.assertEqual(schedule[0]["division"], "Div 1")
        self.assertEqual(schedule[0]["home_team"], "Club A")
        self.assertEqual([(archer["club"], archer["score"]) for archer in archers], [
            ("Club A", 250), ("Club A", 250),
        ])
        self.assertEqual(standings[0]["matches"][0]["home_score"], 500)
        self.assertEqual(standings[0]["standings"][0]["points"], 2)

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_unmatched_names_are_retained_and_reported(self, load_sheets):
        load_sheets.return_value = {
            "Schedule": [["Omg 1", "May"], ["Club A", "Club B", "", "--"]],
            "Omg 1": [
                ["Omg 1", "May", "", "", "", "", "", "M", "V", "O", "F", "", "P"],
                ["Club C", "Club B", 500, "--", 490, "", "Club A", 1, 1, 0, 0, 500, 2],
                ["Club Bx", ""],
                ["Archer", 250],
            ],
        }
        with warnings.catch_warnings(record=True) as caught:
            warnings.simplefilter("always")
            _, archers, results = parse_team_workbook(Path("Recurve R1 Ute 2023.xlsx"))
        self.assertEqual(archers[0]["club"], "Club Bx")
        self.assertEqual(len(results[0]["matches"]), 2)
        messages = [str(warning.message) for warning in caught]
        self.assertTrue(any("Omg 1!A2:B2" in message and "'Club C' vs 'Club B'" in message
                            and "Schedule!A2:B2" in message for message in messages))
        self.assertTrue(any("Omg 1!A3" in message and "'Club Bx'" in message
                            and "Schedule!B2" in message and "'Club B'" in message
                            for message in messages))

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_rejects_missing_round_sheet(self, load_sheets):
        load_sheets.return_value = {"Schedule": [["Omg 1", "May"], ["Club A", "Club B", "", "--"]]}
        with self.assertRaisesRegex(ValueError, "missing round sheets"):
            parse_team_workbook(Path("Barebow B1 Ute 2023.xlsx"))

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_rejects_duplicate_round_sheets(self, load_sheets):
        load_sheets.return_value = {"Omg1": [], "Omg 1": []}
        with self.assertRaisesRegex(ValueError, "duplicate round sheet"):
            parse_team_workbook(Path("Barebow B1 Ute 2023.xlsx"))


class SummerIndividualTests(unittest.TestCase):
    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_junior_workbook_uses_summer_year_and_omits_zero_scores(self, load_sheets):
        load_sheets.return_value = {
            "OMG5": [
                ["", "Klass", "Namn", "Klubb", "OMG 1", "OMG 2", "TOTALT"],
                [1, "RU21M", "Archer", "Club A", 280, 0, 280],
            ],
        }
        results = parse_individual_workbook(Path("x Junkorre Ute 2023 Slut.xls"))
        self.assertEqual(len(results), 1)
        self.assertEqual(
            (results[0]["season"], results[0]["archer_type"], results[0]["class"], results[0]["score"]),
            ("2023", "junior", "RU21M", 280),
        )

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_senior_tables_use_style_header_and_preserve_scores(self, load_sheets):
        load_sheets.return_value = {
            "Summary": [["Summary"]],
            "Results": [
                ["", "LÅNGBÅGE", "Klubb", "OMG 1", "OMG 2", "TOTALT"],
                [1, "Archer One", "Club A", 200, 210, 410],
                ["", "RECURVE", "Klubb", "OMG 1", "OMG 2", "TOTALT"],
                [1, "Archer Two", "Club B", 0, 250, 250],
            ],
        }
        results = parse_individual_workbook(Path("x Senior Ute 2024 Slut.xls"))
        self.assertEqual(
            [(result["season"], result["style"], result["class"], result["round"], result["score"])
             for result in results],
            [
                ("2024", "Longbow", "LM/LW", 1, 200),
                ("2024", "Longbow", "LM/LW", 2, 210),
                ("2024", "Recurve", "RM/RW", 2, 250),
            ],
        )
        self.assertEqual(results[0]["total_score"], 410)

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_rejects_workbooks_without_recognized_tables(self, load_sheets):
        load_sheets.return_value = {"Summary": [["Summary"]]}
        with self.assertRaisesRegex(ValueError, "no individual archer scores"):
            parse_individual_workbook(Path("x Senior Ute 2024 Slut.xls"))

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_repeated_individual_entries_are_retained_and_reported(self, load_sheets):
        load_sheets.return_value = {
            "Results": [
                ["", "RECURVE", "Klubb", "OMG 1", "TOTALT"],
                [1, "Archer", "Club", 200, 200],
                [2, "Archer", "Club", 210, 210],
            ],
        }
        with warnings.catch_warnings(record=True) as caught:
            warnings.simplefilter("always")
            results = parse_individual_workbook(Path("x Senior Ute 2023.xls"))
        self.assertEqual([result["score"] for result in results], [200, 210])
        self.assertIn("repeated individual entry", str(caught[0].message))
        self.assertIn("Results!D2 (200), Results!D3 (210)", str(caught[0].message))

    @patch("scripts.parse_summer_results.team._load_sheets")
    def test_repeated_junior_entry_reports_locations_across_sheets(self, load_sheets):
        header = ["", "Klass", "Namn", "Klubb", "OMG 1", "TOTALT"]
        load_sheets.return_value = {
            "First": [header, [1, "RU21M", "Archer", "Club", 200, 200]],
            "Second": [header, [2, "RU21M", "Archer", "Club", 210, 210]],
        }
        with warnings.catch_warnings(record=True) as caught:
            warnings.simplefilter("always")
            results = parse_individual_workbook(Path("x Junkorre Ute 2023.xls"))
        self.assertEqual([result["score"] for result in results], [200, 210])
        self.assertIn("First!E2 (200), Second!E2 (210)", str(caught[0].message))


if __name__ == "__main__":
    unittest.main()
