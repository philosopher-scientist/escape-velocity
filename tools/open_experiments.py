"""Build the prioritized experiment register from the modeled open component checks."""
from html import escape
import json
from urllib.parse import urlsplit

from timeline_data import ROOT, require

DIRECTORY = ROOT / "roadmap" / "schedule" / "experiments"
MILESTONES = {"P10": "heavy transport", "P11": "stellar science", "F21": "stopped seed",
              "P12": "first settlement", "H24": "second independent site"}
COLUMNS = (("experiment", "Experiment and pass condition"), ("team", "Who could run it"),
           ("start", "When the experiment can start"), ("basis", "Cost and duration basis"),
           ("date_rule", "When the original blocker can take a date"))
METHOD = (
    "Priority follows the decision a result could overturn on the reference route. A transport or habitat veto comes first, "
    "then a result that could prevent a lost voyage, then operational handoffs, replication and optional architectures. "
    "Checks in the same tier share priority. A later-tier rehearsal can start while a higher-tier experiment waits for hardware.",
    "Each range covers the proposed experiment in millions of constant 2026 US dollars and elapsed months from its stated start. "
    "A staff-year or FTE-year is one person working full time for a year. Parallel teams can spend several staff-years in one elapsed year. "
    "These are planning estimates. The cited awards and programs establish comparable work or team capability. Named teams are prospective. "
    "Real bids, access agreements, launch opportunities and facility schedules determine the executable price and date.",
    "Accepting an experiment can bound a model, date a next test, establish an interval after a real event, or retire a route. "
    "Each card states what additional evidence would support dating the original blocker. The 20 clearance dates stay open until that evidence exists."
)
SENSITIVITIES = (
    "For a 4.24-light-year destination, reducing both seed and crew cruise speeds from 0.05c to 0.04c (5% to 4% of light speed) adds 42.4 years across their two serial flights. A measured transport result can therefore alter the mission sequence by decades.",
    "If a fresh seed must launch from Earth after a failure, an immediate replacement at 0.05c needs at least 89.04 more years from dispatch for Earth to receive its first destination signal. A missing field that the existing seed can retransmit on request instead costs at least one 8.48-year Earth–site round trip from the request.",
    "Passenger departure waits for the latest of transport, site, health and authorization readiness. A five-year slip in one branch can add zero to five years if the route remains viable. An unbounded risk can rule out that habitat entirely."
)
def first_purchases(records):
    cargo, pregnancy = records["P10.1"], records["H16.1"]
    low, high = (cargo["cost"][i] + pregnancy["cost"][i] for i in (0, 1))
    return (f"Seek independent bids for the heavy-payload stopping comparison ({bounds(cargo)[0]}) and start access requests "
            "for all three life-stage evidence reviews in parallel. Hold the larger P10.2 measurement campaign until a candidate "
            "survives the comparison and a representative test article and measurement opportunity exist.",
            f"As a scale check against the roadmap’s illustrative $10M tranche, the full P10.1 and H16.1 packages together "
            f"span ${low:g}–{high:g}M before shared-cost adjustments. Their teams could work concurrently once inputs and data access "
            "are ready. Obtain separately priced scoping and replication phases before committing that tranche. The pregnancy review "
            "illustrates the budget trade and covers one of three independent health questions.")


PUBLIC_GRAPH = "https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html"
PUBLIC_TIMELINE = "https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html"


def read_register(nodes, checks):
    records = {}
    required = {"title", "cost", "months", "sources"} | {key for key, _ in COLUMNS}
    for name in ("transport", "continuity", "operations"):
        inputs = json.loads((DIRECTORY / (name + ".json")).read_text())
        require(not records.keys() & inputs.keys(), f"Repeated experiment in {name}")
        records.update(inputs)
    open_ids = {k for k in checks if nodes[k]["years"] is None}
    require(records.keys() == open_ids, f"Experiment coverage differs from open checks: {set(records) ^ open_ids}")
    groups = json.loads((DIRECTORY / "priorities.json").read_text())
    ranked = [k for group in groups for k in group["checks"]]
    require(set(ranked) == open_ids and len(ranked) == len(open_ids), "Rank every open check exactly once")
    # Follow the same route as the clearance model. A parent or cross-sector tag alone supplies no precedence.
    downstream = {k: set() for k in nodes}
    for key in reversed(nodes):
        if key in MILESTONES:
            downstream[key].add(key)
        for pred in nodes[key]["deps"]:
            downstream[pred].update(downstream[key])
    for tier, group in enumerate(groups, 1):
        for k, impact in group["checks"].items():
            r = records[k]
            require(set(r) == required and all(r[f].strip() for f in required - {"cost", "months", "sources"}), f"Incomplete experiment {k}")
            for key, numeric in (("months", (int,)), ("cost", (int,float))):
                v = r[key]
                require(len(v) == 2 and all(type(x) in numeric for x in v) and 0 < v[0] <= v[1], f"Range {key}: {k}")
            require(r["sources"] and all(len(s) == 2 and s[0] and urlsplit(s[1]).scheme == "https" and urlsplit(s[1]).netloc for s in r["sources"]), f"Invalid source {k}")
            r.update(tier=tier, impact=impact, gate=nodes[k]["title"], outcomes=[g for g in MILESTONES if g in downstream[k]])
    return groups, {k: records[k] for k in ranked}


