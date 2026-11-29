# Review ledger

Reviewed 100 mission gates. The audit records 251 distinct component checks. A shared check uses the same ID wherever it applies. Parent links open the relationship graph.

| Workstream | Gates reviewed | Checks first recorded here |
| --- | ---: | ---: |
| Flight and capture | 23 | 45 |
| Industry and materials | 25 | 86 |
| Human continuity | 24 | 55 |
| Science and computation | 16 | 32 |
| Institutions and integration | 12 | 33 |

192 checks apply to multiple gates. The counts above assign each check to its first owner so that a reused interface is counted once.

## Flight and capture

[Editable records](flight.json)

### [F01 · Comparable transport and arrival budgets](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01)

Split common delivery definitions from end-to-end budget reproduction. A05 uses this interface to optimize uncertainty, while P01 and P03 price procurement or supplier cases.

- [F01.1 · Comparable delivered payload definition](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01.1)
- [F01.2 · Reproducible phase and reserve ledger](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01.2)
- [A05.1 · Independent robust feasibility-boundary reproduction](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05.1) · shared from A05

### [F02 · Route exposure measured beyond solar filtering](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02)

Split traceable sensor response from the field exposure product. A03 owns the inference for rare tails, and F03 owns actual protection design qualification.

- [F02.1 · Cross-calibrated environment measurements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02.1)
- [F02.2 · Local interstellar observation product](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02.2)
- [A03.1 · Decision-grade cumulative and rare route exposure](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A03.1) · shared from A03

### [F03 · Protection qualified for the actual cruise profile](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03)

Separate protection material characterization from integrated operation after damage. Reuse H09 crew dosimetry and A03 route exposure, which measure different quantities.

- [F03.1 · Profile-matched protection material response](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03.1)
- [F03.2 · Protected service after localized damage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03.2)
- [A03.1 · Decision-grade cumulative and rare route exposure](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A03.1) · shared from A03

### [F04 · Autonomous navigation without continuous Earth tracking](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04)

Separate acquisition and navigation sensor fusion from terminal guidance and independent interlocks. A07 owns clock and estimation evidence, while F04 makes the integrated flight decision.

- [F04.1 · Independent cruise navigation and degraded sensing](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.1)
- [F04.2 · Terminal navigation commit and hold](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.2)
- [A07.1 · Traceable clock stability and long-outage timing recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07.1) · shared from A07
- [A07.2 · Transition-safe celestial state estimator](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07.2) · shared from A07

### [F05 · Repairable heat rejection for long-service vehicles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05)

Separate nominal heat-rejection performance from isolation and replacement. Reuse the commissioning method with industrial heat rejection and habitat loops once the interfaces are shown compatible.

- [F05.1 · Installed heat rejection across the operating envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.1)
- [F05.2 · Isolate and replace a failed radiator section](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.2)
- [I23.1 · Qualify real heat-sink capacity at critical duty](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.1) · shared from I23

### [F06 · Assemble qualified vehicles across multiple launches](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06)

Separate interchangeable interfaces, launch-surviving acceptance, orbital assembly, and delivery logistics. I24 develops locally produced structure, while this gate must connect modules that have actually cleared launch and receiving checks.

- [F06.1 · Interchangeable service and structural interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.1)
- [F06.2 · Postlaunch module inspection and release](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.2)
- [F06.3 · Orbital assembly and configuration acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.3)
- [F06.4 · Launch staging and late-arrival continuity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.4)
- [F18.3 · External maintenance access and worksite recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.3) · shared from F18

### [F07 · Repeatable storage and transfer between vehicles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07)

Keep stable storage apart from transfers and inventory reconciliation. Shared fluid accounting can serve a depot customer or destination staging test, provided the fluid, duty cycle and measured loss bounds apply.

- [F07.1 · Space storage endurance with interruption accounting](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07.1)
- [F07.2 · Repeated measured handoff to independent vehicles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07.2)
- [F20.3 · Crew transit inventory and delayed replenishment rehearsal](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.3) · shared from F20

### [F08 · Integrated high-power electric cargo stage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F08)

Separate installed power/thermal accounting from a payload-carrying duty-cycle mission. P08 handles long cruise electrical continuity, which has different load, dormancy and repair conditions.

- [F05.1 · Installed heat rejection across the operating envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.1) · shared from F05
- [F08.1 · Cargo-stage installed power and thermal accounting](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F08.1)
- [F08.2 · Payload-carrying electric stage endurance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F08.2)

### [F09 · Faster, long-lived outer-system precursor](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F09)

Retain the precursor as an integrated flight gate. The distinct missing deliverable is a navigation-tagged transport data handoff that a successor team can use to tell location, range and timing from the raw science stream.

- [F02.1 · Cross-calibrated environment measurements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02.1) · shared from F02
- [F02.2 · Local interstellar observation product](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02.2) · shared from F02
- [F04.1 · Independent cruise navigation and degraded sensing](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.1) · shared from F04
- [F09.1 · Traceable encounter-tagged precursor records](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F09.1)
- [F18.1 · Essential services through lost contact and low power](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.1) · shared from F18
- [A11.2 · Receiving-site and command authority succession](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.2) · shared from A11

### [F10 · Scalable optical sail material and structure](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10)

Separate production yield and properties from deployment and durability qualification, because manufacturable material may still fail when integrated with a payload.

- [F10.1 · Large-area sail lot acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10.1)
- [F10.2 · Integrated sail deployment and retained function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10.2)

### [F11 · Externally driven sail and payload in one civil flight test](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F11)

Retain the vehicle flight gate. Separate the acceptance and independent safe-hold evidence that permits repeated civil trials from flight performance data collected after approval. Reuse F10 sail and F04 navigation test evidence.

- [F10.1 · Large-area sail lot acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10.1) · shared from F10
- [F10.2 · Integrated sail deployment and retained function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10.2) · shared from F10
- [F11.1 · Independently witnessed civil test release and hold](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F11.1)

### [F12 · Fast flyby that returns usable data](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12)

Separate encounter science from proof that the received data can be used. Reuse A10 selection, A09 link validation and A11 preservation, and distinguish this precursor from P11 first stellar receipt.

- [F03.1 · Profile-matched protection material response](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03.1) · shared from F03
- [F04.2 · Terminal navigation commit and hold](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.2) · shared from F04
- [F09.1 · Traceable encounter-tagged precursor records](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F09.1) · shared from F09
- [F11.1 · Independently witnessed civil test release and hold](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F11.1) · shared from F11
- [F12.1 · Fast-encounter observation package](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12.1)
- [F12.2 · Usable receiver reconstruction after flyby](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12.2)
- [A09.1 · Bound civil optical terminal and receiver availability](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09.1) · shared from A09
- [A09.2 · Independent reconstruction at representative weak-link limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09.2) · shared from A09
- [A10.1 · Guaranteed minimum science during a constrained encounter](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A10.1) · shared from A10
- [A10.2 · Audit scientific selection and unexpected observations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A10.2) · shared from A10

### [F13 · Photon-assisted braking with recoverable capture](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F13)

Split the measured braking mechanism from a verified bound state. Each can succeed without the other, and the option applies only to compatible light sails and host-star conditions.

- [F10.1 · Large-area sail lot acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10.1) · shared from F10
- [F10.2 · Integrated sail deployment and retained function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F10.2) · shared from F10
- [F13.1 · Measured stellar-photon braking mechanism](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F13.1)
- [F13.2 · Confirmed bound orbit after photon-assisted braking](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F13.2)

### [F14 · Environmental braking with a measured momentum budget](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F14)

Retain one optional viability gate. Add a distinct calibrated interaction evidence handoff to architecture review, without duplicating the parent's installed-system comparison.

- [F14.1 · Calibrated environmental-braking interaction record](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F14.1)

### [F15 · Sustained civil fusion with net useful system output](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F15)

Split usable system accounting from availability and maintenance. A positive measured operating cycle can coexist with a duty factor that is unacceptable for flight.

- [F15.1 · Full-boundary usable fusion energy measurement](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F15.1)
- [F15.2 · Repeated civil fusion duty and service record](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F15.2)

### [F16 · Flight payload advantage from a civil fusion system](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F16)

Split installed model and comparison from integrated demonstration. Keep the whole branch optional and use civil system numbers, without estimating a flight date from terrestrial fusion evidence alone.

- [F05.1 · Installed heat rejection across the operating envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.1) · shared from F05
- [F08.1 · Cargo-stage installed power and thermal accounting](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F08.1) · shared from F08
- [F08.2 · Payload-carrying electric stage endurance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F08.2) · shared from F08
- [F15.1 · Full-boundary usable fusion energy measurement](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F15.1) · shared from F15
- [F15.2 · Repeated civil fusion duty and service record](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F15.2) · shared from F15
- [F16.1 · Installed civil fusion transport comparison](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F16.1)
- [F16.2 · Independent evidence of civil fusion flight advantage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F16.2)

### [F17 · High-thrust deep-space comparison case](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F17)

