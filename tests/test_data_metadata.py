import json
import unittest
from datetime import datetime
from pathlib import Path
from tempfile import TemporaryDirectory

from scripts.data_metadata import record_data_updates


class DataMetadataTests(unittest.TestCase):
    def test_records_and_preserves_dataset_timestamps(self):
        with TemporaryDirectory() as temporary_directory:
            output_directory = Path(temporary_directory)
            record_data_updates(output_directory, "individual_results")
            record_data_updates(output_directory, "schedule", "team_results")

            metadata = json.loads(
                (output_directory / "metadata.json").read_text(encoding="utf-8")
            )

        self.assertEqual(
            set(metadata),
            {
                "individual_results_updated_at",
                "schedule_updated_at",
                "team_results_updated_at",
            },
        )
        for updated_at in metadata.values():
            self.assertIsNotNone(datetime.fromisoformat(updated_at).tzinfo)


if __name__ == "__main__":
    unittest.main()
