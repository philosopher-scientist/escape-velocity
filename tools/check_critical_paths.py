"""Cross-check every outcome and funding counterfactual by expanding path lengths."""
from critical_paths import BASE_YEAR, PACKAGES, assess, model
from component_audit import read_audit
from timeline_data import read_catalog, require


def verify():
    records = read_catalog()
    checks, _, nodes = model(records, read_audit(records))
    trials = {k: {k} for k in checks}
    trials.update({k: set(ids.split()) for k, (ids, _) in PACKAGES.items()})
    trials["All component floors"] = set(checks)
    cases_checked = open_checked = 0
    for key, target in nodes.items():
        # Longest remaining serial work from each ancestor to the target.
        remaining = {key: 0}
        for k in reversed(nodes):
            if k in remaining:
                for p in nodes[k]["deps"]:
                    years = nodes[k].get("edgeLags", {}).get(p, nodes[k]["lag"])
                    remaining[p] = max(remaining.get(p, 0), years + remaining[k])
        if any(nodes[p]["floor"] is None for p in remaining):
            require(target["years"] is None and not target["gains"], f"Unbounded outcome gained a date: {key}")
            require(all(v is None for v in assess(nodes, key).values()), f"Unbounded float: {key}")
            open_checked += 1
            continue
        for case in range(3):
            contributions = sorted(((nodes[p]["floor"][case]+work, p, work) for p, work in remaining.items()), reverse=True)
            finish = contributions[0][0]
            require(finish == target["years"][case], f"Clearance mismatch: {key}")
            slack = {p: finish-work-nodes[p]["years"][case] for p, work in remaining.items()}
            require(min(slack.values()) == 0 and assess(nodes,key,case) == slack, f"Float mismatch: {key}")
            for name, changed in trials.items():
                alternative = max((max(BASE_YEAR, value-work-5)+work if p in changed else value)
                                  for value, p, work in contributions)
                require(target["gains"].get(name, [0,0,0])[case] == finish-alternative, f"Funding sensitivity: {key} {name}")
                cases_checked += 1
    require("I25.7" not in assess(nodes,"I25") and "I25.7" in assess(nodes,"P12"), "Successor-cell scope")
    require("A14.2" not in assess(nodes,"F21.1") and "A14.2" in assess(nodes,"P12.2"), "Site survey ordering")
    require("P10.3" not in assess(nodes,"P10") and "P10.3" in assess(nodes,"P12.2"), "Cargo/crew scope")
    require(nodes["F02.2"]["lag"] >= 16, "Reference outer-region flight time")
    require(nodes["H23"].get("edgeLags",{}).get("H23.1") == 0 and nodes["H23"]["lag"] == 10, "Concurrent decade trial")
    print(f"Verified {len(nodes)} outcomes, {open_checked} open outcomes, and {cases_checked:,} dated funding comparisons.")


if __name__ == "__main__":
    verify()
