import unittest

from scripts.parse_results import parse_archer_results, parse_schedule


class ParseScheduleTests(unittest.TestCase):
    def test_extracts_fixture_rows_and_round_dates(self):
        rows = [
            ["", "RECURVE", "Div 1"],
            ["", "Omg 1", "23 nov - 29 nov"],
            ["", " Club A ", "Club B", "", "--"],
            ["", "Omg 2", "30 nov - 6 dec"],
            ["", "Club B", "Club A", "", "--"],
        ]

        self.assertEqual(
            parse_schedule(rows),
            [
                {
                    "round": 1,
                    "date_range": "23 nov - 29 nov",
                    "home_team": "Club A",
                    "away_team": "Club B",
                },
                {
                    "round": 2,
                    "date_range": "30 nov - 6 dec",
                    "home_team": "Club B",
                    "away_team": "Club A",
                },
            ],
        )


class ParseArcherResultsTests(unittest.TestCase):
    def test_extracts_named_archers_for_known_clubs_only(self):
        rows = [
            ["Club A", "Club B", 800],
            ["Club A", "", ""],
            ["Archer One", 275],
            [" ", 0],
            ["Club B", "", ""],
            ["Archer Two", 281],
        ]
        teams = {"club a": "Club A", "club b": "Club B"}

        self.assertEqual(
            parse_archer_results(rows, teams, 1),
            [
                {"round": 1, "club": "Club A", "archer": "Archer One", "score": 275},
                {"round": 1, "club": "Club B", "archer": "Archer Two", "score": 281},
            ],
        )


if __name__ == "__main__":
    unittest.main()
