# Repository map

The first delivery lives in one local tree. Each major research directory owns a different decision area and maps to a possible repository in a future GitHub organization. Directory names and candidate repository names are planning choices.

| Current owner path | Candidate repository | Public interface when it splits |
| --- | --- | --- |
| [Root roadmap](../roadmap/README.md) and [program](portfolio.md) | `escape-velocity-roadmap` | Goal, scenarios, interface definitions, release manifest, decision records and portable visual roadmap |
| [Urgency](../research/01-urgency/README.md) | `stellar-risk` | Dated hazard records with event class, sample/candidate identifiers, coordinate frame, severity model and confidence |
| [Transport](../research/02-transport/README.md) | `interstellar-transport` | Mission envelopes with supported profile and velocity, launch and delivered mass, margins, braking and link assumptions |
| [Settlement](../research/03-settlement/README.md) | `habitat-systems` | Standalone human habitation evidence with imports, loss rates, exposure, inventory and test duration |
| [Local industry](../research/05-local-industry/README.md) | `local-industry` | Feedstock, power and production envelopes, qualified-parts evidence, fault recovery and critical external dependencies |
| [Destinations](../research/04-destinations/README.md) | `destination-recon` | Versioned target and route dossiers with distance epoch, observation provenance, uncertainties and qualification state |
| [Autonomous operations](../research/06-autonomous-operations/README.md) | `autonomous-operations` | Communication requirements, autonomy and fault-campaign results, data-return and checkpoint artifacts |

## Common records

- **Evidence.** Stable claim ID, owner, publication or dataset link, observed/model/proposal status, conditions, quantities and units, limitations, review date and gates affected.
- **Gate.** Stable gate ID, workstream owners, prerequisite IDs, required evidence, reviewer and outcome. Preserve open and failed outcomes.
- **Mission case.** Destination ID, observation epoch and reference frame, payload class, transported and delivered mass, speed profile, arrival mode, power and link margin, assumptions and input versions.
- **Release.** Versioned manifest of the evidence and model revisions used for a roadmap snapshot. Update the Markdown roadmap and portable HTML together when a baseline scenario or gate changes.

Agree on these record contracts in the root before external consumers depend on them. Split a component when independent maintainers can publish separately, its evidence interfaces are stable and the integration can pin a version or commit. Keep the cross-component gates and roadmap in the coordinating repository. A proposed repository boundary does not require duplicating documentation now.
