# Escape Velocity

**Outrun the Supernova** is a multigenerational research program to establish an independently survivable human community beyond the Solar System and ultimately replicate that capability in a second extrasolar system. The Sun will evolve through a red giant phase and become a white dwarf. The case for starting now rests on long engineering lead times and the benefits of building resilience along the way. [NASA Sun facts](https://science.nasa.gov/sun/facts/)

**[Explore the interactive unlock timeline](https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html).** The detail slider moves from eight milestones to the evidence behind 100 research advances. Each record gives the present baseline, proposed experiment, pass condition, dependencies and sources. For offline use, [download the standalone HTML](https://github.com/philosopher-scientist/escape-velocity/raw/refs/heads/main/unlock-timeline-v2.html) and open it in a browser.

The [original visual roadmap](https://philosopher-scientist.github.io/escape-velocity/) introduces the urgency, the travel-time arithmetic and the case for funding early experiments. Both [v1](index.html) and [v2](unlock-timeline-v2.html) work as single files.

| Path | What it contains |
| --- | --- |
| [Goal](GOAL.md) | The outcome and acceptance criteria for this first delivery |
| [Roadmap](roadmap/README.md) | The backward dependency chain, scenario timelines and decision gates |
| [Unlock register](roadmap/unlocks/README.md) | Milestones, timing methodology and five detailed research volumes |
| [Research](research/README.md) | Primary-source briefings on urgency, transport, settlement and targets |
| [Funding portfolio](program/portfolio.md) | What to study first, what evidence to buy and when to reallocate |
| [Repository map](program/repository-map.md) | Directory ownership, shared interfaces and candidate GitHub repository seams |

The v1 evidence baseline is **27 November 2026**. The v2 research review is dated **29 November 2026**. Dates are conditional on defined tests passing. The catalog leaves eight advances undated, including human settlement and replication.

## Reproduce the timeline

Edit the five Markdown registers and milestone table under `roadmap/unlocks/`. From the repository root, run these commands with Python 3.9 or later. They use the standard library.

```sh
python3 -B tools/timeline_data.py
python3 -B tools/build_timeline.py
python3 -B tools/build_timeline.py --check
```

## Licensing

The repository owner sets **MIT-0** as the standing license for first-party code, research text, data compilations and HTML in every current and future project in this repository, unless the owner explicitly specifies an exception. Record any exception in that project's directory. Linked publications and other third-party materials retain their respective terms. [MIT No Attribution license](LICENSE)
