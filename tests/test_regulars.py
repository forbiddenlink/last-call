"""Every date and number the regulars say out loud, checked against the GitHub data."""
import datetime as dt
import json
import pathlib
import re
import sys
import subprocess

import pytest

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "src/data/regulars.json").read_text())
STORY = (ROOT / "src/story.ts").read_text()
POST = (ROOT / "tests/fixtures/bartending-post.md").read_text()
SHIFT = dt.date(2026, 12, 31)


def gap(repo: str, a: str, b: str) -> int:
    days = list(DATA[repo]["days"])
    assert days.index(b) == days.index(a) + 1, "there were commits in between"
    return (dt.date.fromisoformat(b) - dt.date.fromisoformat(a)).days


def at(repo: str, sha: str) -> str:
    return DATA[repo]["cited"][sha]["at"]


def plain(text: str) -> str:
    return re.sub(r"[‘’]", "'", re.sub(r"[“”]", '"', text.replace("**", "")))


def test_every_cited_commit_exists() -> None:
    cited = {sha for r in DATA.values() for sha in r["cited"]}
    assert set(re.findall(r"sha: '(\w+)'", STORY)) == cited


def test_everyone_has_a_seat() -> None:
    seats = re.findall(r"'([\w-]+)'", " ".join(re.findall(r"who: \[(.*?)\]", STORY)))
    assert sorted(seats) == sorted(re.findall(r"^    id: '([\w-]+)'", STORY, re.M)) == sorted(DATA)


def test_everyone_heckles_and_counts() -> None:
    heckles, countdown = (re.search(rf"export const {n}\b.*?= {{\n(.*?)\n}};", STORY, re.S).group(1) for n in ("HECKLES", "COUNTDOWN"))
    assert sorted(re.findall(r"^  '([\w-]+)':", heckles, re.M)) == sorted(re.findall(r"^  '([\w-]+)':", countdown, re.M)) == sorted(DATA)
    assert {int(n) for n in re.findall(r": \[(\d+),", countdown)} == set(range(1, 11))


def test_months_add_up() -> None:
    for r in DATA.values():
        assert sum(r["months"]) == r["total"] == sum(r["days"].values())


def test_bartending_quotes_are_hers() -> None:
    notes = re.findall(r"note: '(.*?)' \}", STORY)
    assert len(notes) == 7
    post = plain(POST).replace('"', "'")
    for note in notes:
        for sentence in re.split(r"(?<=[.?])\s", plain(note).replace('"', "'")):
            assert sentence.rstrip(".") in post, sentence


# The moment each line claims, as (repo, commit, minute or day it says).
SAID = [
    ("mythos", "c42bf12", "2026-01-27T20:44"),
    ("mythos", "f468394", "2026-05-12"),
    ("mythos", "744f81e", "2026-11-04"),
    ("mythos", "fee837a", "2026-12-28"),
    ("cereal-tasting", "3753206", "2026-01"),
    ("cereal-tasting", "5b71999", "2026-08-08T21:40"),
    ("cereal-tasting", "8964242", "2026-11-15"),
    ("cereal-tasting", "a2ea572", "2026-12-21T10:21"),
    ("ocean-simulator", "cff669a", "2026-02-18"),
    ("ocean-simulator", "aff430f", "2026-07-26"),
    ("ocean-simulator", "c76786a", "2026-09"),
    ("blackjack-game", "837d15f", "2026-02"),
    ("blackjack-game", "95b9bc6", "2026-11-15"),
    ("blackjack-game", "7ba2bdb", "2026-12-21"),
    ("blackjack-game", "419bde4", "2026-12-31T14"),
    ("contradict-me", "cea3400", "2026-02-08"),
    ("contradict-me", "38ffa94", "2026-10-31"),
    ("contradict-me", "2057931", "2026-11-15"),
    ("contradict-me", "209e39e", "2026-12-28"),
    ("specter", "5bb3846", "2026-02-11T17:06"),
    ("specter", "39f653c", "2026-02-11T20:54"),
    ("specter", "fb6eb47", "2026-12-24T06:01"),
    ("pollyglot", "f8dff10", "2026-02-04T08:01"),
    ("pollyglot", "f4736b7", "2026-08-06T00:44"),
    ("pollyglot", "f571584", "2026-12-31T11"),
    ("constellation-events", "bc64f36", "2026-04-18T22:29"),
    ("constellation-events", "887ae64", "2026-08-06T05:26"),
    ("constellation-events", "4d97b6b", "2026-12-28"),
    ("time-slip-search", "a1af0a4", "2026-02-04T21:38"),
    ("time-slip-search", "4ecd798", "2026-10"),
    ("time-slip-search", "892eff4", "2026-12-27"),
    ("critter-vale", "6e08348", "2026-08-05T20:27"),
    ("critter-vale", "44a2565", "2026-12-21"),
    ("critter-vale", "83a2d43", "2026-12-31T14"),
    ("rootwyrm", "327bc9f", "2026-09-26"),
    ("rootwyrm", "d3bd932", "2026-11-11"),
    ("rootwyrm", "880c917", "2026-12-21"),
    ("pass-game", "712571a", "2026-06-04"),
    ("pass-game", "c69717a", "2026-06"),
    ("pass-game", "6f11558", "2026-12-12"),
    ("stepfree", "a351a7f", "2026-09-26"),
    ("stepfree", "a637fd8", "2026-11-15"),
    ("stepfree", "be9ef35", "2026-12-31"),
    ("consent-compass", "43cef08", "2026-02-26"),
    ("consent-compass", "3aa6ff5", "2026-12-21T19:35"),
    ("consent-compass", "14cbe04", "2026-12-24"),
    ("encryption-visualizer", "d71bb80", "2026-10-09"),
    ("encryption-visualizer", "f2dbcfd", "2026-12-13"),
    ("encryption-visualizer", "2d5d984", "2026-12-22"),
    ("lumira", "2bf7cde", "2026-01-31"),
    ("lumira", "80f7728", "2026-11-25"),
    ("lumira", "a589781", "2026-12-25"),
    ("apoc-bnb", "e4ddc04", "2026-10-31"),
    ("apoc-bnb", "42a6dab", "2026-12-21"),
    ("apoc-bnb", "0feba0e", "2026-12"),
    ("particle-system", "dc0d238", "2026-02"),
    ("particle-system", "fa5fbf3", "2026-07-28T17:22"),
    ("particle-system", "38864de", "2026-12-28"),
    ("coding-jokes", "845e3dc", "2026-01-29T10:08"),
    ("coding-jokes", "4d39671", "2026-11-15"),
    ("site-sheriff", "0ed9b66", "2026-02-24"),
    ("site-sheriff", "04f07b3", "2026-02-26"),
    ("plant-therapy", "13e8575", "2026-02-06"),
    ("plant-therapy", "06b51f2", "2026-10-02"),
]


