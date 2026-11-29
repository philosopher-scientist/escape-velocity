"""Precedence-constrained clearance estimates for a declared mission architecture."""
from collections import Counter
from graphlib import TopologicalSorter
from html import escape
import json
from urllib.parse import urlsplit

from open_experiments import DIRECTORY as EXPERIMENT_DIR, bounds, component_note, read_register, register_html, register_markdown
from timeline_data import ROOT, VOLUMES, require

HERE = ROOT / "tools"
DATA = ROOT / "roadmap" / "schedule"
CASES = ("Early", "Reference", "Delayed")
OUTCOMES = ("F12", "F19", "I25", "H11", "H23", "F20", "P10", "P11", "F21", "P12", "H24")
# Reference solution credits serviceable external hardware, surface delivery, distributed
# receivers, surface refuges and a seed exported from the first settlement.
DETACHED = {
    "A02.3": "Atmospheric retrieval is optional. The reference route uses robotic ground truth before crew release.",
    "A14.2": "Actual-site acceptance follows stopped arrival. The parent A14 demonstration takes place on an analogue.",
    "I25.7": "Restarting a bounded founder cell does not require a successor. The reference settlement and seed exporter must demonstrate industrial renewal.",
    "P10.3": "Crew-burden requalification gates passenger release. Cargo qualification precedes it.",
    "F20.4": "The reference crew uses a local refuge. No ascent or orbital return is credited.",
}
# Interface and serial event links used in addition to the source register.
EXTRA = {
    "F21.1": ["F19", "A14", "A15", "A13", "I24", "I25.1"],
    "F21.2": ["F19.3"],
    "P10.1": ["A05", "P08"],
    "P10.2": ["F19"],
    "P10.3": ["F20"],
    "P11.1": ["F12", "A11", "P02", "P11.2"],
    "P12.1": ["A14.2"],
    "P12.2": ["F20", "F21", "H16", "H19", "H20", "H21", "H23", "I25", "P04", "P05", "P06", "P07", "P09"],
    "P12.3": ["P12.2"],
    "P12": ["I25.7"],
    "H24.2": ["P12", "I25.7"],
    "H24.1": ["H24.2"],
    "H23.1": ["I25"],
    "I22.2": ["I20.1", "I21.1"],
    "I24.6": ["I24.2", "I24.3", "I24.4", "I22.2", "I23.3"],
    "I25.7": ["I17.5", "P03.3"],
}
# Elapsed integrated qualification after the last required item arrives. A decade
# trial includes its replenishment audit, so duration runs after the other inputs.
EDGE_LAGS = {"H23": {"H23.1": 0}, "H23.1": {"I25": 10}}
GATE_LAGS = {"F09": 3, "F12": 2, "F19": 2, "F20": 2, "I25": 2, "H11": 2, "H23": 10}
PACKAGES = {
    "Flight environment and survival": ("F02.1 F02.2 A03.1 F03.1 F03.2", "Fund a shared route-exposure dataset and an independent qualification of a protected payload."),
    "Flyby payload and reception": ("F10.1 F10.2 F11.1 F12.1 F12.2 A09.1 A09.2 A10.1 A10.2", "Pair a civil flight demonstration with an independent receiver team. Release funds against reconstructed science."),
    "Landing and robotic startup": ("A13.1 A13.2 A14.1 F19.1 F19.2 F19.3 I24.2 I24.3 I24.4 I24.6", "Commission a blind cargo-to-worksite trial with realistic site uncertainties and a failed handling asset."),
    "Industrial restart and supply": ("I07.1 I07.2 I07.3 I10.3 I12.2 I25.3 I25.4 I25.5 I25.6 I25.7 P03.3 I17.5", "Pay for an independent factory restart after losing a supplier, including the parts, tools and rights needed to certify output."),
    "Habitat closure and crew recovery": ("H04.1 H04.2 H05.1 H05.2 H11.1 H11.2 H21.1 H21.2 H23.1 F20.1 F20.2 F20.3", "Share a long-duration facility. Withhold a service, measure reserve draw, and test recovery with the actual crew workload."),
    "Independent compute and navigation": ("A04.1 A04.2 A06.1 A06.2 A07.1 A07.2 A08.1 A08.2 A12.1 A12.2", "Share aged hardware, fault histories and independent replay exercises across navigation and robotic recovery teams."),
}
BASE_YEAR = 2027


