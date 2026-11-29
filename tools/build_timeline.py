"""Build the standalone v2 atlas from the checked Markdown and the v1 guide."""
from collections import defaultdict
from html import escape
from itertools import groupby
from pathlib import Path
import sys

from critical_paths import attach
from component_audit import audit_panel, read_audit, ref
from timeline_data import ROOT, VOLUMES, read_catalog, read_milestones

HERE = Path(__file__).resolve().parent
OUTPUT = ROOT / "unlock-timeline-v2.html"
MILESTONE_BRANCHES = {"F01", "H01", "F12", "F19", "H23", "P11", "F21", "P12", "H24"}


def links(items):
    return " · ".join(f'<a href="{escape(url, quote=True)}">{escape(label)}</a>' for label, url in items)


def dependencies(keys, records):
    return " ".join(f'<a class="ref" href="#{key}" title="{escape(records[key]["title"], quote=True)}">{key}</a>'
                    for key in keys)


def render_milestones(rows, records):
    return "".join(
        f'<li><div class="atlas-date">{escape(window)}</div><div><h3>{escape(title)}</h3>'
        f'<p>{escape(advance)}</p><div class="refs">{dependencies(keys, records)}</div></div></li>'
        for window, title, advance, keys in rows
    )


def opening_decade(row):
    return row["years"][0] // 10 * 10 if row["years"] else 9999


def chronological_groups(records):
    ordered = sorted(records.values(), key=lambda r: (opening_decade(r), r["years"] or (), r["key"]))
    for decade, items in groupby(ordered, key=opening_decade):
        yield decade, list(items)


def render_branch(row, audit):
    key = row["key"]
    year = row["years"][0] if row["years"] else ""
    years = escape(row["Window"])
    components = audit.by_parent[key]
    branch_detail = ""
    if components:
        links = "".join(f'<li>{ref(cid, audit)}<small class="component-time" data-clearance-key="{cid}">Reference clearance · {audit.clearance[cid]}</small></li>' for cid in components)
        branch_detail = f'<ul class="component-branches" aria-label="Component checks for {key}">{links}</ul>'
    priority = ' data-milestone="true"' if key in MILESTONE_BRANCHES else ""
    return (f'<li class="wishbone-branch" data-volume="{row["volume"]}" data-year="{year}"{priority}>'
            '<span class="wishbone-connector" aria-hidden="true"></span>'
            '<span class="wishbone-pin" aria-hidden="true"></span>'
            f'<a class="wishbone-link" id="branch-{key}" href="#{key}">'
            f'<span class="wishbone-name">{escape(row["title"])}</span>'
            f'<span class="wishbone-meta"><span class="wishbone-code">{key}</span>'
            f'<span class="wishbone-start">{year or "Undated"}</span>'
            f'<span class="wishbone-window">{years}</span></span></a>{branch_detail}</li>')


def render_wishbone(records, audit):
    chunks = []
    if not MILESTONE_BRANCHES <= records.keys():
        raise ValueError("Unknown milestone branch")
    for decade, rows in chronological_groups(records):
        branches = "".join(render_branch(row, audit) for row in rows)
        if decade == 9999:
            chunks.append('<section class="wishbone-era wishbone-undated"><h4>Undated research</h4>'
                          '<p>These advances need evidence before a calendar window can be assigned.</p>'
                          f'<ol class="wishbone-boughs">{branches}</ol></section>')
        else:
            ticks = "".join(f'<i><span>{year}</span></i>' for year in (decade, decade + 5, decade + 10))
            chunks.append(f'<section class="wishbone-era" data-decade="{decade}">'
                          f'<h4>{decade}s <span>Opening years {decade}–{decade + 9}</span></h4>'
                          f'<div class="wishbone-chart"><div class="wishbone-rail" aria-hidden="true">{ticks}</div>'
                          f'<ol class="wishbone-boughs">{branches}</ol></div></section>')
    return "".join(chunks)


def render_record(row, records, audit):
    years = row["years"]
    if years:
        # All rugs use the same linear calendar axis, including the right endpoint.
        lo, hi = years
        scale = (f'<div class="time-rug" aria-hidden="true"><i style="left:{lo-2025}%;'
                 f'width:{hi-lo}%"></i></div>')
    else:
        scale = '<div class="open-end">Evidence needed to assign a date</div>'
    info = "".join(f'<dt>{label}</dt><dd>{escape(row[field])}</dd>' for label, field in (
        ("Evidence today", "Baseline"), ("Steps along the way", "Steps"),
        ("Pass condition", "Pass"), ("Why this window", "Timing")))
    deps = dependencies(row["prerequisites"], records) or "No prior catalog test"
    return (f'<article class="atlas-record" id="{row["key"]}" tabindex="-1" data-volume="{row["volume"]}">'
            f'<header><span class="record-code">{row["key"]} · {escape(row["Sector"])}</span>'
            f'<h5>{escape(row["title"])}</h5></header><div class="record-date">'
            f'<b>{escape(row["Window"])}</b>{scale}</div><p class="advance">{escape(row["Advance"])}</p>'
            f'<a class="wishbone-return" href="#branch-{row["key"]}">Back to timeline</a>'
            f'<dl class="record-research"><dt>Route and timing confidence</dt>'
            f'<dd>{row["Route"]} · {row["Confidence"]}</dd><dt>Requires</dt><dd>{deps}</dd>'
            f'{info}<dt>Baseline sources</dt><dd>{links(row["sources"])}</dd></dl>{audit_panel(row["key"], audit)}</article>')