@pytest.mark.parametrize(("repo", "sha", "when"), SAID)
def test_said_when(repo: str, sha: str, when: str) -> None:
    assert at(repo, sha).startswith(when)


def test_no_line_is_unchecked() -> None:
    assert {sha for _, sha, _ in SAID} == {sha for r in DATA.values() for sha in r["cited"]}


@pytest.mark.parametrize(
    ("repo", "day", "count"),
    [
        ("mythos", "2026-11-04", 36),
        ("contradict-me", "2026-02-08", 36),
        ("pollyglot", "2026-02-03", 13),
        ("pollyglot", "2026-02-04", 24),
        ("lumira", "2026-01-31", 46),
        ("site-sheriff", "2026-02-25", 38),
    ],
)
def test_busy_days(repo: str, day: str, count: int) -> None:
    assert DATA[repo]["days"][day] == count


def test_quiet_stretches() -> None:
    assert gap("mythos", "2026-04-15", "2026-05-12") == 27
    assert gap("ocean-simulator", "2026-06-15", "2026-07-26") == 41
    graded, fixed = (dt.date.fromisoformat(at("blackjack-game", s)[:10]) for s in ("95b9bc6", "7ba2bdb"))
    assert (fixed - graded).days == 36


def test_arrivals() -> None:
    first = {k: next(iter(r["days"])) for k, r in DATA.items()}
    assert first["ocean-simulator"] == first["specter"] == "2026-02-11"
    assert first["critter-vale"] == "2026-08-05"
    assert first["particle-system"].startswith("2026-02")
    assert DATA["blackjack-game"]["created"].startswith("2025-07")
    born = dt.date.fromisoformat(first["stepfree"])
    assert (dt.date.fromisoformat(at("stepfree", "a351a7f")[:10]) - born).days == 7


def test_archived() -> None:
    gone = {k: r["archived"] for k, r in DATA.items() if r["archived"]}
    assert gone == {
        "cereal-tasting": "2026-12-21T10:21",
        "site-sheriff": "2026-09-22T17:18",
        "coding-jokes": "2026-11-22T13:49",
        "plant-therapy": "2026-11-22T13:49",
    }
    assert max(DATA["site-sheriff"]["days"]) == "2026-06-29"
    assert (dt.date(2026, 11, 22) - dt.date(2026, 11, 15)).days == 7
    assert (dt.date(2026, 11, 22) - dt.date(2026, 10, 2)).days // 7 == 7


def test_monday_was_three_days_ago() -> None:
    assert (SHIFT - dt.date(2026, 12, 28)).days == 3
    assert dt.date(2026, 12, 28).strftime("%A") == "Monday"


@pytest.mark.parametrize("prefix", ["sk-ant-api03-", "sk_live_", "rk_live_", "pk_live_", "whsec_", "napi_", "ghp_", "ghs_", "github_pat_", "xoxb-1234-", "AKIA", "AIza"])
def test_privacy_scan_catches_keys(tmp_path: pathlib.Path, prefix: str) -> None:
    (tmp_path / "leak.ts").write_text(prefix + "A1" * (8 if prefix == "AKIA" else 12))
    run = subprocess.run([sys.executable, "scripts/privacy_scan.py", str(tmp_path)], capture_output=True, text=True)
    assert run.returncode == 1 and ": secret:" in run.stdout


def test_privacy_scan_rejects_a_missing_folder() -> None:
    assert subprocess.run([sys.executable, "scripts/privacy_scan.py", "nope"], capture_output=True).returncode == 1
