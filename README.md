# Escape Velocity

**Outrun the Supernova** is a multigenerational research program to establish an independently survivable human community beyond the Solar System and ultimately replicate that capability in a second extrasolar system. The Sun will evolve through a red giant phase and become a white dwarf. The case for starting now rests on long engineering lead times and the benefits of building resilience along the way. [NASA Sun facts](https://science.nasa.gov/sun/facts/)

**[Explore the interactive unlock timeline](https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html#atlas).** The detail slider reveals more innovation names on the wishbone timeline. Select a name to open its evidence card. The fifth slider setting adds component checks under the gates that use them. Branches meet the spine at the opening year of each proposed demonstration window. Eight undated advances appear separately. A milestone summary connects the research to mission decisions. [Download the standalone timeline](https://github.com/philosopher-scientist/escape-velocity/raw/refs/heads/main/unlock-timeline-v2.html)

**[Explore the innovation relationship graph](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html).** Select any innovation to see its prerequisites, the later advances that need it and its connections to other workstreams. Select **Include component checks** to inspect the producing team, receiving operator, failure consequence and proposed acceptance test. The overview includes the register’s 234 gate prerequisite links and 30 research hypotheses about influences, trade-offs and alternatives. [Download the standalone graph](https://github.com/philosopher-scientist/escape-velocity/raw/refs/heads/main/relationship-graph.html)

**[Trace the critical paths](https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html#critical-paths).** Both portable views let you choose a mission outcome or component, compare three clearance scenarios, and see where earlier research changes the finish. Each component includes its proposed experiment and documented organizations. [Read the schedule and funding analysis](roadmap/schedule/README.md) · [All 251 clearance estimates](roadmap/schedule/clearance.md)

The [original visual roadmap](https://philosopher-scientist.github.io/escape-velocity/) introduces the urgency, the travel-time arithmetic and the case for funding early experiments. Each of the three HTML files works independently offline.

| Path | What it contains |
| --- | --- |
| [Goal](GOAL.md) | The outcome and acceptance criteria for this first delivery |
| [Roadmap](roadmap/README.md) | The backward dependency chain, scenario timelines and decision gates |
| [Bottom-up provider audit](roadmap/audit/README.md) | Mission blockers, make-or-buy assumptions, shared interfaces and a review ledger for every gate |
| [Unlock register](roadmap/unlocks/README.md) | Milestones, timing methodology and five detailed research volumes |
| [Research](research/README.md) | Primary-source briefings on urgency, transport, settlement and targets |
| [Funding portfolio](program/portfolio.md) | What to study first, what evidence to buy and when to reallocate |
| [Repository map](program/repository-map.md) | Directory ownership, shared interfaces and candidate GitHub repository seams |

The v1 evidence baseline is **27 November 2026**. The v2 research review is dated **29 November 2026**. Dates are conditional on defined tests passing. The catalog leaves eight advances undated, including human settlement and replication.

The 20 open component checks each have a proposed experiment, a prospective team, an estimated cost and duration, and the result needed to date the original blocker. [Ranked research register](roadmap/schedule/experiments/README.md) · [Explore the experiments offline or on the web](https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html#open-experiments)

## Reproduce the timeline and graph

Both views read the five Markdown registers under `roadmap/unlocks/`. The timeline also reads the milestone table. The graph derives its directed prerequisites from each record’s `Requires` field and reads proposed relationships and their evidence links from [relationships.json](roadmap/unlocks/relationships.json). From the repository root, run these commands with Python 3.9 or later. They use the standard library.

```sh
python3 -B tools/timeline_data.py
python3 -B tools/component_audit.py --write
python3 -B tools/critical_paths.py --write
python3 -B tools/check_critical_paths.py
python3 -B tools/build_timeline.py
python3 -B tools/build_timeline.py --check
python3 -B tools/build_relationships.py
python3 -B tools/build_relationships.py --check
```

## Licensing

The repository owner sets **MIT-0** as the standing license for first-party code, research text, data compilations and HTML in every current and future project in this repository, unless the owner explicitly specifies an exception. Record any exception in that project's directory. Linked publications and other third-party materials retain their respective terms. [MIT No Attribution license](LICENSE)
