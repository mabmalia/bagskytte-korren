import unittest

from scripts.parse_winter_results import (
    parse_archer_results,
    parse_schedule,
    parse_team_results,
)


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

    def test_team_blocks_do_not_inherit_the_previous_team(self):
        rows = [
            ["Club A", "Club B", 800],
            ["Club C", ""],
            ["Archer One", 275],
            ["", ""],
            ["Unknown Club", ""],
            ["Archer Two", 281],
            ["", ""],
            ["Club A", ""],
            ["Archer Three", 270],
        ]
        teams = {"club a": "Club A", "club b": "Club B", "club c 1": "Club C 1"}

        self.assertEqual(
            parse_archer_results(rows, teams, 1),
            [
                {"round": 1, "club": "Club C 1", "archer": "Archer One", "score": 275},
                {"round": 1, "club": "Unknown Club", "archer": "Archer Two", "score": 281},
                {"round": 1, "club": "Club A", "archer": "Archer Three", "score": 270},
            ],
        )

    def test_ambiguous_unnumbered_team_is_not_assigned_to_a_numbered_team(self):
        rows = [["Club A", ""], ["Archer", 275]]
        teams = {"club a 1": "Club A 1", "club a 2": "Club A 2"}

        self.assertEqual(
            parse_archer_results(rows, teams, 1),
            [{"round": 1, "club": "Club A", "archer": "Archer", "score": 275}],
        )

    def test_non_numeric_score_does_not_end_the_team_block(self):
        rows = [["Club A", ""], ["Archer One", "not reported"], ["Archer Two", 275]]

        self.assertEqual(
            parse_archer_results(rows, {"club a": "Club A"}, 1),
            [{"round": 1, "club": "Club A", "archer": "Archer Two", "score": 275}],
        )

    def test_rejects_more_than_three_archers_for_a_team_in_a_round(self):
        rows = [
            ["Club A", ""], ["Archer One", 275], ["Archer Two", 260],
            ["", ""], ["Club A", ""], ["Archer Three", 250], ["Archer Four", 240],
        ]

        with self.assertRaisesRegex(ValueError, "Omg1: more than three archers for Club A"):
            parse_archer_results(rows, {"club a": "Club A"}, 1)


class ParseTeamResultsTests(unittest.TestCase):
    def test_extracts_match_scores_and_standings(self):
        rows = [
            ["", "", "", "", "", "", "", "M", "V", "O", "F", "", "P"],
            ["Club A", "Club B", 810, "--", 844, "", "Club A", 1, 1, 0, 0, 844, 2],
            ["Club B", "Club C", "", "--", "", "", "Club B", 1, 0, 0, 1, 820, 0],
        ]
        fixtures = [
            {
                "date_range": "23 nov - 29 nov",
                "home_team": "Club A",
                "away_team": "Club B",
            },
            {
                "date_range": "23 nov - 29 nov",
                "home_team": "Club B",
                "away_team": "Club C",
            },
        ]

        self.assertEqual(
            parse_team_results(rows, fixtures, 1),
            {
                "round": 1,
                "date_range": "23 nov - 29 nov",
                "matches": [
                    {
                        "home_team": "Club A",
                        "home_score": 810,
                        "away_team": "Club B",
                        "away_score": 844,
                    },
                    {
                        "home_team": "Club B",
                        "home_score": None,
                        "away_team": "Club C",
                        "away_score": None,
                    },
                ],
                "standings": [
                    {
                        "position": 1,
                        "club": "Club A",
                        "matches_played": 1,
                        "wins": 1,
                        "draws": 0,
                        "losses": 0,
                        "total_score": 844,
                        "points": 2,
                    },
                    {
                        "position": 2,
                        "club": "Club B",
                        "matches_played": 1,
                        "wins": 0,
                        "draws": 0,
                        "losses": 1,
                        "total_score": 820,
                        "points": 0,
                    },
                ],
            },
        )

    def test_extracts_round_tab_results_without_schedule_fixtures(self):
        rows = [
            ["Omg 7", "27 jan - 2 febr"],
            ["", "", "", "", "", "", "", "M", "V", "O", "F", "", "P"],
            ["Club A", "Club B", 700, "--", 0, "", "Club A", 7, 7, 0, 0, 5259, 14],
        ]

        self.assertEqual(
            parse_team_results(rows, [], 7),
            {
                "round": 7,
                "date_range": "27 jan - 2 febr",
                "matches": [
                    {
                        "home_team": "Club A",
                        "home_score": 700,
                        "away_team": "Club B",
                        "away_score": 0,
                    },
                ],
                "standings": [
                    {
                        "position": 1,
                        "club": "Club A",
                        "matches_played": 7,
                        "wins": 7,
                        "draws": 0,
                        "losses": 0,
                        "total_score": 5259,
                        "points": 14,
                    },
                ],
            },
        )


if __name__ == "__main__":
    unittest.main()
