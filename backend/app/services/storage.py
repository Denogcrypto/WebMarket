import json
import logging
from pathlib import Path
from typing import Any, Optional

logger = logging.getLogger(__name__)
DATA_DIR = Path(__file__).parent.parent.parent / "data"


class Storage:
    def __init__(self, filename: str):
        DATA_DIR.mkdir(exist_ok=True)
        self.path = DATA_DIR / filename
        if not self.path.exists():
            self._write([])

    def _read(self) -> list[dict]:
        try:
            return json.loads(self.path.read_text(encoding="utf-8"))
        except Exception as e:
            logger.error(f"Error reading {self.path}: {e}")
            return []

    def _write(self, data: list[dict]) -> None:
        try:
            self.path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        except Exception as e:
            logger.error(f"Error writing {self.path}: {e}")

    def get_all(self) -> list[dict]:
        return self._read()

    def get_by_id(self, id: str) -> Optional[dict]:
        return next((item for item in self._read() if item.get("id") == id), None)

    def create(self, item: dict) -> dict:
        items = self._read()
        items.append(item)
        self._write(items)
        return item

    def update(self, id: str, data: dict) -> Optional[dict]:
        items = self._read()
        for i, item in enumerate(items):
            if item.get("id") == id:
                items[i] = {**item, **data}
                self._write(items)
                return items[i]
        return None

    def delete(self, id: str) -> bool:
        items = self._read()
        new_items = [item for item in items if item.get("id") != id]
        if len(new_items) == len(items):
            return False
        self._write(new_items)
        return True