def assemble(records, audit):
    checks, teams = {}, {}
    for volume in VOLUMES:
        data = json.loads((DATA / f"{volume}.json").read_text())
        expected = {k for k in audit.components if records[k.split(".")[0]]["volume"] == volume}
        require(set(data["checks"]) == expected, f"Incomplete schedule check coverage: {volume}")
        for slug, team in data["teams"].items():
            require(set(team) == {"org", "project", "year", "status", "url"} and team["status"] in {"active", "precedent"}
                    and 1900 <= team["year"] <= 2026 and urlsplit(team["url"]).scheme == "https"
                    and all(team[x].strip() for x in ("org", "project")), f"Invalid public attribution: {slug}")
            teams[f"{volume}/{slug}"] = team
        for k, c in data["checks"].items():
            require(set(c) == {"floor", "lag", "basis", "teams", "match", "research"}, f"Schedule fields: {k}")
            f = c["floor"]
            require(f is None or (len(f) == 3 and all(type(y) is int and y >= BASE_YEAR for y in f) and f == sorted(f)),
                    f"Invalid scenario years: {k}")
            require(type(c["lag"]) is int and c["lag"] >= 0 and c["basis"].strip() and c["research"].strip(), f"Missing rationale: {k}")
            require(c["match"] in {"related", "direct", "none"} and set(c["teams"]) <= data["teams"].keys()
                    and (c["match"] == "none" or c["teams"]), f"Attribution: {k}")
            require(len(set(c["teams"])) == len(c["teams"]), f"Duplicate source attribution: {k}")
            checks[k] = dict(c, teams=[f"{volume}/{s}" for s in c["teams"]])

    nodes = {}
    for k, c in checks.items():
        nodes[k] = dict(floor=c["floor"], lag=c["lag"], deps=list(audit.components[k]["requires"]))
    for k, r in records.items():
        primary = [c for c in checks if c.split(".")[0] == k and c not in DETACHED]
        years = r["years"]
        if years and primary:
            floor = [years[0]] * 3
        elif years:
            lo, hi = years
            floor = [lo, (lo + hi) // 2, hi]
        elif k in {"F22", "F23", "P10", "H16", "H24", "P12", "F21", "P11"}:
            # Independent full-system feasibility, in-space event or actual human evidence.
            floor = None
        else:
            raise ValueError(f"Missing gate schedule rule: {k}")
        nodes[k] = dict(floor=floor, lag=GATE_LAGS.get(k, 1 if years else 0), deps=list(r["prerequisites"]) + primary)
    for k, deps in EXTRA.items():
        nodes[k]["deps"] = sorted(set(nodes[k]["deps"]) | set(deps))
    for k, edges in EDGE_LAGS.items():
        require(set(edges) <= set(nodes[k]["deps"]), f"Unknown timed input for {k}")
        nodes[k]["edgeLags"] = edges
    for name, (ids, _) in PACKAGES.items():
        require(set(ids.split()) <= checks.keys(), f"Unknown funding candidate in {name}")
    order = tuple(TopologicalSorter({k: sorted(n["deps"]) for k, n in nodes.items()}).static_order())
    require(set(order) == nodes.keys(), "Unknown schedule predecessor")
    return checks, teams, {k: nodes[k] for k in order}


def finishes(nodes, shifted=()):
    """Re-evaluate every AND dependency, including parallel runners-up and unknowns."""
    out = {}
    for k, n in nodes.items():
        prev = [out[p] for p in n["deps"]]
        if n["floor"] is None or any(p is None for p in prev):
            out[k] = None
            continue
        floor = [max(BASE_YEAR, y - 5) for y in n["floor"]] if k in shifted else n["floor"]
        out[k] = [max([floor[i]] + [out[p][i] + n.get("edgeLags", {}).get(p, n["lag"]) for p in n["deps"]]) for i in range(3)]
    return out


def assess(nodes, goal, case=1):
    """Latest permissible evidence dates relative to a dated outcome."""
    dates = {k: n["years"] for k, n in nodes.items()}
    latest = {goal: dates[goal][case] if dates[goal] else None}
    for k in reversed(nodes):
        if k not in latest:
            continue
        for p in nodes[k]["deps"]:
            t = latest[k]
            limit = None if t is None else t - nodes[k].get("edgeLags", {}).get(p, nodes[k]["lag"])
            if p not in latest or (limit is not None and limit < latest[p]):
                latest[p] = limit
    return {k: None if t is None else t - dates[k][case] for k, t in latest.items()}


def model(records, audit):
    checks, teams, nodes = assemble(records, audit)
    baseline = finishes(nodes)
    for k, n in nodes.items():
        n["years"] = baseline[k]
        n["title"] = audit.names[k]
        n["gains"] = {}
    trials = {k: {k} for k in checks}
    trials.update({k: set(ids.split()) for k, (ids, _) in PACKAGES.items()})
    trials["All component floors"] = set(checks)
    for name, selection in trials.items():
        alt = finishes(nodes, selection)
        for k, years in baseline.items():
            if years and alt[k] != years:
                nodes[k]["gains"][name] = [a-b for a,b in zip(years, alt[k])]
    return checks, teams, nodes


def date_label(years):
    return " / ".join(str(x) for x in years) if years else "Open · no defensible calendar year"


def evidence_html(k, checks, teams, nodes):
    c, n = checks[k], nodes[k]
    evidence = []
    for slug in c["teams"]:
        t = teams[slug]
        status = "Documented activity" if t["status"] == "active" else "Historical precedent"
        evidence.append(f'<li><a href="{escape(t["url"], quote=True)}">{escape(t["org"])}</a> · {status}, {t["year"]}. {escape(t["project"])}</li>')
    match = {"direct": "Direct work on the stated component scope.", "related": "Related work on a narrower problem.",
             "none": "No publicly verified team for the full check in this review."}[c["match"]]
    if c["match"] != "none" and all(teams[s]["status"] == "precedent" for s in c["teams"]):
        match += " This review found historical evidence only."
    pred = ", ".join(f'<a class="audit-ref" href="#{p}">{p}</a>' for p in n["deps"]) or "Independent test start"
    lag_note = (". After " + ", ".join(f"{p}, allow {n} years" for p, n in n["edgeLags"].items())) if n.get("edgeLags") else ""
    return (f'<div class="clearance-card"><h4>Clearance and research leverage</h4><p class="schedule-role" data-schedule-role="{k}"></p>'
            f'<p><strong>Dependency-adjusted · early / reference / delayed</strong><br>{date_label(n["years"])}</p>'
            f'<p><strong>Standalone finish assumption</strong><br>{date_label(c["floor"])}. {escape(c["basis"])}</p>'
            f'<p><strong>Modeled inputs</strong><br>{pred}. Residual qualification after the last input · {c["lag"]} years{lag_note}.</p>'
            f'<p><strong>Public evidence · 29 November 2026</strong><br>{match}</p><ul>{"".join(evidence)}</ul>'
            f'<p><strong>Research to fund</strong><br>{escape(c["research"])}</p></div>')


def attach(records, audit):
    checks, teams, nodes = model(records, audit)
    groups, experiments = read_register(nodes, checks)
    audit.schedule = {k: evidence_html(k, checks, teams, nodes) for k in checks}
    for k, experiment in experiments.items():
        audit.schedule[k] += component_note(k, experiment)
    audit.clearance = {k: (str(n["years"][1]) if n["years"] else "Open") for k, n in nodes.items()}
    payload = dict(nodes=nodes, outcomes=OUTCOMES, packages={k: [s.split(), d] for k, (s,d) in PACKAGES.items()},
                   investments={k:c["research"] for k,c in checks.items()},
                   experiments={k: [row["title"], row["tier"], *bounds(row)] for k, row in experiments.items()})
    raw = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    section = (HERE / "schedule.html.in").read_text().replace("{{MODEL}}", raw)
    return section + register_html(groups, experiments)


if __name__ == "__main__":
    from component_audit import read_audit
    from timeline_data import read_catalog
    g = read_catalog()
    c, t, n = model(g, read_audit(g))
    import sys
    ledger = DATA / "clearance.md"
    lines = ["# Component clearance ledger", "",
             "Each date is an estimated acceptance year on the reference architecture. The three cases advance all assumptions together. An open entry has a research trigger on its linked card. The organization column describes the strongest match found and whether any listed project has documented current activity. The individual sources on the card identify its scope.", "",
             "[Method, critical paths and funding decisions](README.md)", ""]
    for volume, label in VOLUMES.items():
        lines.extend([f"## {label}", "", f"[Editable estimates and primary sources]({volume}.json)", "",
                      "| Component and evidence | Early | Reference | Delayed | Organization evidence |",
                      "| --- | ---: | ---: | ---: | --- |"])
        for k, check in c.items():
            if g[k.split(".")[0]]["volume"] != volume:
                continue
            active = [t[s]["org"] for s in check["teams"] if t[s]["status"] == "active"]
            history = [t[s]["org"] for s in check["teams"] if t[s]["status"] == "precedent"]
            orgs = (check["match"].capitalize() + " · " + ", ".join(dict.fromkeys(active))) if active else (
                "Precedent only · " + ", ".join(dict.fromkeys(history)) if history else "No verified team identified")
            url = "https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#" + k
            years = " | ".join(map(str, n[k]["years"] or ["Open"]*3))
            lines.append(f"| [{k} · {n[k]['title']}]({url}) | {years} | {orgs} |")
        lines.append("")
    output = "\n".join(lines)
    groups, experiments = read_register(n, c)
    experiment_ledger = EXPERIMENT_DIR / "README.md"
    experiment_output = register_markdown(groups, experiments)
    if "--write" in sys.argv:
        ledger.write_text(output)
        experiment_ledger.write_text(experiment_output)
    if "--check" in sys.argv:
        require(ledger.read_text() == output, "Regenerate the clearance ledger with --write")
        require(experiment_ledger.read_text() == experiment_output, "Regenerate the experiment register with --write")
    print(len(c), "component checks;", len(t), "source records;", len(n), "schedule nodes")
    print(Counter(row["match"] for row in c.values()))
    for k in OUTCOMES:
        slack = assess(n, k)
        print(k, date_label(n[k]["years"]), [s for s,v in slack.items() if v == 0],
              {a:b[1] for a,b in n[k]["gains"].items() if b[1]})