Retain one optional stage comparison. Add independent reference-cycle and restart evidence as an input so that the parent trade can reuse depot and stage verification without treating them as actual authorization.

- [F07.1 · Space storage endurance with interruption accounting](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07.1) · shared from F07
- [F17.1 · Independently qualify reuse and restart assumptions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F17.1)

### [F18 · Long-endurance transport with recoverable loss of contact](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18)

Split survival after interruption, internal replacement and external service access. A11 owns ground succession and A06 computing recovery. External fixture, access and human exposure evidence is separate because onboard diagnostics and qualified spares cannot make an inaccessible task feasible.

- [F03.2 · Protected service after localized damage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03.2) · shared from F03
- [F05.2 · Isolate and replace a failed radiator section](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.2) · shared from F05
- [F09.1 · Traceable encounter-tagged precursor records](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F09.1) · shared from F09
- [F18.1 · Essential services through lost contact and low power](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.1)
- [F18.2 · Repair scarce and aged flight spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.2)
- [F18.3 · External maintenance access and worksite recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.3)
- [A04.1 · Demonstrate accelerated versus ordinary aging correspondence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.1) · shared from A04
- [A06.1 · Essential compute under coupled aging and radiation faults](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06.1) · shared from A06
- [A06.2 · Verified state recovery on a dissimilar compute spare](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06.2) · shared from A06
- [A08.2 · Compound-fault recovery within protected reserves](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.2) · shared from A08

### [F19 · Uncrewed capture and cargo commissioning precursor](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19)

Separate safe bound arrival from useful cargo commissioning. For mission options that require surface delivery, add separately qualified controlled descent, touchdown and landing-state release, before industry handles physical unloading.

- [F04.2 · Terminal navigation commit and hold](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.2) · shared from F04
- [F06.1 · Interchangeable service and structural interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.1) · shared from F06
- [F06.2 · Postlaunch module inspection and release](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.2) · shared from F06
- [F06.3 · Orbital assembly and configuration acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.3) · shared from F06
- [F07.2 · Repeated measured handoff to independent vehicles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07.2) · shared from F07
- [F13.2 · Confirmed bound orbit after photon-assisted braking](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F13.2) · shared from F13
- [F14.1 · Calibrated environmental-braking interaction record](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F14.1) · shared from F14
- [F16.1 · Installed civil fusion transport comparison](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F16.1) · shared from F16
- [F17.1 · Independently qualify reuse and restart assumptions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F17.1) · shared from F17
- [F18.1 · Essential services through lost contact and low power](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.1) · shared from F18
- [F19.1 · Safe uncrewed capture and fallback execution](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.1)
- [F19.2 · Cargo release and autonomous commissioning](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.2)
- [F19.3 · Controlled orbital-to-surface delivery and release](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.3)
- [A08.1 · Independent limits on autonomous decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.1) · shared from A08
- [A08.2 · Compound-fault recovery within protected reserves](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.2) · shared from A08
- [A13.1 · Reconcile a changing physical worksite across robots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13.1) · shared from A13
- [A13.2 · Distributed repair after loss of a robot or work channel](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13.2) · shared from A13
- [A14.1 · Qualify hazard-aware access and site mapping on analogs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.1) · shared from A14

### [F20 · Integrated crew transport precursor](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20)

Separate crewed operations, local refuge recovery and stocked logistics endurance. For missions that rely on returning crew from a surface to an orbital refuge, require a separate ascent, rendezvous and safe transfer demonstration. Reuse H-series health and refuge evidence within its tested scale.

- [F03.1 · Profile-matched protection material response](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03.1) · shared from F03
- [F03.2 · Protected service after localized damage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F03.2) · shared from F03
- [F06.4 · Launch staging and late-arrival continuity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.4) · shared from F06
- [F07.1 · Space storage endurance with interruption accounting](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07.1) · shared from F07
- [F07.2 · Repeated measured handoff to independent vehicles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F07.2) · shared from F07
- [F18.2 · Repair scarce and aged flight spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.2) · shared from F18
- [F18.3 · External maintenance access and worksite recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.3) · shared from F18
- [F20.1 · Crew flight work and health across a normal mission cycle](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.1)
- [F20.2 · Reachable refuge and mission recovery with crew onboard](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.2)
- [F20.3 · Crew transit inventory and delayed replenishment rehearsal](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.3)
- [F20.4 · Surface-to-orbit return and refuge transfer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.4)

### [F21 · Stopped extrasolar cargo with useful site operations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21)

Separate dispatch authorization, first useful stopped site operations, and evidence returned to Earth. A14 can qualify survey methods on analogs before dispatch. Actual destination ground truth follows stopped arrival or comes from a previous captured scout, and remains required before the population commitment.

- [F19.1 · Safe uncrewed capture and fallback execution](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.1) · shared from F19
- [F19.2 · Cargo release and autonomous commissioning](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.2) · shared from F19
- [F19.3 · Controlled orbital-to-surface delivery and release](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.3) · shared from F19
- [F20.4 · Surface-to-orbit return and refuge transfer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.4) · shared from F20
- [F21.1 · Remote dispatch readiness for stopped reconnaissance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.1)
- [F21.2 · First useful operations after stopped extrasolar arrival](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.2)
- [F21.3 · Independently recover arrival and site-status evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.3)
- [I24.1 · Accept delivered freight against a first-site critical path](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.1) · shared from I24
- [I24.2 · Offload and secure cargo without external support](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.2) · shared from I24
- [I24.6 · Integrate site utilities before first sustained production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.6) · shared from I24
- [I25.1 · Package, dispatch and trace critical supplies through shipping](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.1) · shared from I25
- [A02.2 · Orbit and irradiation constraints for candidate routes](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.2) · shared from A02
- [A11.1 · Semantically recover a science archive without the original software](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.1) · shared from A11
- [A14.1 · Qualify hazard-aware access and site mapping on analogs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.1) · shared from A14
- [A14.2 · Measure accessible resources and refuge at the actual site](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.2) · shared from A14
- [A15.2 · Verify environmental custody and stand-off decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.2) · shared from A15

### [F22 · Demonstrable antimatter advantage at transport scale](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F22)

Retain at parent level without a child. The HHU BASE team reported transport of 92 antiprotons. Independently reviewed installed-system energy and storage evidence could reopen the civil trade, but present particle-scale evidence creates no separately qualified mission interface. Continue baseline transport R&D on alternatives.


### [F23 · Spacetime transport with testable physical evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F23)

Retain at parent level without a child. Alcubierre's result is a theoretical metric with exotic matter and the Fuchs et al. result concerns constant sublight motion. A reproducible physical effect that changes the transport envelope would reopen the research gate. Current models give no separate procurement, vehicle or schedule interface to audit.


## Industry and materials

[Editable records](industry.json)

### [I01 · Map recoverable feedstock reserves](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I01)

Split sampling validity from a decision-grade recoverable reserve. A detected deposit earns screening credit. A14 independently checks site access and operating costs.

- [I01.1 · Characterize representative local feed samples](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I01.1)
- [I01.2 · Bound recoverable reserves and operating cost](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I01.2)
- [A14.1 · Qualify hazard-aware access and site mapping on analogs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.1) · shared from A14

### [I02 · Excavate and haul feedstock through wear cycles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02)

Split digging, haulage, buffered refinery feed, and mobile equipment service. I24 owns landed freight offload and first-site startup. These use the same receiving and vehicle interfaces where qualified.

- [I02.1 · Operate an excavator in representative conditions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.1)
- [I02.2 · Haul local material to the receiving station](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.2)
- [I02.3 · Discharge bulk lots into a measured buffer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.3)
- [I02.4 · Repair mobile excavation and hauling equipment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.4)
- [I24.3 · Move bulky modules from arrival point to worksite](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.3) · shared from I24

### [I03 · Sort and enrich mixed mineral feed](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03)

Split feed preparation, grade separation and residues. The first is shared with downstream ceramic and metal work. A passing concentrate still leaves independent tailings and rejection obligations.

- [I02.3 · Discharge bulk lots into a measured buffer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.3) · shared from I02
- [I03.1 · Condition heterogeneous mineral feed](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.1)
- [I03.2 · Separate feed to a verified usable grade](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.2)
- [I03.3 · Manage tailings and reject streams](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.3)

### [I04 · Produce and bank water from dirty ice](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04)

Split recovering water from ice-bearing feed, making it usable for a specific customer, and preserving it in storage and transfer. H02 remains the separate habitat water balance.

- [I04.1 · Access ice-bearing solids and preserve volatiles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.1)
- [I04.2 · Release and capture a useful water stream](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.2)
- [I04.3 · Qualify separate water grades at custody transfer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.3)
- [I04.4 · Store and meter a usable water reserve](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.4)
- [I15.1 · Keep process water grade and drinking water separate](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.1) · shared from I15

### [I05 · Make and buffer oxygen from a local atmosphere](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05)

Split intake/conditioning from durable conversion. Share end-use buffer and custody qualification with I06. A site may choose either source or an independently qualified substitute.

