#!/usr/bin/env python3
"""Refresh Google Scholar metrics and publications into src/data/.

Run this LOCALLY, from your own IP:

    pip install scholarly
    npm run refresh:scholar        # or: python3 scripts/fetch_scholar.py

Google Scholar has no public API and blocks datacenter IPs, so this does not
belong in CI. The site never talks to Scholar at runtime — it renders whatever
was last committed to src/data/metrics.json and publications.json.

The Scholar user id comes from src/data/profile.json (links.scholar), e.g.
https://scholar.google.com/citations?user=XXXXXXXXXXXX -> id is XXXXXXXXXXXX.
Override with: python3 scripts/fetch_scholar.py <scholar_id>
"""

from __future__ import annotations

import json
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "data"
PROFILE = DATA / "profile.json"
METRICS = DATA / "metrics.json"
PUBLICATIONS = DATA / "publications.json"


def load(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def save(path: Path, payload) -> None:
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def scholar_id() -> str:
    if len(sys.argv) > 1:
        return sys.argv[1]
    url = load(PROFILE).get("links", {}).get("scholar", "")
    ids = parse_qs(urlparse(url).query).get("user", [])
    if not ids:
        sys.exit(
            "No Scholar id. Set links.scholar in src/data/profile.json "
            "or pass the id as an argument."
        )
    return ids[0]


def normalize(title: str) -> str:
    stripped = unicodedata.normalize("NFD", title)
    stripped = "".join(c for c in stripped if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", stripped.lower()).strip()


def slug(title: str, year) -> str:
    words = normalize(title).split()[:6]
    return f"{year or 'nd'}-{'-'.join(words)}"[:80]


def classify(entry: dict) -> str:
    if entry.get("journal"):
        return "journal"
    if entry.get("conference") or entry.get("booktitle"):
        return "conference"
    if "arxiv" in str(entry.get("publisher", "")).lower():
        return "preprint"
    return "other"


def main() -> None:
    try:
        from scholarly import scholarly  # type: ignore
    except ImportError:
        sys.exit("scholarly is not installed. Run: pip install scholarly")

    author_id = scholar_id()
    print(f"Fetching Scholar profile {author_id} ...")
    author = scholarly.fill(scholarly.search_author_id(author_id), sections=["basics", "indices", "publications"])

    save(
        METRICS,
        {
            "source": "scholar",
            "updatedAt": date.today().isoformat(),
            "citations": author.get("citedby"),
            "citations5y": author.get("citedby5y"),
            "hIndex": author.get("hindex"),
            "i10Index": author.get("i10index"),
        },
    )
    print(f"metrics.json updated: {author.get('citedby')} citations, h={author.get('hindex')}")

    existing = load(PUBLICATIONS)
    by_title = {normalize(pub["title"]): pub for pub in existing}
    fetched = author.get("publications", [])

    if fetched:
        by_title = {k: v for k, v in by_title.items() if not str(v.get("id", "")).startswith("placeholder-")}

    added = updated = 0
    for pub in fetched:
        bib = pub.get("bib", {})
        title = bib.get("title")
        if not title:
            continue
        try:
            year = int(bib.get("pub_year"))
        except (TypeError, ValueError):
            year = 0

        key = normalize(title)
        citations = pub.get("num_citations", 0)
        venue = bib.get("journal") or bib.get("conference") or bib.get("booktitle") or bib.get("publisher") or ""
        url = f"https://scholar.google.com/citations?view_op=view_citation&citation_for_view={pub['author_pub_id']}" if pub.get("author_pub_id") else ""

        prev = by_title.get(key)
        if prev:
            updated += 1
            # Scholar is authoritative only for citation counts; Lattes and hand
            # edits keep ownership of the bibliographic fields they filled in.
            prev["citations"] = citations
            prev.setdefault("venue", venue)
            if not prev.get("venue"):
                prev["venue"] = venue
            if not prev.get("year"):
                prev["year"] = year
            if not prev.get("url"):
                prev["url"] = url
        else:
            added += 1
            by_title[key] = {
                "id": slug(title, year),
                "title": title,
                "authors": [a.strip() for a in bib.get("author", "").split(" and ") if a.strip()],
                "year": year,
                "venue": venue,
                "type": classify(bib),
                "doi": "",
                "url": url,
                "featured": False,
                "citations": citations,
                "abstract": {"en": "", "pt": ""},
                "source": "scholar",
            }

    merged = sorted(by_title.values(), key=lambda p: (-(p.get("year") or 0), p["title"]))
    save(PUBLICATIONS, merged)
    print(f"publications.json: {added} new, {updated} updated (total {len(merged)}).")


if __name__ == "__main__":
    main()
