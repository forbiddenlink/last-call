"""Count each regular's 2026 from public GitHub history. Needs the gh CLI.

Counts every non-bot commit on the default branch, merges included, in New York time.
"""
import collections
import datetime as dt
import json
import pathlib
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo

ROOT = pathlib.Path(__file__).resolve().parent.parent
NY = ZoneInfo("America/New_York")
STORY = (ROOT / "src/story.ts").read_text()
REPOS = re.findall(r"^    id: '([\w-]+)'", STORY, re.M)
OFFLINE = {"site-sheriff"}  # its homepage is a 404, so link the code instead
BOT = re.compile(r"\[bot\]|renovate|dependabot|github-actions", re.I)


def gh(path: str, jq: str, *extra: str) -> list:
    out = subprocess.run(["gh", "api", "--paginate", path, "--jq", f"{jq} | @json", *extra], capture_output=True, text=True, check=True).stdout
    return [json.loads(line) for line in out.splitlines()]


def regular(repo: str) -> tuple[str, dict]:
    info = gh(f"repos/forbiddenlink/{repo}", "{created_at, archived, homepage, private, html_url}")[0]
    if info["private"]:
        raise SystemExit(f"{repo} is private")
    rows = gh(
        f"repos/forbiddenlink/{repo}/commits?per_page=100&since=2026-01-01T05:00:00Z&until=2027-01-01T04:59:59Z",
        ".[] | {who: (.author.login // .commit.author.name), at: .commit.author.date, sha: .sha[0:7], msg: (.commit.message | split(\"\\n\")[0])}",
    )
    rows = [r for r in rows if not BOT.search(r["who"])]
    for r in rows:
        r["at"] = dt.datetime.fromisoformat(r["at"].replace("Z", "+00:00")).astimezone(NY)
    rows.sort(key=lambda r: r["at"])
    months = collections.Counter(r["at"].month for r in rows)
    archived = None
    if info["archived"]:
        query = f'query{{repository(owner:"forbiddenlink",name:"{repo}"){{archivedAt}}}}'
        archived = gh("graphql", ".data.repository.archivedAt", "-f", f"query={query}")[0]
        archived = dt.datetime.fromisoformat(archived.replace("Z", "+00:00")).astimezone(NY).strftime("%Y-%m-%dT%H:%M")
    return repo, {
        "created": info["created_at"][:10],
        "archived": archived,
        "url": info["html_url"] if repo in OFFLINE else info["homepage"],
        "total": len(rows),
        "months": [months[m] for m in range(1, 13)],
        "days": dict(sorted(collections.Counter(r["at"].date().isoformat() for r in rows).items())),
        "cited": {r["sha"]: {"at": r["at"].strftime("%Y-%m-%dT%H:%M"), "msg": r["msg"]} for r in rows if f"'{r['sha']}'" in STORY},
    }


if __name__ == "__main__":
    with ThreadPoolExecutor() as pool:
        data = dict(pool.map(regular, REPOS))
    (ROOT / "src/data/regulars.json").write_text(json.dumps(data, indent=1) + "\n")
    for k, v in data.items():
        print(k, v["total"], v["months"], len(v["cited"]), "cited")