- [I05.1 · Deliver stable conditioned atmospheric feed](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05.1)
- [I05.2 · Qualify duty-life atmospheric oxygen conversion](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05.2)
- [I05.3 · Accept, store and deliver end-use oxygen](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05.3)

### [I06 · Recover oxygen and metal intermediates from rock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06)

Split sustained mineral conversion, endurance/service of hot equipment, and downstream acceptance of the metallic coproduct. Low yields can retire a route without disqualifying other oxygen or metal sources.

- [I03.1 · Condition heterogeneous mineral feed](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.1) · shared from I03
- [I03.2 · Separate feed to a verified usable grade](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.2) · shared from I03
- [I03.3 · Manage tailings and reject streams](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.3) · shared from I03
- [I04.2 · Release and capture a useful water stream](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.2) · shared from I04
- [I05.3 · Accept, store and deliver end-use oxygen](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05.3) · shared from I05
- [I06.1 · Convert mineral feed at useful continuous output](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06.1)
- [I06.2 · Replace worn hot-process assemblies](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06.2)
- [I06.3 · Deliver traceable metal intermediates to refining](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06.3)
- [I08.3 · Replace refractory and ceramic process fixtures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.3) · shared from I08

### [I07 · Refine repeatable grades from local metals](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07)

Split impurity removal, alloy-grade chemistry and usable stock forms. Defect screening and traceable assays reuse I09. A metal product needs to meet the actual converter and fabricator interfaces.

- [I03.2 · Separate feed to a verified usable grade](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.2) · shared from I03
- [I06.3 · Deliver traceable metal intermediates to refining](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06.3) · shared from I06
- [I07.1 · Remove impurities to an agreed refining grade](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.1)
- [I07.2 · Control alloy grades and replacement additives](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.2)
- [I07.3 · Form refinery output into machine-ready stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.3)
- [I09.3 · Assay trace contaminants and certify material lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.3) · shared from I09
- [I10.1 · Prepare repeatable additive feedstock lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.1) · shared from I10
- [I14.1 · Return structural metal scrap to accepted grades](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14.1) · shared from I14
- [I16.1 · Certify device-grade precursor purity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.1) · shared from I16

### [I08 · Qualify structural ceramics and functional glass](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08)

Split load-bearing ceramics, insulating/electrical glass or fibres, and reusable ceramic process tooling. These are different buyers and specifications even with common mineral feed.

- [I03.1 · Condition heterogeneous mineral feed](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.1) · shared from I03
- [I06.2 · Replace worn hot-process assemblies](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06.2) · shared from I06
- [I08.1 · Qualify ceramic shelter and wear materials](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.1)
- [I08.2 · Qualify functional glass, insulation, or fibres](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.2)
- [I08.3 · Replace refractory and ceramic process fixtures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.3)
- [I09.4 · Detect internal flaws before critical installation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.4) · shared from I09
- [I16.3 · Replenish electronic conductors, insulators and carriers](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.3) · shared from I16
- [I24.5 · Assemble, inspect and replace a useful structure or service bay](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.5) · shared from I24

### [I09 · Maintain local traceable metrology](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09)

Split protected references and drift recovery, dimensional inspection, chemistry/purity assays, and internal flaw detection. These evidence interfaces can serve multiple production families and are separate from producer-controlled process settings.

- [I09.1 · Preserve independent calibration references](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.1)
- [I09.2 · Measure critical geometry independently of production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.2)
- [I09.3 · Assay trace contaminants and certify material lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.3)
- [I09.4 · Detect internal flaws before critical installation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.4)
- [I18.4 · Measure functional device yield before system use](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.4) · shared from I18
- [I24.5 · Assemble, inspect and replace a useful structure or service bay](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.5) · shared from I24
- [I25.6 · Maintain the tooling and references that release replacements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.6) · shared from I25

### [I10 · Qualify additive metal parts made with local stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10)

Split machine-ready stock, stable production, post-process and installed acceptance. Reuse I09 flaw detection and I11 finishing when appropriate. An orbital print alone is an early demonstration.

- [I07.3 · Form refinery output into machine-ready stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.3) · shared from I07
- [I09.2 · Measure critical geometry independently of production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.2) · shared from I09
- [I09.4 · Detect internal flaws before critical installation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.4) · shared from I09
- [I10.1 · Prepare repeatable additive feedstock lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.1)
- [I10.2 · Sustain additive throughput under site constraints](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.2)
- [I10.3 · Post-process, inspect and install additive spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.3)
- [I11.2 · Replenish cutters and wear-limited fixtures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.2) · shared from I11
- [I11.3 · Finish surfaces and fits at assembled tolerances](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.3) · shared from I11
- [I25.5 · Scale a repeatable line without hiding queue and reject costs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.5) · shared from I25

### [I11 · Finish parts to critical tolerances](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11)

Split machine/fixture availability, cutting tool replacement, and surface finishing. Reuse I09 independent measurement rather than requalifying the reference chain for each part.

- [I07.3 · Form refinery output into machine-ready stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.3) · shared from I07
- [I09.2 · Measure critical geometry independently of production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.2) · shared from I09
- [I10.3 · Post-process, inspect and install additive spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.3) · shared from I10
- [I11.1 · Keep machine geometry and fixtures available](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.1)
- [I11.2 · Replenish cutters and wear-limited fixtures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.2)
- [I11.3 · Finish surfaces and fits at assembled tolerances](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.3)
- [I25.5 · Scale a repeatable line without hiding queue and reject costs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.5) · shared from I25
- [I25.6 · Maintain the tooling and references that release replacements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.6) · shared from I25

### [I12 · Replace seals, bearings and dry-wear interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12)

Split seals, bearings and wear-surface lubrication. Some design families remove a consumable, so preserve explicitly qualified alternatives and negotiate service limits with equipment owners.

- [I02.4 · Repair mobile excavation and hauling equipment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.4) · shared from I02
- [I11.3 · Finish surfaces and fits at assembled tolerances](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.3) · shared from I11
- [I12.1 · Replace and reseal pressure and fluid joints](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.1)
- [I12.2 · Replace bearings and drive interfaces under load](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.2)
- [I12.3 · Secure compatible lubricants, coatings or dry interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.3)
- [I15.2 · Replace filters, reagents and cleaning consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.2) · shared from I15
- [I23.2 · Maintain serviceable thermal distribution interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.2) · shared from I23

### [I13 · Recycle segregated polymers into qualified stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I13)

Split sorting and qualifying reclaimed stock. Reuse I25 warehousing/quarantine and I09 assay where applicable. Declared material losses and refractory grades remain independent demand on fresh stocks.

- [I13.1 · Identify, segregate and quarantine polymer returns](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I13.1)
- [I13.2 · Reclaim repeatable polymer grades and qualify parts](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I13.2)

### [I14 · Reprocess industrial scrap without hidden fresh-material demand](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14)

Split structural metal reclamation and functional-material reclamation. Reuse I07 returning metal grade criteria and I25 inventory. An independent recovery route needs a balance of irrecoverables and fresh make-up.

- [I07.2 · Control alloy grades and replacement additives](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.2) · shared from I07
- [I10.1 · Prepare repeatable additive feedstock lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.1) · shared from I10
- [I14.1 · Return structural metal scrap to accepted grades](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14.1)
- [I14.2 · Reclaim a specified functional material](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14.2)

### [I15 · Maintain industrial process water and reagent stocks](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15)

Split segregated industrial water, specialty reagent continuity, and industrial gas/vacuum/controlled-environment utilities. Sharing a source with I04/I06 still requires application-grade acceptance and cross-contamination protection.

- [I04.3 · Qualify separate water grades at custody transfer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.3) · shared from I04
- [I04.4 · Store and meter a usable water reserve](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.4) · shared from I04
- [I09.3 · Assay trace contaminants and certify material lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.3) · shared from I09
- [I12.3 · Secure compatible lubricants, coatings or dry interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.3) · shared from I12
- [I15.1 · Keep process water grade and drinking water separate](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.1)
- [I15.2 · Replace filters, reagents and cleaning consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.2)
- [I15.3 · Sustain clean gases, vacuum and environmental process utilities](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.3)
- [I18.3 · Sustain the chosen controlled device process stages](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.3) · shared from I18
- [I25.4 · Cover real wear rates and long procurement gaps with spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.4) · shared from I25

### [I16 · Build a verified stock of electronics-grade inputs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16)

Separate independent electronics input gates: purity and growth of substrate, wafer quality, electrical/ceramic/passive grades, and upstream fab consumables. Imports can buy time but have separate long-storage and qualification limits.

