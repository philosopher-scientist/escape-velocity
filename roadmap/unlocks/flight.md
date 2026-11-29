# Flight, capture and transport unlocks

Evidence checked 29 November 2026. A window is an illustrative period for a first relevant demonstration at the scale described, conditional on prerequisites and sustained funding. Later steps still need their own qualification. Moderate confidence means the test has a demonstrated starting point and its main uncertainty is integration. Low confidence means an important scaling or physical-performance assumption remains open. Unbounded means available evidence cannot support a usable calendar window.

### F01 | Comparable transport and arrival budgets

Sector: Mission engineering  
Window: 2027–2032  
Route: Shared  
Requires: —  
Baseline: Published outer-heliosphere and relativistic nanocraft studies use different payload definitions, speeds and outcomes. An escape speed or flyby date does not specify delivered cargo.  
Advance: Make a model that compares the same usable payload at encounter, stopped in orbit or commissioned at the destination, with explicit evidence and exclusions.  
Steps: Recreate the Voyager and Starshot bounds. Account for launch, cruise, terminal capture, reserves, aging, power, cooling, link and delivery losses. Run shared sensitivity and mass-growth cases.  
Pass: Two independent teams reproduce the benchmark physics and obtain the same outcome ordering on identical inputs. Publish where uncertainty in a named input can reverse that ordering.  
Timing: Existing flight data and models support a near-term baseline. Recheck it after each relevant flight or experimental result.  
Confidence: Moderate  
Source: [NASA Voyager 1 flight record](https://science.nasa.gov/mission/voyager/voyager-1/) · [Parkin Starshot system model](https://arxiv.org/abs/1805.01306) · [Brandt et al. Interstellar Probe study](https://link.springer.com/article/10.1007/s11214-022-00943-x)

### F02 | Route exposure measured beyond solar filtering

Sector: Route survey  
Window: 2028–2045  
Route: Shared  
Requires: F01  
Baseline: Ulysses measured interstellar dust within the Solar System. The heliosphere changes which grain sizes reach such instruments, and rare large grains remain harder to pin down.  
Advance: Bound the distribution of dust, neutral gas and plasma encountered on near-star routes, with a useful upper bound for the rare-event exposure that drives flight risk.  
Steps: Reanalyze previous dust measurements with consistent units and selection effects. Compare them with astronomical sightline data. Calibrate multiple instruments before flying an outer-system pathfinder.  
Pass: Publish detector response and observed counts or upper bounds by grain size and direction. Show which revised exposure bounds alter a ship's allowable speed or protection mass.  
Timing: Archive work and calibration can start early. A first outer-system measurement depends on flight selection and transit time, and target-specific measurements continue later.  
Confidence: Moderate  
Source: [Ulysses reanalysis and heliosheath modulation](https://doi.org/10.1051/0004-6361/202453532) · [Ulysses measurements and mass distribution](https://arxiv.org/abs/1510.06180) · [Hoang et al. interstellar gas and dust exposure](https://arxiv.org/abs/1608.05284)

### F03 | Protection qualified for the actual cruise profile

Sector: Materials and shielding  
Window: 2035–2050  
Route: Shared  
Requires: F01, F02, A03  
Baseline: Published models predict damage from interstellar gas and dust. Orion's Artemis I measured a different radiation environment around the Moon. Navigation electronics and human habitats have different tolerances.  
Advance: Qualify protection against cumulative erosion, radiation and rare damage using separate end-of-life limits for flight hardware and for humans.  
Steps: Test materials, joints and sensors on safe laboratory platforms. Compare measured changes with route exposure models. Include inspectable or replaceable protection, refuge and spare mass in a trade study.  
Pass: Independent tests reproduce degradation and uncertainty estimates. A protected article continues its declared function after cumulative exposure and a prescribed damaged-sector test with mass, thermal and reliability margins intact.  
Timing: Ground material tests can precede a mature route survey. Flight-speed claims wait for representative exposure evidence and bounds on the large-grain tail.  
Confidence: Low  
Source: [Hoang et al. spacecraft material interaction](https://arxiv.org/abs/1608.05284) · [Artemis I in-flight radiation measurements](https://pmc.ncbi.nlm.nih.gov/articles/PMC11446838/)

### F04 | Autonomous navigation without continuous Earth tracking

Sector: Astrogation  
Window: 2028–2045  
Route: Shared  
Requires: F01  
Baseline: Deep Space 1 flew optical AutoNav. SEXTANT demonstrated onboard pulsar navigation from Earth orbit. A New Horizons proof using two nearby stars recovered position to about 0.44 AU in its geometry. That is far larger than a close-encounter tolerance.  
Advance: Demonstrate independent cruise and encounter navigation with catalog uncertainty, redundant sensing and delayed or absent ground corrections.  
Steps: Compare stellar astrometry, pulsar timing and local optical observations phase by phase. Replay long shifts in target motion, clocks or calibration. Fly the estimator with withheld or deliberately delayed corrections.  
Pass: An independent tracking reference confirms error remains within the mission allocation through nominal cruise, sensor outage, safe-mode recovery and terminal approach. The craft flags out-of-bound estimates before executing a decision.  
Timing: Some sensors already have flight heritage. Integrated autonomy and error budgets need dedicated campaigns over different ranges and geometries.  
Confidence: Moderate  
Source: [JPL Deep Space 1 AutoNav](https://www.jpl.nasa.gov/nmp/ds1/tech/autonav.html) · [NASA SEXTANT flight demonstration](https://www.nasa.gov/centers-and-facilities/goddard/nasa-team-first-to-demonstrate-x-ray-navigation-in-space/) · [Lauer et al. New Horizons experiment](https://arxiv.org/abs/2506.21666)

### F05 | Repairable heat rejection for long-service vehicles

Sector: Thermal systems  
Window: 2028–2045  
Route: Shared  
Requires: F01  
Baseline: NASA's MARVL work studies high-temperature modular radiator units and interfaces for in-space assembly. Propulsion and power-system sizing depend on the radiator mass and heat rejected at operating temperature.  
Advance: Prove a maintainable radiator can reject the required heat through degraded conditions using tolerable mass and compatible interfaces.  
Steps: Cycle modules across operating temperatures and inspect seals and connections. Simulate one isolated leaking or failed section. Assemble and recommission a representative loop in a space-relevant test.  
Pass: Calorimetry confirms required heat rejection and stable temperatures before and after module loss and replacement. Deduct spares, coolant, interfaces and power from performance claims.  
Timing: Existing ground development supports interface and lifetime testing early. Flight commissioning depends on an available host and tested service procedures.  
Confidence: Moderate  
Source: [NASA MARVL radiator design and installation](https://ntrs.nasa.gov/api/citations/20250007547/downloads/TFAWS_MARVL_v4.pdf) · [NASA system radiator analysis](https://ntrs.nasa.gov/citations/20220017479)

### F06 | Assemble qualified vehicles across multiple launches

Sector: Launch and orbital assembly  
Window: 2028–2045  
Route: Shared  
Requires: F01  
Baseline: The ISS demonstrates assembly from separately launched elements. NASA's ARMADAS studies ground robotic assembly of modular structures. ESA printed a metal sample on the ISS in 2024.  
Advance: Assemble a certified spaceframe with connected power, data and fluid services using independently launched modules and limited crew intervention.  
Steps: Establish interface tolerances and inspection rules. Send modules on different flights. Demonstrate alignment, self-inspection, replacement of a failed assembly element and commissioning under the declared launch cadence.  
Pass: Blind inspection and structural and service tests confirm the assembly meets design loads and leakage, data and electrical limits. Publish calendar, intervention hours, flown mass and actual spare use.  
Timing: Existing docking and station infrastructure support a small demonstration. Precision autonomous assembly, acceptance testing and launch coordination control later steps.  
Confidence: Moderate  
Source: [NASA space assembly and repair flight examples](https://www.nasa.gov/technology/astronauts-robots-and-the-history-of-fixing-and-building-things-in-space/) · [NASA ARMADAS modular assembly](https://ntrs.nasa.gov/citations/20250002322) · [ESA first metal part printed in space](https://www.esa.int/media-advisories/news-media/media/media-advisories/n-49-2024-esa-3d-prints-first-metal-part-on-the-international-space-station)

### F07 | Repeatable storage and transfer between vehicles

Sector: Orbital logistics  
Window: 2028–2045  
Route: Shared  
Requires: F01  
Baseline: RRM3 stored liquid methane for four months without boil-off before a venting event and demonstrated robotic tasks. Sustained depot operations need repeated transfer, accounting and recovery between vehicles.  
Advance: Receive, store, transfer and account for a useful fluid inventory across multiple arrivals, including delays and equipment faults.  
Steps: Meter fill and withdrawal independently. Test heat ingress, disconnected storage and a failed transfer recovery. Repeat a complete handoff between compatible uncrewed vehicles.  
Pass: Delivered usable mass and losses meet a published logistics case across at least two complete transfers, a delayed customer and a safe interruption, with power, downtime and maintenance charged to the depot.  
Timing: Flight storage and transfer work provide a starting point. Facility integration and multi-vehicle access determine when sustained operations can be tested.  
Confidence: Moderate  
Source: [NASA Robotic Refueling Mission 3](https://www.nasa.gov/isam/robotic-refueling-mission-3/) · [NASA Cryogenic Fluid Management portfolio](https://ntrs.nasa.gov/citations/20240010894)

### F08 | Integrated high-power electric cargo stage

Sector: Electric propulsion and power  
Window: 2028–2045  
Route: Shared  
Requires: F01, F05  
Baseline: Dawn demonstrated solar-electric propulsion. NASA's November 2026 SR-1 design update describes a first planned deep-space nuclear-electric demonstration, with an initial reactor test before solar-powered cruise.  
Advance: Qualify a repeatable cargo duty cycle with useful installed thrust-to-mass and service life. Assess solar and fission supplies where each suits the route.  
Steps: Run power conversion, controls, propulsion and thermal systems as a unit through repeated operating and dormant phases. Fly a payload-carrying transfer with validated power and trajectory telemetry.  
Pass: Measured thrust, system electrical efficiency, wear and heat rejection agree with end-to-end predictions. Delivered cargo and schedule still close after installed shielding, radiator mass and margins are included.  
Timing: Component maturity supports integrated testing this period. SR-1's late-2028 target is a separate program schedule and subject to change.  
Confidence: Moderate  
Source: [NASA Dawn ion propulsion](https://science.nasa.gov/mission/dawn/technology/ion-propulsion/) · [NASA SR-1 design review, November 2026](https://www.nasa.gov/general/nasa-locks-in-sr1-freedom-mission-architecture/) · [NASA reactor and vehicle mass analysis](https://ntrs.nasa.gov/citations/20220016297)

### F09 | Faster, long-lived outer-system precursor

Sector: Deep-space flight  
Window: 2035–2055  
Route: Shared  
Requires: F01, F02, F04  
Baseline: Voyager 1 is outbound at about 3.5 AU per year. An APL-led Interstellar Probe study modeled about 7 AU per year on a representative conventional-technology mission profile.  
Advance: Fly a higher-escape-speed precursor that measures local space and exercises self-recovery, navigation and usable communications through the outer Solar System.  
Steps: Use measured launch and trajectory performance. Benchmark power decline and instruments over time. Withhold one nominal Earth contact window and rehearse handoff of flight operations.  
Pass: Return calibrated science and onboard health data from a predeclared outer-system distance after an operational handoff. Confirm measured escape speed and repeatable recovery after the planned gap.  
Timing: The trajectory concept uses established physical approaches. Mission selection, improved sensors, available launch and travel to the chosen distance dominate this window.  
Confidence: Low  
Source: [NASA Voyager 1 mission](https://science.nasa.gov/mission/voyager/voyager-1/) · [Brandt et al. Interstellar Probe, mission simulation](https://link.springer.com/article/10.1007/s11214-022-00943-x)

### F10 | Scalable optical sail material and structure

Sector: Transport materials  
Window: 2028–2040  
Route: Flyby  
Requires: F01  
Baseline: JAXA's IKAROS measured thrust from sunlight. ACS3 deployed an 80-square-meter solar sail. Caltech researchers measured radiation pressure on microscopic experimental membranes in the laboratory.  
Advance: Advance from a coupon and separate deployment heritage to a reproducibly manufactured free sail that tolerates handling, illumination and asymmetric stress at the required mass.  
Steps: Scale representative articles and measure optical properties and defects across their area. Exercise deployment, thermal cycling and structural recovery. Verify that the payload attachment preserves the tested performance.  
Pass: At least two independent production lots meet a common mass, absorption, uniformity and structural envelope before and after deployment. Report how defects, handling and thermal degradation affect the duty cycle.  
Timing: Laboratory measurement and solar sail deployment have established baselines. Fabrication yield, durability and the jump to a complete light-driven system remain open.  
Confidence: Moderate  
Source: [JAXA IKAROS photon acceleration](https://www.jaxa.jp/press/2010/07/20100709_ikaros_e.html) · [NASA ACS3 mission results](https://ntrs.nasa.gov/citations/20260004973) · [Caltech radiation pressure measurements](https://authors.library.caltech.edu/records/05n2a-0wd28)

### F11 | Externally driven sail and payload in one civil flight test

Sector: Light-driven propulsion  
Window: 2035–2055  
Route: Flyby  
Requires: F04, F10  
Baseline: The Starshot model describes a high-speed nanocraft and smaller precursor designs. Solar sail flight and laboratory radiation-pressure results verify pieces of the concept under different conditions.  
Advance: Demonstrate controlled acceleration of a benign research payload on an approved flight range and preserve enough payload function for meaningful observations.  
Steps: Qualify the sail and payload together at successive test scales. Test stop and safing criteria through an independent review. Compare measured impulse, pointing stability and post-test payload health with the model.  
Pass: The vehicle reaches its approved performance envelope on repeated tests, maintains payload function and returns traceable telemetry. The scaling estimate and its failure margins withstand an independent review.  
Timing: It follows qualifying material and autonomous navigation evidence. Flight approvals, infrastructure cost and uncertainty in extrapolating acceleration or lifetime can extend the window.  
Confidence: Low  
Source: [Parkin Starshot precursor and interstellar concept study](https://arxiv.org/abs/1805.01306) · [Caltech optomechanical sail characterization](https://authors.library.caltech.edu/records/05n2a-0wd28)

### F12 | Fast flyby that returns usable data

Sector: Science reconnaissance  
Window: 2045–2080  
Route: Flyby  
Requires: F03, F04, F09, F11, A09, A10  
Baseline: Starshot models a 0.20c small flyby. JPL's DSOC downlinked Psyche data from roughly 494 million km, while the modeled stellar return link has light-years of path loss and a much smaller flight payload.  
Advance: Demonstrate a closed chain from departure through high-speed science and authenticated Earth receipt on a benign precursor trajectory before committing to a stellar flyby.  
Steps: Declare the science volume and survival and data-return thresholds before flight. Run a full rehearsal with constrained payload power and signal strength. Use a fast deep-space precursor to validate extrapolation inputs.  
Pass: Independent operators receive and decode the declared science package after the encounter. Flight data reconcile the navigation, link, shielding and payload timing models. Separately bound the extrapolation to stellar distances.  
Timing: The reference route uses F11. Another flight architecture must demonstrate equivalent propulsion and payload evidence. The first full chain depends on combined protection, acceleration and receiver evidence. The window describes a precursor test, with stellar launch and data-return dates gated separately.  
Confidence: Low  
Source: [Parkin 0.20c point design](https://arxiv.org/abs/1805.01306) · [JPL final DSOC flight results](https://www.jpl.nasa.gov/news/nasas-deep-space-communications-demo-exceeds-project-expectations/) · [Messerschmitt et al. interstellar links](https://arxiv.org/abs/1801.07778)

### F13 | Photon-assisted braking with recoverable capture

Sector: Arrival and braking  
Window: 2040–2075  
Route: Option  
Requires: F04, F10, F11  
Baseline: Heller and Hippke modeled stellar photon and gravity braking into a bound orbit for an extremely light sail. The result depends on its area-to-mass ratio, local geometry and encounter sequence.  
Advance: Demonstrate usable photon-braking authority on an instrumented light craft and validate bound-orbit capture dynamics with credible sensitivity limits.  
Steps: Exercise guidance, force estimation and failure recovery in simulation and on a safe uncrewed solar-system trajectory. Compare return and stopping options for different payload classes and plausible arrival geometry.  
Pass: Measured momentum change agrees with the predeclared model, and independent tracking confirms a bound state. A measured-force trial before capture counts as component evidence.  
Timing: Follows sail material and autonomous flight results. A local proof evaluates the mechanism and scaling model, and target-system capture remains a later gate.  
Confidence: Low  
Source: [Heller and Hippke modeled sail deceleration](https://arxiv.org/abs/1701.08803) · [JAXA measured sail force](https://www.jaxa.jp/press/2010/07/20100709_ikaros_e.html)

### F14 | Environmental braking with a measured momentum budget

Sector: Alternative braking  
Window: 2040–2080  
Route: Option  
Requires: F02, F04, F05  
Baseline: Magnetic sail studies model braking by momentum exchange with ionized gas. Their results depend on the medium, subsystem mass and interaction across the range of approach speeds.  
Advance: Measure interaction and stability well enough to tell whether an environmental braking device can help any real payload class stop.  
Steps: Reproduce results across safe laboratory and benign plasma-flight conditions. Account for deployment, thermal and power loads. Compare the net momentum and time margins with onboard braking.  
Pass: Independent measurements constrain usable impulse and stability across relevant conditions. A versioned review identifies a mission whose real mass and braking time close, or documents why the option drops from that route.  
Timing: Accessible plasma tests can precede a large demonstrator. Weak or uncertain forces and unverified stellar-route medium make scale-up uncertain.  
Confidence: Low  
Source: [Gros magnetic sail momentum scaling](https://arxiv.org/abs/1707.02801) · [Ulysses measurements and mass distribution](https://arxiv.org/abs/1510.06180)

### F15 | Sustained civil fusion with net useful system output

Sector: Fusion energy  
Window: 2035–2065  
Route: Option  
Requires: F01  
Baseline: LLNL reported 8.6 MJ fusion yield from 2.08 MJ delivered to the target in April 2025. That reported target gain excludes the full energy and operating burden of a usable system.  
Advance: Establish net usable energy across the whole operating boundary with repetition, maintenance, degradation and heat rejection included.  
Steps: Apply one accounting boundary to competing civilian concepts. Measure useful output and all supporting inputs through multiple duty cycles. Observe recovery and measured declines after servicing.  
Pass: Independent meters document sustained positive net output for the declared operating cycle. Publish availability, consumables, installed footprint and maintenance burden as inputs to flight studies.  
Timing: An ignition experiment is only one part of this test. System gain, sustainable operating cycle and maintenance can push demonstration outside the illustrative window.  
Confidence: Low  
Source: [LLNL FY2025 NIF results and target gain](https://annual.llnl.gov/fy-2025/national-ignition-facility-2025) · [LLNL civil inertial fusion energy research program](https://lift.llnl.gov/)

### F16 | Flight payload advantage from a civil fusion system

Sector: Advanced propulsion  
Window: 2050–2090  
Route: Option  
Requires: F05, F08, F15  
Baseline: Daedalus modeled a 0.12c flyby with a large fusion transport. There is no fusion propulsion flight evidence in that study. Installed power-to-mass, repeated operation and thermal service dominate the extrapolation.  
Advance: Show consistent useful thrust with full installed systems and a measurable payload or transit advantage over a reference transport at comparable reliability.  
Steps: After sustained civil fusion exists, independently assess installed mass and mission availability. Require separate ground integration and authorized uncrewed testing. Recompute delivered cargo with credible fault and life limits.  
Pass: An integrated demonstration measures useful thrust, duty cycle, power, heat and mass under a declared trajectory. The resulting payload benefit survives comparison with a conventional alternative and includes stopping where required.  
Timing: This window assumes multiple successful power demonstrations and a flight-compatible path. Missing any prerequisite keeps the option undated for a mission commitment.  
Confidence: Low  
Source: [BIS Daedalus study summary](https://www.bis-space.com/technical-projects/) · [LLNL fusion experiment reporting boundary](https://annual.llnl.gov/fy-2025/national-ignition-facility-2025)

### F17 | High-thrust deep-space comparison case

Sector: Alternative propulsion  
Window: 2035–2060  
Route: Option  
Requires: F01, F07  
Baseline: Historical Rover and NERVA ground work supplies nuclear thermal propulsion evidence. NASA's cited concepts frame the potential use in Mars-class logistics, with separately qualified alternatives for interstellar cruise.  
Advance: Resolve whether a higher-thrust vehicle materially improves a civil cargo departure or braking stage once readiness, storage, launch and safety constraints are included.  
Steps: Compare chemical and historical nuclear thermal concepts under the same delivered payload and operations assumptions. Seek approved civil evidence on endurance and restart only where a sustained delta warrants development.  
Pass: Publish an independently reviewed improvement in delivered mass or elapsed time with full installed mass, realistic storage and measured repeat-start behavior included. Retire the option for cases where the advantage disappears.  
Timing: Ground heritage supports analysis now. A flight test depends on program selection, launch authorization, readiness and useful performance relative to lower-cost options.  
Confidence: Low  
Source: [NASA nuclear thermal propulsion evidence and use case](https://www.nasa.gov/directorates/stmd/tech-demo-missions-program/nuclear-thermal-propulsion-game-changing-technology-for-deep-space-exploration/) · [NASA Rover and NERVA analysis](https://ntrs.nasa.gov/citations/20170012321)

### F18 | Long-endurance transport with recoverable loss of contact

Sector: Transport reliability  
Window: 2030–2060  
Route: Shared  
Requires: F04, F05  
Baseline: Voyager demonstrates decades of operation supported by a persistent Earth team and declining electrical power. A mission across light-years cannot rely on immediate intervention.  
Advance: Sustain essential vehicle functions across long periods without contact, replace worn equipment and recover after changes in onboard or ground operations.  
Steps: Assemble a ground reference article and flight analog. Exercise power scarcity, communication gaps, hardware changes and a successor team. Separate measured endurance from extrapolation and age common-mode spare sets.  
Pass: A multiyear exercise completes the agreed load-loss and repair cases, restores core functions and data, and reproduces decision records under a new crew or operations team. The lifetime estimate incorporates observed wear and repair usage.  
Timing: A first test can start with existing spacecraft subsystems, and evidence can only accumulate at the pace of long-running trials and real operating cycles.  
Confidence: Moderate  
Source: [NASA Voyager mission status and operating history](https://science.nasa.gov/mission/voyager/voyager-1/) · [JPL Deep Space 1 onboard navigation](https://www.jpl.nasa.gov/nmp/ds1/tech/autonav.html)

### F19 | Uncrewed capture and cargo commissioning precursor

Sector: Arrival and braking  
Window: 2050–2100  
Route: Capture  
Requires: F03, F04, F05, F06, F18, A08  
Baseline: Juno demonstrated orbit insertion at Jupiter. The Heller-Hippke braking case addresses an extremely light sail. A heavy interstellar precursor needs its own protected cargo, stopping and commissioning tests.  
Advance: Prove autonomous braking, safe insertion, cargo delivery and controlled startup as a single uncrewed sequence with mission-relevant scaling evidence.  
Steps: Choose onboard braking or credit a destination service only after delivery and commissioning. Fly a staged local cargo analog. Inject a degraded sensor or propulsion condition and execute an approved safe alternative. Publish a terminal-energy and capture budget for the intended mass.  
Pass: The measured trajectory satisfies predeclared arrival state tolerances. The delivered payload commissions and operates through the prescribed contact outage, with protected reserves and validated underperformance recovery.  
Timing: Waits on lifetime, protection, assembly and navigation tests and on an applicable route-specific brake. Local demonstration and first extrasolar arrival have very different calendars.  
Confidence: Low  
Source: [NASA Juno orbit insertion flight result](https://www.nasa.gov/news-release/nasas-juno-spacecraft-in-orbit-around-mighty-jupiter/) · [Heller and Hippke capture model](https://arxiv.org/abs/1701.08803)

### F20 | Integrated crew transport precursor

Sector: Crewed transport and logistics  
Window: 2060–2120  
Route: Crew  
Requires: F03, F05, F06, F07, F18, F19, H11, H21, P08  
Baseline: Long-duration human missions and Artemis I radiation measurements show different parts of the problem. Orion's shielding measurement and present supply chains do not establish decades of crew autonomy or interstellar recovery.  
Advance: Qualify a maintainable crew-transport architecture on a safe in-system mission while keeping the destination and settlement gates independent. The staged reference architecture uses F06 assembly and F07 transfer. A pre-integrated craft carrying all stores must qualify its own launch, installed inventories and reserves.  
Steps: Exercise habitat power, refuge, stored resources, repair and approved human health monitoring together. Verify an emergency return or refuge and recovery in the local trial. Reassess any proposed stellar route without assuming local rescue remains available.  
Pass: A multiyear flight and workup demonstrate specified care, protection, replacement and operating reserve after independent fault reviews. Compare measured life-support and spare use against the crewed journey and qualify the destination separately.  
Timing: Follows demonstrated recovery and cargo capture. Exposure, human research and long trials can outlast a few hardware development cycles. The window is for qualification evidence within the Solar System.  
Confidence: Low  
Source: [NASA station life-support functions](https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/) · [Artemis I radiation measurements](https://pmc.ncbi.nlm.nih.gov/articles/PMC11446838/)

### F21 | Stopped extrasolar cargo with useful site operations

Sector: Interstellar delivery  
Window: Undated  
Route: Capture  
Requires: F19, P10, P11, A13, A14, A15, I24  
Baseline: Existing flight records cover escape and Solar System orbit insertion. Mission concepts for stellar flyby and ultralight capture leave sizable industrial payload braking and deployment unresolved.  
Advance: Deliver a meaningful protected cargo package to a bound state in another stellar system and use it to establish verified operations before any interstellar crew commits.  
Steps: Use the returned reconnaissance to authorize a route and select a candidate site. A14 supplies the survey method tested in a Solar System analogue. The first stopped vehicle can collect the destination measurements after arrival. A surface-dependent crew waits for those results or equivalent prior scout evidence. An orbital cargo endpoint can qualify a different resource chain. Allocate transfer, braking and contingency resources. Commission cargo, power, navigation and communications autonomously and validate the delivered inventory.  
Pass: Receive independent evidence of a bound orbit or controlled landing plus useful powered operations, protected stock and stable environmental observations for the declared evaluation period. The arrival and Earth receipt are separate milestones.  
Timing: No tested transport closes the intended cargo-case budget. The arithmetic begins at authorized departure and adds flight, commissioning, operating evidence and propagation time.  
Confidence: Unbounded  
Source: [NASA Voyager milestone record](https://science.nasa.gov/mission/voyager/voyager-1/) · [Heller and Hippke modeled capture conditions](https://arxiv.org/abs/1701.08803) · [Parkin flyby system model](https://arxiv.org/abs/1805.01306)

### F22 | Demonstrable antimatter advantage at transport scale

Sector: Foundational propulsion options  
Window: Undated  
Route: Option  
Requires: F01  
Baseline: CERN transported a trap containing a cloud of 92 antiprotons across its site in March 2026. This advances precision measurement at particle scale.  
Advance: Determine whether new measured physics or system-level performance could change the civil feasibility of storing energy or producing thrust at transport scale.  
Steps: Track independently replicated evidence and compare production, preservation, usable energy and facility demands with ordinary alternatives. Keep research evaluation at the civil accounting and measurements level.  
Pass: Independent evidence changes system energy or storage limits by enough that a complete transport comparison closes under a defensible safety and reliability case. Earlier particle-scale results cannot qualify a propulsion architecture.  
Timing: The gap between the present evidence and transport-scale operation provides no credible date.  
Confidence: Unbounded  
Source: [HHU BASE team report on the 2026 antimatter transport experiment](https://www.hhu.de/news/world-first-transport-of-antiprotons-published-in-nature)

### F23 | Spacetime transport with testable physical evidence

Sector: Foundational physics  
Window: Undated  
Route: Option  
Requires: F01  
Baseline: Alcubierre's metric requires exotic matter in the solution. Fuchs and colleagues found a mathematical constant-velocity solution with ordinary energy conditions at sublight speed.  
Advance: Identify an attainable physical source, a reproducible predicted effect and defensible causality, stability and control conditions before the option changes any mission budget.  
Steps: Check theory independently and distinguish coordinate choices from observable effects. Publish discriminating measurements and discuss energy sources and formation constraints with external reviewers.  
Pass: Independent evidence validates a physical effect with the predicted magnitude and behavior and credibly shows how it alters a transport constraint. A mathematical solution alone remains a theoretical result.  
Timing: The existence of a suitable controllable physical mechanism is unresolved. The baseline schedule uses sublight flight and light-speed signals.  
Confidence: Unbounded  
Source: [Alcubierre original paper](https://arxiv.org/abs/gr-qc/0009013) · [Fuchs et al. sublight solution](https://arxiv.org/abs/2405.02709)