def render_catalog(records, audit):
    chunks = []
    for decade, rows in chronological_groups(records):
        label = ("Undated" if decade == 9999 else f"{decade}s")
        summary = defaultdict(list)
        for row in rows:
            summary[row["volume"]].append(row)
        groups = []
        for volume in VOLUMES:
            if volume not in summary:
                continue
            names = ", ".join(r["title"][0].lower() + r["title"][1:] for r in summary[volume][:2])
            groups.append(f'<div class="era-volume" data-volume="{volume}"><b>{VOLUMES[volume]}</b>'
                          f'<span>{len(summary[volume])} advances</span><p>{escape(names)}.</p></div>')
        chunks.append(f'<div class="atlas-era"><h4 class="era-heading">{label}</h4>'
                      f'<div class="era-overview">{"".join(groups)}</div><div class="era-records">'
                      + "".join(render_record(row, records, audit) for row in rows) + '</div></div>')
    return "".join(chunks)


def replace_once(page, old, new):
    if page.count(old) != 1:
        raise ValueError(f"Expected one template anchor: {old[:60]}")
    return page.replace(old, new, 1)


def build():
    records = read_catalog()
    audit = read_audit(records)
    schedule = attach(records, audit)
    milestones = read_milestones(records)
    page = (ROOT / "index.html").read_text()
    body = (HERE / "timeline-section.html.in").read_text()
    for key, value in {
        "SCHEDULE": schedule, "COUNT": str(len(records)), "COMPONENT_COUNT": str(len(audit.components)), "MILESTONES": render_milestones(milestones, records),
        "WISHBONE": render_wishbone(records, audit), "CATALOG": render_catalog(records, audit),
        "LEGEND": "".join(f'<li data-volume="{v}">{name}</li>' for v, name in VOLUMES.items()),
        "OPTIONS": "".join(f'<option value="{v}">{name}</option>' for v, name in VOLUMES.items())
    }.items():
        body = replace_once(body, "{{" + key + "}}", value)
    for old, new in (
        ("<title>Escape Velocity · Outrun the Supernova</title>", "<title>Interstellar unlock timeline · Escape Velocity</title>"),
        ("</style>", (HERE / "timeline.css").read_text() + "\n" + (HERE / "wishbone.css").read_text() + (HERE / "schedule.css").read_text() + "\n</style>"),
        ('<a href="#urgency">Urgency</a>', '<a href="#atlas">Timeline</a><a href="#urgency">Urgency</a>'),
        ('<p class="eyebrow">Interstellar roadmap · November 2026</p>', '<p class="eyebrow">Escape Velocity · Research atlas / v2</p>'),
        ('<h1>Outrun the<br><span>supernova.</span></h1>', '<h1>Interstellar<br><span>unlock timeline.</span></h1>'),
        ('Build the capability for humans to travel to another star, stop there, and sustain a community without Earth. Then establish a second independent extrasolar settlement.',
         'The Sun will become a red giant and then a white dwarf. Our reason to start now is the time it takes to learn how to reach another star, stop there, and sustain a community across generations.'),
        ('class="cta" href="#urgency">Explore the timeline', 'class="cta" href="#atlas">Explore the timeline'),
        ('  <section id="urgency">', body + '\n  <section id="urgency">'),
        ('</body>', '<script>\n{\n' + (HERE / "wishbone.js").read_text() + "\n" +
                    (HERE / "timeline.js").read_text() + (HERE / "schedule.js").read_text() + '\n}\n</script>\n</body>'),
        ('Escape Velocity · Roadmap baseline, November 2026', 'Escape Velocity · Unlock timeline · 29 November 2026 · MIT-0'),
    ):
        page = replace_once(page, old, new)
    return page


if __name__ == "__main__":
    output = build()
    if "--check" in sys.argv:
        if not OUTPUT.exists() or OUTPUT.read_text() != output:
            raise SystemExit("Generated v2 differs from its sources")
        print("Verified generated v2 matches catalog and template")
    else:
        OUTPUT.write_text(output)
        print(OUTPUT.name)