- [I07.1 · Remove impurities to an agreed refining grade](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I07.1) · shared from I07
- [I08.2 · Qualify functional glass, insulation, or fibres](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.2) · shared from I08
- [I09.1 · Preserve independent calibration references](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.1) · shared from I09
- [I09.3 · Assay trace contaminants and certify material lots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.3) · shared from I09
- [I15.2 · Replace filters, reagents and cleaning consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.2) · shared from I15
- [I15.3 · Sustain clean gases, vacuum and environmental process utilities](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.3) · shared from I15
- [I16.1 · Certify device-grade precursor purity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.1)
- [I16.2 · Produce or replenish defect-controlled substrates](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.2)
- [I16.3 · Replenish electronic conductors, insulators and carriers](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.3)
- [I16.4 · Hold or reproduce line-critical fab consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.4)
- [I17.1 · Store and screen bare dies and packaged electronic spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.1) · shared from I17
- [I17.2 · Make or repair defensible circuit-board and interconnect stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.2) · shared from I17
- [I18.2 · Repeat acceptable pattern transfer and alignment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.2) · shared from I18
- [I25.3 · Preserve stock usability through long storage and transit](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.3) · shared from I25

### [I17 · Assemble and repair electronics from interchangeable modules](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17)

Separate qualified die storage, board and package production, passive/magnetic continuity, and repair/screening. Local board overhaul can operate with imported wafers or dies only for the validated stock horizon.

- [F18.2 · Repair scarce and aged flight spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.2) · shared from F18
- [I16.3 · Replenish electronic conductors, insulators and carriers](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.3) · shared from I16
- [I17.1 · Store and screen bare dies and packaged electronic spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.1)
- [I17.2 · Make or repair defensible circuit-board and interconnect stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.2)
- [I17.3 · Package and test devices under mission conditions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.3)
- [I17.4 · Replenish indispensable passives and power components](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.4)
- [I17.5 · Restore a critical board with verified firmware and diagnostics](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.5)
- [I18.1 · Select and qualify a minimal recoverable control workload](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.1) · shared from I18
- [I18.4 · Measure functional device yield before system use](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.4) · shared from I18
- [I19.3 · Qualify replacements for array drives and power electronics](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.3) · shared from I19
- [I25.2 · Locate, quarantine and issue warehouse inventory locally](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.2) · shared from I25
- [I25.3 · Preserve stock usability through long storage and transit](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.3) · shared from I25
- [A12.1 · Reproducible validation on replacement local hardware](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.1) · shared from A12

### [I18 · Reproduce essential control functions on a small device line](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18)

Split minimum functional architecture, pattern transfer, controlled process steps, process inspection and yield, and replacement toolchain. A minimal low-density device route remains optional where a different durable control approach passes the same workload and outage test.

- [I15.3 · Sustain clean gases, vacuum and environmental process utilities](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.3) · shared from I15
- [I16.1 · Certify device-grade precursor purity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.1) · shared from I16
- [I16.2 · Produce or replenish defect-controlled substrates](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.2) · shared from I16
- [I16.4 · Hold or reproduce line-critical fab consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.4) · shared from I16
- [I17.3 · Package and test devices under mission conditions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.3) · shared from I17
- [I18.1 · Select and qualify a minimal recoverable control workload](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.1)
- [I18.2 · Repeat acceptable pattern transfer and alignment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.2)
- [I18.3 · Sustain the chosen controlled device process stages](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.3)
- [I18.4 · Measure functional device yield before system use](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.4)
- [I18.5 · Restore fab tooling and renew its critical upstream inputs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.5)

### [I19 · Make solar collection field-repairable](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19)

Keep renewable collection distinct from firm supply, storage and grid distribution. Split resource/dust validation, durable deployable field and locally supported replacement path.

- [I19.1 · Measure the site solar and contamination envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.1)
- [I19.2 · Deploy, isolate and service a modular collection field](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.2)
- [I19.3 · Qualify replacements for array drives and power electronics](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.3)

### [I20 · Qualify continuously available surface power](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20)

Retain civil firm power as an alternative branch. Separate safe serviceable conversion/generation from alternate-source isolation and replacement logistics. Fuel or generator service life stays an explicit external dependency unless separately closed.

- [I20.1 · Deliver firm power at load through a darkness interval](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.1)
- [I20.2 · Keep independent survival service during generator isolation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.2)
- [I20.3 · Establish a durable replacement plan for firm generation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.3)
- [I21.2 · Bank energy for the longest qualified deficit](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21.2) · shared from I21

### [I21 · Store energy for a worst-case outage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21)

Split fast energy bridging, long-duration reserve and restart/repair after reserve aging. A single battery or storage technology need not satisfy both temporal roles.

- [I05.3 · Accept, store and deliver end-use oxygen](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05.3) · shared from I05
- [I14.2 · Reclaim a specified functional material](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14.2) · shared from I14
- [I21.1 · Bridge immediate interruption and start critical loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21.1)
- [I21.2 · Bank energy for the longest qualified deficit](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21.2)
- [I21.3 · Repair storage and restore its reserve inventory](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21.3)

### [I22 · Restart a fault-isolating microgrid](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I22)

Split grid standards/protection and black start with staggered connected loads. Reuse the storage test without assuming a particular primary generation source.

- [I17.4 · Replenish indispensable passives and power components](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.4) · shared from I17
- [I19.2 · Deploy, isolate and service a modular collection field](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.2) · shared from I19
- [I20.2 · Keep independent survival service during generator isolation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.2) · shared from I20
- [I21.1 · Bridge immediate interruption and start critical loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21.1) · shared from I21
- [I22.1 · Distribute and partition site power safely](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I22.1)
- [I22.2 · Black-start a dead grid with staged loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I22.2)
- [I24.6 · Integrate site utilities before first sustained production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.6) · shared from I24

### [I23 · Maintain heat rejection with a cooling train offline](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23)

Separate usable heat lift from available sink, leak/isolation logistics, and restoration under degraded operation. Share boundary and test data with F05/H08 when environment and duty agree.

- [F05.1 · Installed heat rejection across the operating envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.1) · shared from F05
- [F05.2 · Isolate and replace a failed radiator section](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.2) · shared from F05
- [I20.2 · Keep independent survival service during generator isolation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.2) · shared from I20
- [I23.1 · Qualify real heat-sink capacity at critical duty](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.1)
- [I23.2 · Maintain serviceable thermal distribution interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.2)
- [I23.3 · Restore heat service with a train offline](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.3)
- [I24.6 · Integrate site utilities before first sustained production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.6) · shared from I24

### [I24 · Assemble and repair useful structures from local materials](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24)

Split first delivered inventory, offload, local carriage, preproduction worksite, joints/assembly and sustained site utility integration. The F19 delivery-and-start test earns initial checkout credit. I24 then verifies site-level quality and useful output under combined duty. A13 controls the robot fleet.

- [F06.1 · Interchangeable service and structural interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.1) · shared from F06
- [F06.3 · Orbital assembly and configuration acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.3) · shared from F06
- [F19.2 · Cargo release and autonomous commissioning](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.2) · shared from F19
- [F21.2 · First useful operations after stopped extrasolar arrival](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.2) · shared from F21
- [I02.2 · Haul local material to the receiving station](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.2) · shared from I02
- [I02.3 · Discharge bulk lots into a measured buffer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.3) · shared from I02
- [I04.1 · Access ice-bearing solids and preserve volatiles](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.1) · shared from I04
- [I04.4 · Store and meter a usable water reserve](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.4) · shared from I04
- [I08.1 · Qualify ceramic shelter and wear materials](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.1) · shared from I08
- [I09.2 · Measure critical geometry independently of production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.2) · shared from I09
- [I09.4 · Detect internal flaws before critical installation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.4) · shared from I09
- [I10.3 · Post-process, inspect and install additive spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.3) · shared from I10
- [I12.1 · Replace and reseal pressure and fluid joints](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.1) · shared from I12
- [I19.2 · Deploy, isolate and service a modular collection field](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.2) · shared from I19
- [I22.1 · Distribute and partition site power safely](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I22.1) · shared from I22
- [I22.2 · Black-start a dead grid with staged loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I22.2) · shared from I22
- [I23.2 · Maintain serviceable thermal distribution interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.2) · shared from I23
- [I24.1 · Accept delivered freight against a first-site critical path](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.1)
- [I24.2 · Offload and secure cargo without external support](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.2)
- [I24.3 · Move bulky modules from arrival point to worksite](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.3)
- [I24.4 · Prepare a usable landing and production worksite](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.4)
- [I24.5 · Assemble, inspect and replace a useful structure or service bay](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.5)
- [I24.6 · Integrate site utilities before first sustained production](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.6)
- [I25.2 · Locate, quarantine and issue warehouse inventory locally](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.2) · shared from I25
- [I25.7 · Build and qualify a successor production cell](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.7) · shared from I25
- [A13.1 · Reconcile a changing physical worksite across robots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13.1) · shared from A13
- [A13.2 · Distributed repair after loss of a robot or work channel](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13.2) · shared from A13

### [I25 · Restore the factory that makes replacement parts](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25)

Needs independent freight/handoff, warehousing, spares, tooling and second-generation production evidence. I24 owns physical offload and first activation, P03 vendor loss, A12 software recovery and this parent closes the audited industrial response, scale and repeat-production obligation.

