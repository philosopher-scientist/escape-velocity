"""Read and validate the public Markdown catalog before rendering it."""
import re
from collections import Counter
from graphlib import TopologicalSorter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "roadmap" / "unlocks"
VOLUMES = {
    "flight": "Flight and capture",
    "industry": "Industry and materials",
    "continuity": "Human continuity",
    "intelligence": "Science and computation",
    "program": "Institutions and integration",
}
FIELDS = set("Sector Window Route Requires Baseline Advance Steps Pass Timing Confidence Source".split())
SOURCE_LINK = re.compile(r"\[([^\]]+)\]\((https://[^\s)]+)\)")
RECORD = re.compile(r"^### ([A-Z][0-9]{2}) \| (.+)$", re.M)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_catalog():
    records = {}
    for volume in VOLUMES:
        raw = (CATALOG / (volume + ".md")).read_text()
        sections = RECORD.split(raw)
        require(len(sections) > 1, f"Empty volume: {volume}")
        for i in range(1, len(sections), 3):
            key, title, body = sections[i:i+3]
            fields = {}
            for line in body.strip().splitlines():
                if not line.strip():
                    continue
                label, sep, value = line.partition(": ")
                require(sep and value.strip() and label not in fields, f"Invalid field in {key}: {label}")
                fields[label] = value.strip()
            require(set(fields) == FIELDS and key not in records, f"Incomplete or duplicate record: {key}")
            require(fields["Route"] in {"Shared","Capture","Crew","Flyby","Option"}, f"Route: {key}")
            require(fields["Confidence"] in {"Moderate","Low","Unbounded"}, f"Confidence: {key}")
            window = fields["Window"]
            if window == "Undated":
                require(fields["Confidence"] == "Unbounded", f"Unbounded confidence expected: {key}")
                years = None
            else:
                require(re.fullmatch(r"\d{4}–\d{4}", window), f"Invalid years: {key}")
                years = tuple(map(int, window.split("–")))
                require(2026 <= years[0] <= years[1] and fields["Confidence"] != "Unbounded", f"Window: {key}")
            sources = SOURCE_LINK.findall(fields["Source"])
            require(sources and not SOURCE_LINK.sub("", fields["Source"]).strip(" ·,;"), f"Invalid source: {key}")
            prerequisites = [] if fields["Requires"] == "—" else fields["Requires"].split(", ")
            require(len(set(prerequisites)) == len(prerequisites), f"Duplicate requirement: {key}")
            records[key] = dict(fields, key=key, title=title, volume=volume, years=years,
                                prerequisites=prerequisites, sources=sources)
    graph = {key: row["prerequisites"] for key, row in records.items()}
    order = list(TopologicalSorter(graph).static_order())
    require(set(order) == set(records), "Unknown prerequisite in dependency graph")
    for key in order:
        years = records[key]["years"]
        if years:
            for pred in graph[key]:
                before = records[pred]["years"]
                require(before and before[0] <= years[0], f"Impossible early availability: {pred} -> {key}")
    return records


def read_milestones(records):
    raw = (CATALOG / "README.md").read_text()
    section = raw.split("## Milestones\n", 1)[1].split("\n\nThe first", 1)[0]
    rows = []
    for line in section.splitlines():
        if not line.startswith("| ") or line.startswith(("| Window", "| ---")):
            continue
        window, title, advance, keys = (field.strip() for field in line.strip("|").split("|"))
        ids = keys.split(", ")
        require(all(key in records for key in ids), f"Unknown milestone reference in {title}")
        rows.append((window, title, advance, ids))
    require(len(rows) > 0, "No milestones")
    return rows


if __name__ == "__main__":
    catalog = read_catalog()
    milestones = read_milestones(catalog)
    print("Records by volume:", dict(Counter(row["volume"] for row in catalog.values())))
    print("Dependencies:", sum(len(row["prerequisites"]) for row in catalog.values()))
    print("Primary source URLs:", len({url for row in catalog.values() for _, url in row["sources"]}))
    print("Confidence:", dict(Counter(row["Confidence"] for row in catalog.values())))
    print("Milestones:", len(milestones))
