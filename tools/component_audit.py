"""Load the provider-interface audit and render its standalone disclosures."""
from collections import defaultdict
from dataclasses import dataclass
from graphlib import TopologicalSorter
from html import escape
import json
import re
from urllib.parse import urlsplit

from timeline_data import ROOT, VOLUMES, require

AUDIT = ROOT / "roadmap" / "audit"


@dataclass
class Audit:
    reviews: dict
    components: dict
    by_parent: dict
    names: dict
    citations: dict
    schedule: dict = None
    clearance: dict = None


def read_audit(records):
    reviews, components = {}, {}
    by_parent = defaultdict(list)
    names = {key: row["title"] for key, row in records.items()}
    citations = {url: name for row in records.values() for name, url in row["sources"]}
    fields = {"id", "title", "parents", "applies", "failure", "handoff", "test", "requires", "sources"}
    for volume in VOLUMES:
        data = json.loads((AUDIT / f"{volume}.json").read_text())
        owned = {key for key, row in records.items() if row["volume"] == volume}
        require(set(data["reviews"]) == owned, f"Missing or extra parent reviews in {volume}")
        require(all(isinstance(v, str) and v.strip() for v in data["reviews"].values()), "Empty review")
        reviews.update(data["reviews"])
        citations.update(data.get("source_titles", {}))
        for item in data["blockers"]:
            key = item["id"]
            require(set(item) == fields and key not in names, f"Invalid or duplicate blocker {key}")
            require(all(isinstance(item[f], str) and item[f].strip()
                        for f in ("title", "applies", "failure", "handoff", "test")), f"Missing detail {key}")
            require(all(isinstance(item[f], list) and len(item[f]) == len(set(item[f]))
                        for f in ("parents", "requires", "sources")), f"Invalid list {key}")
            parents = item["parents"]
            require(parents and parents[0] in owned and set(parents) <= records.keys(), f"Parent mismatch {key}")
            require(re.fullmatch(re.escape(parents[0]) + r"\.[1-9][0-9]*", key), f"Invalid component ID {key}")
            require(item["sources"] and all(urlsplit(s).scheme == "https" and urlsplit(s).netloc
                    for s in item["sources"]), f"Missing primary source {key}")
            for parent in parents:
                by_parent[parent].append(key)
            components[key] = item
            names[key] = item["title"]
    requirements = {key: row["prerequisites"] for key, row in records.items()}
    for key, item in components.items():
        require(set(item["requires"]) <= names.keys(), f"Unknown prerequisite {key}")
        require(not set(item["parents"]).intersection(item["requires"]), f"Parent used as a prerequisite {key}")
        requirements[key] = item["requires"]
    tuple(TopologicalSorter(requirements).static_order())
    return Audit(reviews, components, by_parent, names, citations)


def ref(key, audit):
    return f'<a class="audit-ref" href="#{key}">{key} · {escape(audit.names[key])}</a>'


def cited(url, audit):
    label = audit.citations.get(url) or (urlsplit(url).netloc + " · " + urlsplit(url).path.rstrip("/").split("/")[-1])
    return f'<a href="{escape(url, quote=True)}">{escape(label)}</a>'


def audit_panel(key, audit):
    """A shared component has one full card and links from every applicable parent."""
    parts = []
    for cid in audit.by_parent[key]:
        item = audit.components[cid]
        if item["parents"][0] != key:
            parts.append(f'<p>Shared component · {ref(cid, audit)}</p>')
            continue
        info = "".join(f'<dt>{label}</dt><dd>{escape(item[field])}</dd>' for label, field in (
            ("When it applies", "applies"), ("What fails", "failure"), ("Likely provider and handoff", "handoff"),
            ("Acceptance test", "test")))
        parents = " · ".join(ref(i, audit) for i in item["parents"])
        prerequisites = " · ".join(ref(i, audit) for i in item["requires"]) or "No separate input gate recorded"
        sources = " · ".join(cited(url, audit) for url in item["sources"])
        parts.append(f'<details class="audit-component" id="{cid}"><summary>{cid} · {escape(item["title"])}</summary>'
                     f'<dl>{info}<dt>Interface prerequisites</dt><dd>{prerequisites}</dd>'
                     f'<dt>Applies to</dt><dd>{parents}</dd><dt>Evidence behind the proposal</dt><dd>{sources}</dd></dl>'
                     f'{audit.schedule[cid] if audit.schedule else ""}<p><a href="https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#{cid}">'
                     'Open this component in the relationship graph ↗</a></p></details>')
    count = len(parts)
    suffix = f' · {count} component checks' if count != 1 else ' · 1 component check'
    return (f'<details class="audit-panel"><summary>Provider audit{suffix}</summary>'
            f'<p>{escape(audit.reviews[key])}</p>{"".join(parts)}</details>')


def coverage_page(records, audit):
    graph = "https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#"
    parts = ["# Review ledger", "",
             f"Reviewed {len(records)} mission gates. The audit records {len(audit.components)} distinct component checks. "
             "A shared check uses the same ID wherever it applies. Parent links open the relationship graph.", ""]
    parts.extend(["| Workstream | Gates reviewed | Checks first recorded here |",
                  "| --- | ---: | ---: |"])
    for volume, label in VOLUMES.items():
        gate_count = sum(row["volume"] == volume for row in records.values())
        check_count = sum(records[c["parents"][0]]["volume"] == volume for c in audit.components.values())
        parts.append(f"| {label} | {gate_count} | {check_count} |")
    reused = sum(len(c["parents"]) > 1 for c in audit.components.values())
    parts.extend(["", f"{reused} checks apply to multiple gates. The counts above assign each check "
                  "to its first owner so that a reused interface is counted once.", ""])
    for volume, label in VOLUMES.items():
        group = [(key, row) for key, row in records.items() if row["volume"] == volume]
        parts.extend([f"## {label}", "", f"[Editable records]({volume}.json)", ""])
        for key, row in group:
            parts.extend([f"### [{key} · {row['title']}]({graph}{key})", "", audit.reviews[key], ""])
            for cid in audit.by_parent[key]:
                item = audit.components[cid]
                shared = f" · shared from {item['parents'][0]}" if item["parents"][0] != key else ""
                parts.append(f"- [{cid} · {item['title']}]({graph}{cid}){shared}")
            parts.append("")
    return "\n".join(parts).rstrip() + "\n"


if __name__ == "__main__":
    import sys
    from timeline_data import read_catalog

    catalog = read_catalog()
    audit = read_audit(catalog)
    path = AUDIT / "coverage.md"
    output = coverage_page(catalog, audit)
    if "--write" in sys.argv:
        path.write_text(output)
    else:
        require(path.is_file() and path.read_text() == output, "Regenerate the review ledger with --write")
    for volume in VOLUMES:
        gates = [key for key, row in catalog.items() if row["volume"] == volume]
        owned = sum(c["parents"][0] in gates for c in audit.components.values())
        print(f"{volume}: {len(gates)} reviewed gates, {owned} primary component checks")
    print(f"{len(audit.components)} unique component checks")
