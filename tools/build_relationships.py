"""Build the portable innovation graph from the same records as the v2 timeline."""
from collections import defaultdict
from html import escape
import json
from pathlib import Path
import sys

from critical_paths import attach
from component_audit import audit_panel, read_audit
from timeline_data import CATALOG, ROOT, VOLUMES, read_catalog, require

HERE = Path(__file__).resolve().parent
OUTPUT = ROOT / "relationship-graph.html"


def read_relations(records):
    sources = {url for row in records.values() for _, url in row["sources"]}
    pairs = set()
    relations = json.loads((CATALOG / "relationships.json").read_text())
    for edge in relations:
        require(set(edge) == {"from", "to", "type", "note", "evidence"}, "Incomplete relationship")
        a, b = edge["from"], edge["to"]
        require(a in records and b in records and a != b, f"Unknown or repeated endpoint: {a}, {b}")
        kind = edge["type"]
        require(kind in {"influence", "alternative", "tradeoff"}, f"Unknown kind: {kind}")
        pair = (kind, a, b) if kind == "influence" else (kind, *sorted((a, b)))
        require(pair not in pairs, f"Duplicate relationship: {pair}")
        pairs.add(pair)
        require(edge["note"].strip() and edge["evidence"] and set(edge["evidence"]) <= sources,
                f"Explanation or register source missing: {a}, {b}")
    return relations


def simple_index(records, relations, audit):
    """Include navigable connections in browsers with scripting disabled."""
    children = defaultdict(list)
    for row in records.values():
        for pred in row["prerequisites"]:
            children[pred].append(row["key"])

    def link(key):
        return f'<a href="#{key}">{key} · {escape(records[key]["title"])}</a>'

    blocks = []
    for key, row in records.items():
        def linked(keys):
            return " · ".join(link(item) for item in keys) or "None recorded"
        related = []
        for edge in relations:
            if key not in (edge["from"], edge["to"]):
                continue
            origin = edge["from"] == key
            other = edge["to"] if origin else edge["from"]
            kind = edge["type"]
            if kind == "influence":
                kind = "Influences" if origin else "Influenced by"
            related.append(f'<li>{escape(kind.capitalize())} · {link(other)}. {escape(edge["note"])}</li>')
        blocks.append(f'<article id="{key}"><h3>{key} · {escape(row["title"])}</h3>'
                      f'<p>{escape(VOLUMES[row["volume"]])} · {escape(row["Sector"])}</p>'
                      f'<p>{escape(row["Advance"])}</p><p>Depends on · {linked(row["prerequisites"])}</p>'
                      f'<p>Unlocks · {linked(children[key])}</p>'
                      + (f'<p>Research hypotheses</p><ul>{"".join(related)}</ul>' if related else '') + audit_panel(key, audit) + '</article>')
    return "".join(blocks)


def build():
    records = read_catalog()
    relations = read_relations(records)
    audit = read_audit(records)
    schedule = attach(records, audit)
    payload = {"scheduleCards": audit.schedule, "volumes": VOLUMES, "records": list(records.values()), "relations": relations,
               "blockers": list(audit.components.values()), "reviews": audit.reviews,
               "sourceLabels": audit.citations}
    raw = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    page = (HERE / "relationship.html.in").read_text()
    replacements = {
        "SCHEDULE": schedule,
        "STYLE": (HERE / "relationship.css").read_text() + (HERE / "schedule.css").read_text(),
        "MAP_JS": (HERE / "relationship-map.js").read_text(),
        "APP_JS": (HERE / "schedule.js").read_text() + (HERE / "relationship.js").read_text(),
        "PAYLOAD": raw,
        "COUNT": str(len(records)),
        "PREREQUISITES": str(sum(len(row["prerequisites"]) for row in records.values())),
        "HYPOTHESES": str(len(relations)),
        "STATIC_INDEX": simple_index(records, relations, audit),
        "BLOCKERS": str(len(audit.components)),
    }
    for token, value in replacements.items():
        marker = "{{" + token + "}}"
        require(page.count(marker) == 1, f"Template anchor: {token}")
        page = page.replace(marker, value)
    return page


if __name__ == "__main__":
    page = build()
    if "--check" in sys.argv:
        require(OUTPUT.is_file() and OUTPUT.read_text() == page, "Graph differs from the checked register and templates")
        print("Verified standalone relationship graph matches its sources")
    else:
        OUTPUT.write_text(page)
        print(OUTPUT.name)
