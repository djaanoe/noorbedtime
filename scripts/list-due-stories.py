"""Print the stories that should go live between the last release and today (Jakarta time).

Used by .github/workflows/release-stories.yml. A story goes live when the site is rebuilt on or
after its publish_date, so this only decides whether a rebuild is needed.

  python3 scripts/list-due-stories.py            prints one title per line, or nothing
  python3 scripts/list-due-stories.py --schedule prints every coming story with its date
"""
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

STORIES = Path(__file__).resolve().parent.parent / "stories"
LAST_RELEASE = STORIES.parent / "noorbedtime-app" / "last-release.txt"

today = datetime.now(timezone(timedelta(hours=7))).date().isoformat()
last = LAST_RELEASE.read_text().strip()
stories = sorted(
    (json.loads(f.read_text(encoding="utf-8")) for f in STORIES.glob("*.json")),
    key=lambda s: (s["publish_date"], s["title"]),
)

if "--schedule" in sys.argv:
    for s in stories:
        if s["publish_date"] > today:
            print(s["publish_date"], s["title"])
else:
    due = [s["title"] for s in stories if last < s["publish_date"] <= today]
    print("\n".join(due))
    if due:
        LAST_RELEASE.write_text(today + "\n")
