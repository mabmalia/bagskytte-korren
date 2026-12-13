#!/usr/bin/env python3
"""Track when parsed result datasets were last generated."""

from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


def record_data_updates(output_directory: Path, *datasets: str) -> None:
    output_directory.mkdir(parents=True, exist_ok=True)
    metadata_file = output_directory / "metadata.json"
    if metadata_file.exists():
        metadata: Any = json.loads(metadata_file.read_text(encoding="utf-8"))
        if not isinstance(metadata, dict):
            raise ValueError(f"{metadata_file} must contain a JSON object")
    else:
        metadata = {}

    updated_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    for dataset in datasets:
        metadata[f"{dataset}_updated_at"] = updated_at
    metadata_file.write_text(
        json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
