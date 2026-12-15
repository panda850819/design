#!/usr/bin/env python3
"""Lint the design skill. Standard library only.

Checks:
  1. SKILL.md frontmatter: name, description (<= 1024 chars), metadata.version (semver).
  2. Every relative Markdown link and image resolves to a file in the repo.
  3. Catalog cards (catalog/styles/*.md, catalog/products/*.md) have the required fields,
     a known kind, an ISO `checked` date, and `pairs_with` entries that exist.
  4. No tracking parameters in URLs (ref=, via=, utm_*).
  5. No absolute local paths (/Users/, /home/, /private/, C:\\).

Exit 0 when clean, 1 with one line per problem otherwise.
Usage: python3 scripts/lint.py [repo_root]
"""
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent)
CARD_FIELDS = ("name", "kind", "source", "license", "stack", "dependencies", "checked", "summary")
CARD_KINDS = ("style", "product")
LINK = re.compile(r"!?\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
TRACKING = re.compile(r"https?://\S*[?&](ref|via|utm_[a-z]+)=", re.I)
LOCAL_PATH = re.compile(r"(/Users/|/home/[a-z]|/private/|[A-Z]:\\\\)")
SEMVER = re.compile(r"^\d+\.\d+\.\d+$")
ISO_DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

problems = []


def report(path, msg):
    problems.append(f"{path.relative_to(ROOT)}: {msg}")


def frontmatter(text):
    """Return a flat dict of `key: value` lines between leading --- fences."""
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---", 4)
    if end < 0:
        return None
    data = {}
    for line in text[4:end].splitlines():
        m = re.match(r"^\s*([A-Za-z_]+):\s*(.*)$", line)
        if m:
            data[m.group(1)] = m.group(2).strip().strip("\"'")
    return data


def as_list(value):
    value = value.strip()
    if value.startswith("[") and value.endswith("]"):
        value = value[1:-1]
    return [v.strip().strip("\"'") for v in value.split(",") if v.strip()]


md_files = [p for p in ROOT.rglob("*.md") if ".git" not in p.parts and "node_modules" not in p.parts]

# 1. SKILL.md
skill = ROOT / "SKILL.md"
fm = frontmatter(skill.read_text(encoding="utf-8")) if skill.exists() else None
if fm is None:
    problems.append("SKILL.md: missing or without frontmatter")
else:
    if fm.get("name") != "design":
        report(skill, "frontmatter name must be 'design'")
    if not fm.get("description") or len(fm["description"]) > 1024:
        report(skill, "description missing or longer than 1024 characters")
    if not SEMVER.match(fm.get("version", "")):
        report(skill, "metadata.version must be semver (x.y.z)")

# 2, 4, 5. Links, tracking, local paths in every Markdown file
for path in md_files:
    text = path.read_text(encoding="utf-8")
    for target in LINK.findall(text):
        if re.match(r"^(https?:|mailto:|#)", target):
            continue
        file_part = target.split("#", 1)[0]
        if file_part and not (path.parent / file_part).resolve().exists():
            report(path, f"broken link: {target}")
    for m in TRACKING.finditer(text):
        report(path, f"tracking parameter in URL: {m.group(0)}")
    for n, line in enumerate(text.splitlines(), 1):
        if LOCAL_PATH.search(line):
            report(path, f"line {n}: absolute local path")

# 3. Catalog cards
cards = {}
catalog = ROOT / "catalog"
card_paths = sorted(p for d in ("styles", "products") for p in (catalog / d).glob("*.md"))
for path in card_paths:
    fm = frontmatter(path.read_text(encoding="utf-8"))
    if fm is None:
        report(path, "catalog card without frontmatter")
        continue
    for field in CARD_FIELDS:
        if not fm.get(field):
            report(path, f"missing field: {field}")
    if fm.get("kind") and fm["kind"] not in CARD_KINDS:
        report(path, f"kind must be one of {CARD_KINDS}")
    if fm.get("checked") and not ISO_DATE.match(fm["checked"]):
        report(path, "checked must be YYYY-MM-DD")
    if fm.get("source") and not fm["source"].startswith("http"):
        if not (path.parent / fm["source"]).exists():
            report(path, f"source path not found: {fm['source']}")
    if fm.get("preview") and not fm["preview"].startswith("http"):
        if not (path.parent / fm["preview"]).exists():
            report(path, f"preview image not found: {fm['preview']}")
    cards[path.stem] = (path, fm)

for slug, (path, fm) in cards.items():
    for other in as_list(fm.get("pairs_with", "")):
        if other not in cards:
            report(path, f"pairs_with names an unknown card: {other}")

if problems:
    print("\n".join(problems))
    print(f"\n{len(problems)} problem(s)")
    sys.exit(1)
print(f"ok: {len(md_files)} markdown files, {len(cards)} catalog cards")
