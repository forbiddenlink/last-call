"""Fail if anything private reached the files we would publish."""
import pathlib, re, sys

RULES = {
    "work or client name": pathlib.Path("private/scan-terms.txt").read_text().strip(),
    "email": r"[\w.+-]+@[\w-]+\.(?:com|org|net|io)\b",
    "local path": r"/Users/\w|/Volumes/\w|Lizs" + "Disk",
    "secret": r"\b(?:sk|pk|rk|whsec|napi|xox[abeprs]|gh[opsru])[-_][\w-]{16,}|\bgithub_pat_\w{20,}|\b(?:AKIA|ASIA)[A-Z0-9]{16}\b|AIza[\w-]{20,}|eyJ[\w-]{20,}\.",
    "em dash": chr(0x2014),
}
SKIP = {".woff", ".woff2", ".pyc", ".png"}
bad = 0
for root in sys.argv[1:]:
    if not pathlib.Path(root).is_dir():
        sys.exit(f"privacy scan: {root} is not a folder")
    for f in sorted(p for p in pathlib.Path(root).rglob("*") if p.is_file() and p.suffix not in SKIP):
        text = f.read_text(errors="ignore")
        for name, rule in RULES.items():
            if name in ("em dash", "email") and f.suffix == ".js":
                continue  # library code; our own copy is scanned in src
            for m in re.finditer(rule, text, re.I):
                bad += 1
                print(f"{f}: {name}: {text[max(0, m.start() - 30):m.end() + 20]!r}")
print("privacy scan:", "FAILED" if bad else "clean")
sys.exit(bool(bad))