- [F18.2 · Repair scarce and aged flight spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.2) · shared from F18
- [I02.4 · Repair mobile excavation and hauling equipment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I02.4) · shared from I02
- [I06.2 · Replace worn hot-process assemblies](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I06.2) · shared from I06
- [I08.3 · Replace refractory and ceramic process fixtures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I08.3) · shared from I08
- [I09.1 · Preserve independent calibration references](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.1) · shared from I09
- [I10.2 · Sustain additive throughput under site constraints](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I10.2) · shared from I10
- [I11.1 · Keep machine geometry and fixtures available](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.1) · shared from I11
- [I11.2 · Replenish cutters and wear-limited fixtures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I11.2) · shared from I11
- [I12.2 · Replace bearings and drive interfaces under load](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.2) · shared from I12
- [I12.3 · Secure compatible lubricants, coatings or dry interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.3) · shared from I12
- [I13.1 · Identify, segregate and quarantine polymer returns](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I13.1) · shared from I13
- [I13.2 · Reclaim repeatable polymer grades and qualify parts](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I13.2) · shared from I13
- [I14.1 · Return structural metal scrap to accepted grades](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14.1) · shared from I14
- [I14.2 · Reclaim a specified functional material](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I14.2) · shared from I14
- [I15.2 · Replace filters, reagents and cleaning consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.2) · shared from I15
- [I16.4 · Hold or reproduce line-critical fab consumables](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I16.4) · shared from I16
- [I17.1 · Store and screen bare dies and packaged electronic spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.1) · shared from I17
- [I17.4 · Replenish indispensable passives and power components](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.4) · shared from I17
- [I17.5 · Restore a critical board with verified firmware and diagnostics](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.5) · shared from I17
- [I18.5 · Restore fab tooling and renew its critical upstream inputs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.5) · shared from I18
- [I19.3 · Qualify replacements for array drives and power electronics](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.3) · shared from I19
- [I20.3 · Establish a durable replacement plan for firm generation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.3) · shared from I20
- [I21.3 · Repair storage and restore its reserve inventory](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I21.3) · shared from I21
- [I23.3 · Restore heat service with a train offline](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.3) · shared from I23
- [I24.1 · Accept delivered freight against a first-site critical path](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.1) · shared from I24
- [I25.1 · Package, dispatch and trace critical supplies through shipping](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.1)
- [I25.2 · Locate, quarantine and issue warehouse inventory locally](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.2)
- [I25.3 · Preserve stock usability through long storage and transit](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.3)
- [I25.4 · Cover real wear rates and long procurement gaps with spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.4)
- [I25.5 · Scale a repeatable line without hiding queue and reject costs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.5)
- [I25.6 · Maintain the tooling and references that release replacements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.6)
- [I25.7 · Build and qualify a successor production cell](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.7)

## Human continuity

[Editable records](continuity.json)

### [H01 · Repairable breathable air loop](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H01)

Separate sensing, distribution, contaminant removal and makeup oxygen because each can independently fail acceptance. Keep adult exposure limits and whole-loop closure at the parent.

- [I05.3 · Accept, store and deliver end-use oxygen](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I05.3) · shared from I05
- [H01.1 · Calibrate and cross-check inhabited-air measurements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H01.1)
- [H01.2 · Maintain breathing air after a distribution break](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H01.2)
- [H01.3 · Maintain qualified carbon dioxide and trace-contaminant removal](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H01.3)
- [H01.4 · Restore oxygen supply and maintain independently accessible makeup](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H01.4)

### [H02 · Whole-habitat water balance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H02)

A high recovery fraction, recovery-train maintainability, a trustworthy potable release decision, and reliable delivery from an independent reserve are different results. Keep the 12-month whole-habitat ledger intact.

- [I04.3 · Qualify separate water grades at custody transfer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I04.3) · shared from I04
- [I15.1 · Keep process water grade and drinking water separate](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I15.1) · shared from I15
- [H02.1 · Detect and withhold off-spec water at occupied service points](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H02.1)
- [H02.2 · Deliver reserve water after a service outage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H02.2)
- [H02.3 · Restore water-processor output after component life expires](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H02.3)

### [H03 · Safe residual handling and materials recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H03)

Waste collection for a working habitat and release or storage of recovered residuals have different equipment, owners and consequences. The parent reconciles the complete material balance.

- [I13.1 · Identify, segregate and quarantine polymer returns](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I13.1) · shared from I13
- [H03.1 · Maintain sanitary collection when waste processing stops](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H03.1)
- [H03.2 · Release reusable residues and contain the rejects](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H03.2)

### [H04 · Stable nutrients across repeated growing seasons](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H04)

Treat limiting nutrient stocks and viable next-season planting stock as distinct inputs. Keeping this cycle internally balanced still requires the coupled seasonal test.

- [H04.1 · Qualify makeup nutrients and detect invisible sinks](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H04.1)
- [H04.2 · Retain viable next-season seed stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H04.2)

### [H05 · Complete food production and reserve strategy](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H05)

Split diet and menu suitability, lot release and storage recovery because delivery of edible mass can mask independent failures. Keep full-year production in the parent.

- [H04.2 · Retain viable next-season seed stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H04.2) · shared from H04
- [H05.1 · Meet usable diet requirements with the adopted food basket](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H05.1)
- [H05.2 · Validate food lot release and reserve preparation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H05.2)

### [H06 · Repairable everyday textiles and laundry](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H06)

Laundry throughput and hygienic water return are tested together because they are coupled. Replacement textile acceptance remains separate because effective laundering never proves an independent replacement supplier.

- [H06.1 · Launder and return reusable textile stocks safely](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H06.1)
- [H06.2 · Replace textile items to use-specific acceptance limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H06.2)

### [H07 · Modular shelter with maintainable barriers](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H07)

Split the pressure barrier evidence from accessible component-level egress. Flight escape and full route refuge operations remain H21 and contaminated reentry belongs to P09.

- [I12.1 · Replace and reseal pressure and fluid joints](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I12.1) · shared from I12
- [H07.1 · Inspect and restore segmented pressure barriers](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H07.1)
- [H07.2 · Qualify accessible escape interfaces within a module](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H07.2)
- [H08.2 · Control condensation and humidity in occupied volumes](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H08.2) · shared from H08

### [H08 · Redundant heat transport and rejection](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H08)

Site-level heat rejection is covered by I23. Keep occupied-side distribution and housing condensation behavior where they change the acceptability of a habitat despite sufficient aggregate heat capacity.

- [F05.1 · Installed heat rejection across the operating envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.1) · shared from F05
- [F05.2 · Isolate and replace a failed radiator section](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F05.2) · shared from F05
- [I23.1 · Qualify real heat-sink capacity at critical duty](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.1) · shared from I23
- [I23.3 · Restore heat service with a train offline](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I23.3) · shared from I23
- [H08.1 · Prioritize occupied-side cooling and heating after isolation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H08.1)
- [H08.2 · Control condensation and humidity in occupied volumes](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H08.2)

### [H09 · Measured radiation shelter performance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H09)

Separate trustworthy exposure measurements from a viable protection and occupancy strategy. Neither measurements nor adult protection establishes a lifetime health envelope.

- [H09.1 · Deliver trustworthy route and shelter exposure records](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H09.1)
- [H09.2 · Qualify a usable shelter exposure envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H09.2)

### [H10 · Sustained adult gravity evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H10)

Retain sustained adult evidence as an integrated review. Pull out route-specific hardware and occupant-tolerance evidence only for architectures using rotation.

- [H10.1 · Qualify occupant interfaces in a rotating habitat](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H10.1)

### [H11 · Integrated multi-year habitat operations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H11)

Keep the multi-year demonstration intact. Pull out the independent verification of input and reserve measurements and coupled faults so a calendar milestone cannot hide either.

- [F20.3 · Crew transit inventory and delayed replenishment rehearsal](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.3) · shared from F20
- [H11.1 · Reconcile multi-loop resource measurements independently](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H11.1)
- [H11.2 · Survive failures that propagate between life-support loops](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H11.2)

### [H12 · Earth-independent clinical operations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12)

Split emergency and longitudinal services, diagnostics, device maintenance, special-population clinical simulations, sanitation operations and private records. Keep joint performance during loss of immediate assistance at the parent.

- [I09.1 · Preserve independent calibration references](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I09.1) · shared from I09
- [H12.1 · Verify diagnostic results without timely outside review](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.1)
- [H12.2 · Maintain emergency stabilization with a reduced team](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.2)
- [H12.3 · Provide routine, chronic and rehabilitative care over time](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.3)
- [H12.4 · Keep clinic services available during a sanitation incident](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.4)
- [H12.5 · Restore confidential clinical records and consent](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.5)
- [H12.6 · Restore critical clinical devices and verify calibration](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.6)
- [H12.7 · Demonstrate maternal and pediatric service readiness in simulation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.7)
- [H14.3 · Sustain release and turnaround of reusable instruments](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H14.3) · shared from H14

### [H13 · Dental care during isolation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H13)

Retain the blinded dental simulator workflow. The independent gap is the ability to equip and sustain the oral-health service after a resource or staffing loss. Share inventories with H14.

- [H13.1 · Sustain local oral-health staffing and instrument stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H13.1)

