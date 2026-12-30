import unittest

from scripts.parse_winter_individual_results import parse_junior_rows, parse_senior_rows


class IndividualResultParserTests(unittest.TestCase):
    def test_junior_parser_handles_repeated_class_tables(self):
        rows = [
            ["", "Klass", "Namn", "Klubb", "OMG 1", "OMG 2", "TOTALT"],
            [1, "RU21M", "Archer One", "Club A", 280, 0, 280],
            ["", "Klass", "Namn", "Klubb", "OMG 1", "OMG 2", "TOTALT"],
            [1, "BU16W", "Archer Two", "Club B", 270, 275, 545],
        ]

        results = parse_junior_rows(rows, "2026/2027", "junior.xlsx")

        self.assertEqual(len(results), 3)
        self.assertEqual(
            results[0],
            {
                "season": "2026/2027",
                "archer_type": "junior",
                "style": "Recurve",
                "class": "RU21M",
                "position": 1,
                "round": 1,
                "archer": "Archer One",
                "club": "Club A",
                "score": 280,
                "total_score": 280,
                "source": "junior.xlsx",
            },
        )
        self.assertEqual(results[1]["style"], "Barebow")
        self.assertEqual({result["score"] for result in results}, {270, 275, 280})

    def test_senior_parser_handles_multiple_bow_tables(self):
        rows = [
            ["", "KL", "RECURVE", "Klubb", "OMG 1", "OMG 2", "TOT"],
            [1, "RM", "Archer One", "Club A", 290, 0, 290],
            ["", "KL", "TRADITONEL", "Klubb", "OMG 1", "OMG 2", "TOTALT"],
            [1, "TW", "Archer Two", "Club B", 275, 280, 555],
        ]

        results = parse_senior_rows(rows, "2025/2026", "senior.xlsx")

        self.assertEqual(len(results), 3)
        self.assertEqual(results[0]["style"], "Recurve")
        self.assertEqual(results[0]["class"], "RM/RW")
        self.assertEqual(results[1]["style"], "Traditional")
        self.assertEqual(results[1]["class"], "TM/TW")
        self.assertEqual(results[1]["archer"], "Archer Two")

    def test_senior_class_comes_from_bow_style_not_column_b(self):
        rows = [
            ["", "KL", "RECURVE", "Klubb", "OMG 1", "TOTALT"],
            [1, "CQ", "Archer One", "Club A", 290, 290],
            ["", "KL", "COMPOUND", "Klubb", "OMG 1", "TOTALT"],
            [1, "RW", "Archer Two", "Club B", 280, 280],
            ["", "KL", "BAREBOW", "Klubb", "OMG 1", "TOTALT"],
            [1, "BM", "Archer Three", "Club C", 270, 270],
            ["", "KL", "LONGBOW", "Klubb", "OMG 1", "TOTALT"],
            [1, "BW", "Archer Four", "Club D", 260, 260],
            ["", "KL", "TRADITONEL", "Klubb", "OMG 1", "TOTALT"],
            [1, "TM", "Archer Five", "Club E", 250, 250],
        ]

        results = parse_senior_rows(rows, "2025/2026", "senior.xlsx")

        self.assertEqual(
            [(result["style"], result["class"]) for result in results],
            [
                ("Recurve", "RM/RW"),
                ("Compound", "CM/CW"),
                ("Barebow", "BM/BW"),
                ("Longbow", "LM/LW"),
                ("Traditional", "TM/TW"),
            ],
        )


if __name__ == "__main__":
    unittest.main()