def bounds(row):
    lo, hi = row["cost"]
    start, end = row["months"]
    return f"${lo:g}–{hi:g}M", f"{start}–{end} months"


def outcome_text(row):
    return ", ".join(k + " " + MILESTONES[k] for k in row["outcomes"]) or "Optional architecture in this model"


def component_note(key, row):
    cost, elapsed = bounds(row)
    return (f'<p class="experiment-note"><strong>Priority {row["tier"]} experiment</strong><br>'
            f'<a href="#experiment-{key}">{escape(row["title"])}</a> · {cost} · {elapsed}</p>')


def register_html(groups, records):
    parts = ['<details id="open-experiments" class="schedule experiment-register">',
             f'<summary class="schedule-title">Experiments for the {len(records)} open blockers</summary>',
             '<p>Choose an experiment to see the test, candidate teams, price, elapsed time and the result needed to date the mission decision.</p>',
             '<details><summary>What to fund first</summary>', *(f'<p>{escape(p)}</p>' for p in first_purchases(records)), '</details>',
             '<details><summary>How to interpret priorities, costs and dates</summary>',
             *(f'<p>{escape(p)}</p>' for p in METHOD), '<h3>What could change the calendar</h3>',
             *(f'<p>{escape(p)}</p>' for p in SENSITIVITIES),
             '<p>Travel examples assume constant cruise speed and instantaneous acceleration and braking.</p></details>']
    for tier, group in enumerate(groups, 1):
        parts.extend([f'<h3>Priority {tier} · {escape(group["name"])}</h3>', f'<p>{escape(group["reason"])}</p>'])
        for k in group["checks"]:
            r = records[k]
            cost, duration = bounds(r)
            parts.extend([f'<details class="experiment" id="experiment-{k}"><summary><span>{k} · {escape(r["title"])}</span> '
                          f'<small>{cost} · {duration}</small></summary>', f'<p>{escape(r["impact"])}</p>',
                          f'<p><strong>Mission decisions affected</strong><br>{escape(outcome_text(r))}</p>'])
            for field, label in COLUMNS:
                parts.append(f'<p><strong>{label}</strong><br>{escape(r[field])}</p>')
            sources = " · ".join(f'<a href="{escape(url,quote=True)}">{escape(name)}</a>' for name, url in r["sources"])
            parts.extend([f'<p>{sources}</p><p><a class="audit-ref" data-key="{k}" href="#{k}">Open blocker {k} · {escape(r["gate"])}</a></p>', '</details>'])
    return "".join(parts) + '</details>'


def register_markdown(groups, records):
    parts = ["# Experiments for the open mission blockers", "",
             "The 20 proposals below identify the first evidence worth buying for each open component. "
             "Each result has a named decision, a candidate operator and independent review, a cost range, a duration, and a rule for updating the mission schedule.", "",
             f"[Portable timeline]({PUBLIC_TIMELINE}#open-experiments) · [Portable graph]({PUBLIC_GRAPH}#open-experiments) · [Schedule model](../README.md)", "",
             "## What to fund first", "", "\n\n".join(first_purchases(records)), "",
             "## Research priorities", "", METHOD[0], "", "| Priority | Blocker and proposed experiment | 2026 USD | Elapsed | Affected milestones |",
             "| ---: | --- | ---: | ---: | --- |"]
    for k, r in records.items():
        cost, duration = bounds(r)
        parts.append(f"| {r['tier']} | [{k} · {r['title']}](#experiment-{k.lower().replace('.','-')}) | {cost} | {duration} | {', '.join(r['outcomes']) or 'Option only'} |")
    parts.extend(["", "## Budget and time basis", "", METHOD[1], "", METHOD[2], "",
                  "Historical award amounts retain the currency and year of the citation. The proposed ranges use separately estimated scope and effort at 2026 prices. "
                  "Full flight vehicles, extended clinical observation and new facilities need their own estimates unless expressly included. Shared people, testbeds, data rights and vehicle hardware require a single cost owner before packages are combined. [GAO cost-estimate guide](https://www.gao.gov/products/gao-20-195g)", "",
                  "## How large could the decision be?", "", *["- " + t for t in SENSITIVITIES], "",
                  "These are conditional illustrations under instantaneous acceleration and braking. "
                  "The milestone column traces required inputs on the existing reference architecture. A count of reachable gates does not measure years saved. [Travel assumptions](../../README.md#serialized-scenario-for-proxima-centauri)", ""])
    for tier, group in enumerate(groups, 1):
        parts.extend([f"## Priority {tier} · {group['name']}", "", group["reason"], ""])
        for k in group["checks"]:
            r = records[k]
            cost, duration = bounds(r)
            parts.extend([f'<a id="experiment-{k.lower().replace(".", "-")}"></a>', f"### {k} · {r['title']}", "",
                          f"**{cost} · {duration}.** {r['impact']}", "",
                          f"**Original blocker.** {r['gate']}. **Affected decisions.** {outcome_text(r)}. [Explore the dependencies]({PUBLIC_GRAPH}#{k})", ""])
            for field, label in COLUMNS:
                parts.extend([f"**{label}.** {r[field]}", ""])
            parts.extend([" · ".join(f"[{name}]({url})" for name, url in r["sources"]), ""])
    return "\n".join(parts)