### [H14 · Reliable medicine and clinical supply inventory](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H14)

Product quality on use day, supply coverage with agreed substitutes, and reusable clinical-device turnaround have distinct owners and failure effects. The parent checks them as one clinical inventory.

- [H13.1 · Sustain local oral-health staffing and instrument stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H13.1) · shared from H13
- [H14.1 · Release stored medicines against verified quality limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H14.1)
- [H14.2 · Maintain essential clinical stocks through supply loss](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H14.2)
- [H14.3 · Sustain release and turnaround of reusable instruments](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H14.3)

### [H15 · Accessible dependent care and assisted living](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H15)

Care workforce coverage, safe access and child safeguarding are different from clinician competence. Keep the ordinary plus emergency assisted-living demonstration as the integration test.

- [H07.2 · Qualify accessible escape interfaces within a module](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H07.2) · shared from H07
- [H12.3 · Provide routine, chronic and rehabilitative care over time](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.3) · shared from H12
- [H12.7 · Demonstrate maternal and pediatric service readiness in simulation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.7) · shared from H12
- [H15.1 · Staff dependent care through ordinary and surge loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H15.1)
- [H15.2 · Protect children and provide an independent access path](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H15.2)
- [H17.2 · Offer confidential behavioral support and bereavement care](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H17.2) · shared from H17
- [H18.2 · Continue accessible schooling during instructor or network loss](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H18.2) · shared from H18

### [H16 · Developmental safety in the intended habitat](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H16)

Life-stage evidence gaps can fail independently. Preserve separate pregnancy, childhood development and later-life judgments without deriving approval from adult performance or scheduling new human exposure.

- [H16.1 · Resolve pregnancy-specific habitat risks](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H16.1)
- [H16.2 · Resolve childhood and developmental exposure limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H16.2)
- [H16.3 · Resolve decades-long aging health and function limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H16.3)

### [H17 · Long-isolation behavioral support and conflict recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H17)

Keep conflict and coordinated work in the integration trial. Split voluntary confidential support and sleep/work-rest provisions because crew performance can look acceptable while either service is unavailable.

- [H17.1 · Keep dwell schedules, sleep and lighting compatible](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H17.1)
- [H17.2 · Offer confidential behavioral support and bereavement care](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H17.2)

### [H18 · Offline education and apprenticeship succession](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H18)

The practical credential and basic education services need separate acceptance. Reuse P07 for institutional preservation and handover of the archival package.

- [H18.1 · Authorize and renew practical critical-role qualifications](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H18.1)
- [H18.2 · Continue accessible schooling during instructor or network loss](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H18.2)

### [H19 · Demographic and skills continuity model](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H19)

Retain the coupled population, skills and care model as one test. Independently rerun correlated aging, migration and staffing perturbations and preserve sensitivity limits. Reuse the H20 protected-data test.

- [H15.1 · Staff dependent care through ordinary and surge loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H15.1) · shared from H15
- [H20.4 · Protect resident data used in forecasts and allocation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.4) · shared from H20

### [H20 · Local rights, governance and authority transfer](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20)

Distinguish enforceable remedies, temporary emergency authority and identity or records continuity. P05 owns jurisdiction between independent institutions rather than local adjudication.

- [H12.5 · Restore confidential clinical records and consent](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.5) · shared from H12
- [H15.2 · Protect children and provide an independent access path](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H15.2) · shared from H15
- [H20.1 · Provide local grievance, remedy and independent review](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.1)
- [H20.2 · Constrain and transfer emergency authority](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.2)
- [H20.3 · Preserve resident civil status through administration loss](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.3)
- [H20.4 · Protect resident data used in forecasts and allocation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.4)
- [P07.3 · Transfer cultural records with enforceable consent boundaries](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P07.3) · shared from P07

### [H21 · Local rescue and evacuation without Earth](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H21)

Separate protected route and access timing from independent refuge endurance and from response coordination. Keep the full-occupancy rescue gate and reuse operating component evidence.

- [H02.2 · Deliver reserve water after a service outage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H02.2) · shared from H02
- [H07.2 · Qualify accessible escape interfaces within a module](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H07.2) · shared from H07
- [H12.2 · Maintain emergency stabilization with a reduced team](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.2) · shared from H12
- [H21.1 · Prove full refuge load with shared support isolated](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H21.1)
- [H21.2 · Track and transfer occupants during loss of a route](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H21.2)
- [A14.2 · Measure accessible resources and refuge at the actual site](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.2) · shared from A14

### [H22 · Settlement boundary and planetary protection](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H22)

Separate site baselines and segregation evidence from release detection and response. Reuse A15 for interpretation of scientific observations and P05 for authority decisions.

- [I03.3 · Manage tailings and reject streams](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I03.3) · shared from I03
- [I24.4 · Prepare a usable landing and production worksite](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.4) · shared from I24
- [H22.1 · Establish site baseline and protected boundary inventory](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H22.1)
- [H22.2 · Detect and contain boundary failures during degraded operations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H22.2)
- [A15.1 · Independent interpretation of ambiguous indigenous signals](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.1) · shared from A15
- [A15.2 · Verify environmental custody and stand-off decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.2) · shared from A15
- [P05.2 · Empower environmental decisions without timely consent](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P05.2) · shared from P05

### [H23 · Decade-class continuity demonstrator](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H23)

Retain the decade-scale operating threshold. Pull out survival-critical depletion beyond the trial and demonstrable independent verification so a large stockpile cannot imply closure.

- [F20.1 · Crew flight work and health across a normal mission cycle](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.1) · shared from F20
- [H11.1 · Reconcile multi-loop resource measurements independently](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H11.1) · shared from H11
- [H14.2 · Maintain essential clinical stocks through supply loss](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H14.2) · shared from H14
- [H23.1 · Prove critical replenishment beyond demonstration stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H23.1)
- [P09.3 · Restore reserves spent during recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P09.3) · shared from P09

### [H24 · Independent human continuity across sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H24)

Reuse A16.2 for the physical outage rehearsal. Check actual installed and civic independence separately and retain observed succession within the outcome. Test export without weakening the origin only for a local seed launch.

- [H24.1 · Accept independent installed services and civil authority at both sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H24.1)
- [H24.2 · Prove exportable seed capacity while preserving origin recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H24.2)
- [A16.2 · Simultaneous independent-site recovery test](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.2) · shared from A16

## Science and computation

[Editable records](intelligence.json)

### [A01 · Infer joint stellar exposure at moving settlement sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A01)

Split the catalog and selection-function evidence from joint hazard inference. A16 reuses the astronomical correlations alongside institutional or supply dependence.

- [A01.1 · Calibrated stellar neighborhood selection function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A01.1)
- [A01.2 · Joint stellar exposure across moving candidate sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A01.2)
- [A16.1 · Audit the shared hazard and support inventory across sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.1) · shared from A16

### [A02 · Disentangle weak planet signals from stellar variability](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02)

Separate activity and instrument discrimination, orbit/irradiation confirmation, and atmosphere retrieval. A close-orbit result cannot warrant an atmosphere or suitability claim.

- [A02.1 · Separate weak signal from instrument and stellar variability](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.1)
- [A02.2 · Orbit and irradiation constraints for candidate routes](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.2)
- [A02.3 · Atmosphere retrieval against independent false cases](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.3)
- [A15.1 · Independent interpretation of ambiguous indigenous signals](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.1) · shared from A15

### [A03 · Bound rare interstellar dust loads along a chosen corridor](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A03)

Retain one inference gate over calibrated F02 measurements. Keep cumulative loading and rare loss distinct in its output and report unconstrained tails explicitly.

- [F02.1 · Cross-calibrated environment measurements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02.1) · shared from F02
- [F02.2 · Local interstellar observation product](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F02.2) · shared from F02
- [F09.1 · Traceable encounter-tagged precursor records](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F09.1) · shared from F09
- [A03.1 · Decision-grade cumulative and rare route exposure](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A03.1)

### [A04 · Validate lifetime inference under correlated failures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04)

Split empirical calibration of wear and failure mechanisms from independent prediction of correlated performance. A05 and A16 consume the uncertainty and correlation products.

- [A04.1 · Demonstrate accelerated versus ordinary aging correspondence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.1)
- [A04.2 · Validate correlated lifetime and recovery predictions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.2)
- [A16.1 · Audit the shared hazard and support inventory across sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.1) · shared from A16

### [A05 · Optimize an entire mission under competing uncertainties](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05)

Separate independently reproducible robust feasibility from the investment value of information. Both use F01 delivery definitions, with no duplicate mission definition.

- [F01.1 · Comparable delivered payload definition](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01.1) · shared from F01
- [F01.2 · Reproducible phase and reserve ledger](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01.2) · shared from F01
- [A01.2 · Joint stellar exposure across moving candidate sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A01.2) · shared from A01
- [A04.2 · Validate correlated lifetime and recovery predictions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.2) · shared from A04
- [A05.1 · Independent robust feasibility-boundary reproduction](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05.1)
- [A05.2 · Measure which next result could change investment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05.2)

### [A06 · Recover computation across radiation damage and aging](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06)

Split installed computing under cumulative faults from recovery of valid state on a different spare. A12 deals with qualification and rollback across hardware generations over a wider boundary.

- [I17.5 · Restore a critical board with verified firmware and diagnostics](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I17.5) · shared from I17
- [I18.1 · Select and qualify a minimal recoverable control workload](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I18.1) · shared from I18
- [A04.1 · Demonstrate accelerated versus ordinary aging correspondence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.1) · shared from A04
- [A06.1 · Essential compute under coupled aging and radiation faults](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06.1)
- [A06.2 · Verified state recovery on a dissimilar compute spare](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06.2)

### [A07 · Maintain a trustworthy local time and position estimate](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07)

Separate metrological time continuity from a trustworthy phase-specific estimate. F04 consumes these estimates for navigation decisions rather than duplicating clock comparison.

- [F04.1 · Independent cruise navigation and degraded sensing](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.1) · shared from F04
- [F04.2 · Terminal navigation commit and hold](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F04.2) · shared from F04
- [A07.1 · Traceable clock stability and long-outage timing recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07.1)
- [A07.2 · Transition-safe celestial state estimator](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07.2)

### [A08 · Bound safe recovery under unanticipated faults](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08)

Split an independent safety supervisor from recovery in compound faults with reserve depletion. Reuse the latter in F18, F19 and A13 with phase-specific evidence.

- [F18.1 · Essential services through lost contact and low power](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.1) · shared from F18
- [A06.1 · Essential compute under coupled aging and radiation faults](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06.1) · shared from A06
- [A08.1 · Independent limits on autonomous decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.1)
- [A08.2 · Compound-fault recovery within protected reserves](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.2)

### [A09 · Return a minimum science product within the photon budget](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09)

Split measured terminal and channel behavior from independent low-photon science reconstruction. A11 handles successor operations and P11 handles actual stellar receipt.

- [F12.2 · Usable receiver reconstruction after flyby](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12.2) · shared from F12
- [F21.3 · Independently recover arrival and site-status evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.3) · shared from F21
- [A07.1 · Traceable clock stability and long-outage timing recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07.1) · shared from A07
- [A07.2 · Transition-safe celestial state estimator](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A07.2) · shared from A07
- [A09.1 · Bound civil optical terminal and receiver availability](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09.1)
- [A09.2 · Independent reconstruction at representative weak-link limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09.2)

### [A10 · Select irreplaceable observations in a brief flyby](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A10)

Separate guaranteed primary coverage from discovery-selection bias and completeness. F12 is the flight validation that commits both evidence products to an encounter.

- [F12.1 · Fast-encounter observation package](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12.1) · shared from F12
- [A10.1 · Guaranteed minimum science during a constrained encounter](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A10.1)
- [A10.2 · Audit scientific selection and unexpected observations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A10.2)

### [A11 · Hand over a multi-decade link without losing meaning](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11)

Split semantic readability of old data from operational receiving authority, network disruption and instruction succession. P07 retains broader practical knowledge and governance.

- [F21.3 · Independently recover arrival and site-status evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.3) · shared from F21
- [A11.1 · Semantically recover a science archive without the original software](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.1)
- [A11.2 · Receiving-site and command authority succession](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.2)

### [A12 · Keep local software verifiable across hardware generations](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12)

Split rebuilding and verifying a release on replacement hardware from local recovery after a failed migration. Reuse A06 checkpoint integrity and A11 archive semantics.

- [I25.6 · Maintain the tooling and references that release replacements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.6) · shared from I25
- [A06.2 · Verified state recovery on a dissimilar compute spare](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A06.2) · shared from A06
- [A11.1 · Semantically recover a science archive without the original software](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.1) · shared from A11
- [A11.2 · Receiving-site and command authority succession](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.2) · shared from A11
- [A12.1 · Reproducible validation on replacement local hardware](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.1)
- [A12.2 · Local rollback that preserves a qualified mission function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.2)

### [A13 · Coordinate robotic construction through partial failures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13)

Split agreement about changing worksite state from a dissimilar team's physical recovery from failures under resource constraints. F06 manages orbital assembly acceptance, and I24 manages locally manufactured asset acceptance.

- [F06.3 · Orbital assembly and configuration acceptance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.3) · shared from F06
- [F18.3 · External maintenance access and worksite recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.3) · shared from F18
- [F19.2 · Cargo release and autonomous commissioning](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.2) · shared from F19
- [I24.2 · Offload and secure cargo without external support](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.2) · shared from I24
- [I24.3 · Move bulky modules from arrival point to worksite](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.3) · shared from I24
- [I24.5 · Assemble, inspect and replace a useful structure or service bay](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.5) · shared from I24
- [A08.1 · Independent limits on autonomous decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.1) · shared from A08
- [A08.2 · Compound-fault recovery within protected reserves](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A08.2) · shared from A08
- [A12.1 · Reproducible validation on replacement local hardware](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.1) · shared from A12
- [A12.2 · Local rollback that preserves a qualified mission function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.2) · shared from A12
- [A13.1 · Reconcile a changing physical worksite across robots](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13.1)
- [A13.2 · Distributed repair after loss of a robot or work channel](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A13.2)

### [A14 · Prove resource access before committing a population](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14)

Separate safe site/map qualification from local resource/refuge truth. Analog evidence can qualify the method before F21 dispatch, and actual destination ground truth can only precede that dispatch if a previous captured scout collected it. F21 postarrival or a prior scout supplies the actual target data before crew commitment.

- [F19.3 · Controlled orbital-to-surface delivery and release](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.3) · shared from F19
- [F21.1 · Remote dispatch readiness for stopped reconnaissance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.1) · shared from F21
- [F21.2 · First useful operations after stopped extrasolar arrival](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.2) · shared from F21
- [I01.1 · Characterize representative local feed samples](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I01.1) · shared from I01
- [I01.2 · Bound recoverable reserves and operating cost](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I01.2) · shared from I01
- [I19.1 · Measure the site solar and contamination envelope](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I19.1) · shared from I19
- [I24.4 · Prepare a usable landing and production worksite](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I24.4) · shared from I24
- [A02.2 · Orbit and irradiation constraints for candidate routes](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.2) · shared from A02
- [A14.1 · Qualify hazard-aware access and site mapping on analogs](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.1)
- [A14.2 · Measure accessible resources and refuge at the actual site](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.2)

### [A15 · Recognize when a destination must stay undisturbed](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15)

Split the interpretation of ambiguous evidence from contamination custody and fallback decisions. H22 and P05 use this evidence when deciding whether to constrain human or industrial activity.

- [F21.1 · Remote dispatch readiness for stopped reconnaissance](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.1) · shared from F21
- [A02.1 · Separate weak signal from instrument and stellar variability](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.1) · shared from A02
- [A02.3 · Atmosphere retrieval against independent false cases](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A02.3) · shared from A02
- [A15.1 · Independent interpretation of ambiguous indigenous signals](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.1)
- [A15.2 · Verify environmental custody and stand-off decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.2)

### [A16 · Measure common-mode risk across two independent settlements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16)

Split documented exposure and supply dependence from a paired fault exercise. A01 provides joint stellar exposure and A04 supplies correlated failure tools without duplicating those models.

- [A01.1 · Calibrated stellar neighborhood selection function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A01.1) · shared from A01
- [A01.2 · Joint stellar exposure across moving candidate sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A01.2) · shared from A01
- [A04.2 · Validate correlated lifetime and recovery predictions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.2) · shared from A04
- [A12.2 · Local rollback that preserves a qualified mission function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.2) · shared from A12
- [A16.1 · Audit the shared hazard and support inventory across sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.1)
- [A16.2 · Simultaneous independent-site recovery test](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.2)

## Institutions and integration

[Editable records](program.json)

### [P01 · Price a program with correlated technical and schedule failure](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P01)

Separate a reproducible cost and schedule basis from delayed funding and specific loss decisions. The parent still needs a joint envelope reviewed across alternatives.

- [F01.1 · Comparable delivered payload definition](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01.1) · shared from F01
- [F06.4 · Launch staging and late-arrival continuity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.4) · shared from F06
- [A05.2 · Measure which next result could change investment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05.2) · shared from A05
- [P01.1 · Reconcile the estimate to technical scope and supplier work](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P01.1)
- [P01.2 · Expose delayed commitments and correlated downside](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P01.2)

### [P02 · Keep long-lived mission obligations funded across sponsor loss](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P02)

Prove sponsor replacement can transfer operating authority, legally accessible assets and durable funding. Separate technical link migration and long-term archival meaning from institutional control.

- [A05.2 · Measure which next result could change investment](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05.2) · shared from A05
- [P02.1 · Transfer custody of committed assets and operating access](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P02.1)
- [P02.2 · Fund minimum services across a sponsor interruption](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P02.2)
- [P02.3 · Transfer accountable operating duty after a sponsor exits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P02.3)
- [P11.2 · Cover critical receiver windows after losing an observing facility](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P11.2) · shared from P11

### [P03 · Replace a vanished supplier without losing qualification](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03)

Lower-tier provenance, usable procurement rights, qualification of substitutes and defect handling need independent evidence. I25 owns manufacturing process recovery itself.

- [F06.1 · Interchangeable service and structural interfaces](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.1) · shared from F06
- [F06.4 · Launch staging and late-arrival continuity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F06.4) · shared from F06
- [F20.3 · Crew transit inventory and delayed replenishment rehearsal](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.3) · shared from F20
- [I20.3 · Establish a durable replacement plan for firm generation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.3) · shared from I20
- [I25.1 · Package, dispatch and trace critical supplies through shipping](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.1) · shared from I25
- [I25.4 · Cover real wear rates and long procurement gaps with spares](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.4) · shared from I25
- [A16.1 · Audit the shared hazard and support inventory across sites](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.1) · shared from A16
- [P03.1 · Trace concentrated lower-tier supply and test-equipment sources](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03.1)
- [P03.2 · Secure usable technical data and repair rights](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03.2)
- [P03.3 · Requalify a replacement after loss of the original provider](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03.3)
- [P03.4 · Trace a latent defect through installed stock and redesign](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03.4)

### [P04 · Transfer responsibility for losses beyond an insurer’s horizon](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P04)

Keep risk-bearing arrangements distinct from ordinary program cost. Separate terms and responsibility from demonstrable resources or cancellation under a correlated loss.

- [P01.2 · Expose delayed commitments and correlated downside](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P01.2) · shared from P01
- [P04.1 · Allocate residual loss when underwriting has limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P04.1)
- [P04.2 · Exercise recovery payments or an orderly service reduction](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P04.2)

### [P05 · Resolve jurisdiction and environmental decisions across light-years](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P05)

Separate applicable jurisdiction, emergency environmental decision capacity and authority succession across institutions. H20 owns residents' local remedies.

- [A15.2 · Verify environmental custody and stand-off decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A15.2) · shared from A15
- [P05.1 · Preassign jurisdiction and disagreement procedures](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P05.1)
- [P05.2 · Empower environmental decisions without timely consent](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P05.2)
- [P12.3 · Transfer operating and civic responsibility at occupancy](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P12.3) · shared from P12

### [P06 · Maintain essential local exchange during isolation and scarcity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P06)

Distinguish physical conservation, service allocation and meaningful review under scarcity. Ordinary exchange is conditional on the settlement's chosen institutions.

- [H20.2 · Constrain and transfer emergency authority](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.2) · shared from H20
- [H20.4 · Protect resident data used in forecasts and allocation](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H20.4) · shared from H20
- [P06.1 · Reconcile physical supply, labor and reserve commitments](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P06.1)
- [P06.2 · Preserve oversight of essential allocation during scarcity](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P06.2)
- [P06.3 · Complete essential local exchanges while disconnected](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P06.3)

### [P07 · Preserve practical knowledge through loss of an institution](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P07)

Distinguish institution custody, hands-on knowledge transfer and culturally sensitive access. A11 and A12 own technical archive semantics and software migration.

- [H18.1 · Authorize and renew practical critical-role qualifications](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H18.1) · shared from H18
- [A11.1 · Semantically recover a science archive without the original software](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.1) · shared from A11
- [A12.1 · Reproducible validation on replacement local hardware](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.1) · shared from A12
- [A12.2 · Local rollback that preserves a qualified mission function](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A12.2) · shared from A12
- [P02.3 · Transfer accountable operating duty after a sponsor exits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P02.3) · shared from P02
- [P03.2 · Secure usable technical data and repair rights](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03.2) · shared from P03
- [P07.1 · Assign independent custody, retention and access duties](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P07.1)
- [P07.2 · Reproduce practical work after the original institution closes](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P07.2)
- [P07.3 · Transfer cultural records with enforceable consent boundaries](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P07.3)

### [P08 · Keep power available throughout deep interstellar cruise](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P08)

Separate reserve and end-of-life availability from power distribution recovery. F05 owns radiator qualification. Site electrical restart and distribution remain at I22.

- [F08.1 · Cargo-stage installed power and thermal accounting](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F08.1) · shared from F08
- [F18.1 · Essential services through lost contact and low power](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F18.1) · shared from F18
- [I20.1 · Deliver firm power at load through a darkness interval](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I20.1) · shared from I20
- [A04.2 · Validate correlated lifetime and recovery predictions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A04.2) · shared from A04
- [P08.1 · Demonstrate end-of-life power under essential loads](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P08.1)
- [P08.2 · Recover navigation and habitat loads after a dark restart](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P08.2)

### [P09 · Restore habitability after fire, leaks or toxic release](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P09)

Separate initial isolation, independently verified reoccupation and replenishment of consumed safety reserves. Reuse H01 measurement and H07 boundary qualification.

- [F20.2 · Reachable refuge and mission recovery with crew onboard](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F20.2) · shared from F20
- [H01.1 · Calibrate and cross-check inhabited-air measurements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H01.1) · shared from H01
- [H07.1 · Inspect and restore segmented pressure barriers](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H07.1) · shared from H07
- [H12.4 · Keep clinic services available during a sanitation incident](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H12.4) · shared from H12
- [P03.4 · Trace a latent defect through installed stock and redesign](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P03.4) · shared from P03
- [P09.1 · Isolate an occupied-area incident while maintaining refuge](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P09.1)
- [P09.2 · Independently authorize reoccupation after an incident](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P09.2)
- [P09.3 · Restore reserves spent during recovery](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P09.3)

### [P10 · Qualify high-mass interstellar acceleration and stopping together](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P10)

Keep the end-to-end heavy-payload capture result integral. Separate comparable full-route margin and extrapolation evidence from the additional crew-specific load case. Alternative propulsion and braking routes do not become universal prerequisites.

- [F01.2 · Reproducible phase and reserve ledger](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F01.2) · shared from F01
- [F16.1 · Installed civil fusion transport comparison](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F16.1) · shared from F16
- [F16.2 · Independent evidence of civil fusion flight advantage](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F16.2) · shared from F16
- [F17.1 · Independently qualify reuse and restart assumptions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F17.1) · shared from F17
- [F19.1 · Safe uncrewed capture and fallback execution](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F19.1) · shared from F19
- [A03.1 · Decision-grade cumulative and rare route exposure](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A03.1) · shared from A03
- [A05.1 · Independent robust feasibility-boundary reproduction](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A05.1) · shared from A05
- [P10.1 · Close a full heavy-payload route with explicit terminal mass](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P10.1)
- [P10.2 · Validate heavy-transport scaling with independent precursor measurements](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P10.2)
- [P10.3 · Requalify installed transport margins at crew burden](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P10.3)

### [P11 · Receive science from a neighboring star](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P11)

Separate acceptance of actual returned data, licensed continuity of the observing window and reproduction of a useful scientific inference. Reuse A09, A10 and A11 for link, encounter selection and durable interpretation design.

- [F12.1 · Fast-encounter observation package](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12.1) · shared from F12
- [F12.2 · Usable receiver reconstruction after flyby](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F12.2) · shared from F12
- [F21.3 · Independently recover arrival and site-status evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#F21.3) · shared from F21
- [A09.1 · Bound civil optical terminal and receiver availability](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09.1) · shared from A09
- [A09.2 · Independent reconstruction at representative weak-link limits](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A09.2) · shared from A09
- [A10.1 · Guaranteed minimum science during a constrained encounter](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A10.1) · shared from A10
- [A11.2 · Receiving-site and command authority succession](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A11.2) · shared from A11
- [P02.1 · Transfer custody of committed assets and operating access](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P02.1) · shared from P02
- [P11.1 · Accept and validate actual stellar encounter science](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P11.1)
- [P11.2 · Cover critical receiver windows after losing an observing facility](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P11.2)
- [P11.3 · Reproduce a scientific inference and update seed decisions](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P11.3)

### [P12 · Commission a first independent extrasolar community](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P12)

Separate seed-readiness evidence, passenger commitment and authority transfer. F21 owns engineering commissioning. Use shared H11.1 and H23.1 acceptance to inform assessment on the actual extrasolar site with new operating evidence.

- [I25.7 · Build and qualify a successor production cell](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#I25.7) · shared from I25
- [H11.1 · Reconcile multi-loop resource measurements independently](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H11.1) · shared from H11
- [H23.1 · Prove critical replenishment beyond demonstration stock](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#H23.1) · shared from H23
- [A14.2 · Measure accessible resources and refuge at the actual site](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A14.2) · shared from A14
- [A16.2 · Simultaneous independent-site recovery test](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#A16.2) · shared from A16
- [P10.3 · Requalify installed transport margins at crew burden](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P10.3) · shared from P10
- [P12.1 · Admit only independently checkable seed-site readiness evidence](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P12.1)
- [P12.2 · Keep passenger release independent of launch readiness](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P12.2)
- [P12.3 · Transfer operating and civic responsibility at occupancy](https://philosopher-scientist.github.io/escape-velocity/relationship-graph.html#P12.3)
