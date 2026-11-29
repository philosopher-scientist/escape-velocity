# Observations, mathematics, computing and communications

The date is a planning estimate for the named test. A Solar System demonstration establishes a scale boundary that a flight decision must separately justify. New mathematics here means an unresolved inference, optimization or verification result for these mission conditions. Several gaps may close by combining existing methods.

### A01 | Infer joint stellar exposure at moving settlement sites

Sector: Astrometry and risk  
Window: 2028–2036  
Route: Shared  
Requires: —  
Baseline: Gaia measures stellar motion. Published supernova effects depend on source type, range and atmosphere.  
Advance: Propagate uncertain source histories and site motion into a distribution of joint exposure with explicit missing-source assumptions.  
Steps: Build a local volume sample, vary catalog completeness, compare alternative radiation models, test rankings on withheld stars.  
Pass: Independent analysts recover the same vulnerable site pairs and identify cases whose rankings reverse under plausible models.  
Timing: Catalog data allow an early analysis. Additional observing epochs and independent replications take several seasons.  
Confidence: Moderate  
Source: [Gaia](https://science.nasa.gov/mission/gaia/) · [Brunton et al.](https://arxiv.org/abs/2210.11622)

### A02 | Disentangle weak planet signals from stellar variability

Sector: Astronomical instrumentation  
Window: 2030–2045  
Route: Shared  
Requires: —  
Baseline: Nearby stars have both confirmed planets and contested low-amplitude signals. HWO is under development.  
Advance: Obtain jointly constrained orbital, irradiation and atmosphere bounds for at least one candidate and alternatives.  
Steps: Repeat measurements across epochs, cross-check stellar activity, compare imaging and velocity evidence with injected blind signals.  
Pass: A second instrument or team recovers the target parameters within declared errors and publishes detection limits for other bodies.  
Timing: Repeated orbits can be sampled this decade. Atmospheric characterization depends on instrument availability and target geometry.  
Confidence: Low  
Source: [NASA HWO](https://science.nasa.gov/astrophysics/programs/habitable-worlds-observatory/) · [Proxima discovery](https://doi.org/10.1038/nature19106)

### A03 | Bound rare interstellar dust loads along a chosen corridor

Sector: Space environment and statistics  
Window: 2035–2060  
Route: Shared  
Requires: F02  
Baseline: Dust erosion and rare grains dominate different parts of modeled spacecraft risk. Samples along an entire target sightline are sparse.  
Advance: Fuse remote and in-situ data into bounds on grain-size tails and integrated exposure that can drive a mass decision.  
Steps: Calibrate instruments in common units, obtain independent observations, compare candidate tail models and their shield-mass penalties.  
Pass: Report a shielding envelope and an explicit unbounded tail where the data fail to constrain it. A route with unacceptable residual risk stays open.  
Timing: A first multi-instrument bound needs flight sampling and calibration. The hardest tails may stay unresolved through an entire precursor mission.  
Confidence: Low  
Source: [Hoang et al.](https://arxiv.org/abs/1608.05284)

### A04 | Validate lifetime inference under correlated failures

Sector: Applied mathematics and reliability  
Window: 2029–2042  
Route: Shared  
Requires: —  
Baseline: Component tests and simulation credibility standards exist. Accelerated wear can change the dominant failure mechanism.  
Advance: Estimate common-cause failures, maintenance effects and drift across decades, with uncertainty bands calibrated against shorter real exposures.  
Steps: Predeclare failure families, conduct accelerated and ordinary-aging trials, hide some runs from model developers and score predictive coverage.  
Pass: Intervals cover held-out system failures at the predeclared rate and flag exposures outside validated conditions.  
Timing: Laboratory comparisons can begin now. Extrapolation quality depends on accumulating natural-aging evidence alongside them.  
Confidence: Moderate  
Source: [NASA model credibility standard](https://standards.nasa.gov/node/263)

### A05 | Optimize an entire mission under competing uncertainties

Sector: Optimization and decision science  
Window: 2036–2048  
Route: Shared  
Requires: A01, A03, A04, F01  
Baseline: Existing studies optimize particular craft, sail or link designs at assumed parameter values.  
Advance: Find feasible mass, energy, lifetime, recovery and return-of-science combinations under joint uncertainty. Quantify the value of each next measurement.  
Steps: Publish common inputs, compare competing optimizers, rerun pessimistic correlated cases and search for infeasible corners.  
Pass: An independent solver can reproduce the feasibility boundary and which measurement would change the investment decision.  
Timing: Early versions can run on assumed inputs. Decision-grade bounds wait for route and wear measurements.  
Confidence: Low  
Source: [NASA model credibility standard](https://standards.nasa.gov/node/263) · [Starshot systems model](https://arxiv.org/abs/1805.01306)

### A06 | Recover computation across radiation damage and aging

Sector: Semiconductors and embedded computing  
Window: 2032–2050  
Route: Shared  
Requires: A04  
Baseline: NASA’s HPSC processor underwent radiation, thermal and shock testing. Cruise adds long dormancy, limited spares and cumulative damage.  
Advance: Maintain essential compute and memory function as devices fail, within the power and replacement budget of a specified payload.  
Steps: Combine radiation and aging campaigns, exercise degraded processors and memory, restart from independently verified checkpoints.  
Pass: A dissimilar spare resumes essential functions within the recovery deadline under representative fault combinations and energy limits.  
Timing: Multiple hardware revisions and independent combined-stress tests are needed after chip-level testing.  
Confidence: Low  
Source: [NASA HPSC testing](https://www.nasa.gov/technology/hello-universe-nasas-next-gen-space-processor-undergoes-testing/)

### A07 | Maintain a trustworthy local time and position estimate

Sector: Timing and navigation algorithms  
Window: 2034–2052  
Route: Shared  
Requires: A06  
Baseline: Space atomic clock tests constrain drift over short missions. Star catalogs and clocks both evolve during a decades-long cruise.  
Advance: Fuse intermittent celestial observations and drifting clocks with honest error bounds after long outages.  
Steps: Blind the navigation filter to ground truth, interrupt observations, age clock models and compare with independent trajectory reconstruction.  
Pass: Predicted uncertainty covers the reconstructed trajectory and time throughout the decision-critical approach interval.  
Timing: A representative long-gap test can follow processor and clock validation. True cruise endurance needs flight evidence.  
Confidence: Low  
Source: [JPL Deep Space Atomic Clock](https://www.jpl.nasa.gov/missions/deep-space-atomic-clock-dsac/) · [Gaia](https://science.nasa.gov/mission/gaia/)

### A08 | Bound safe recovery under unanticipated faults

Sector: Autonomy and formal methods  
Window: 2035–2055  
Route: Shared  
Requires: A04, A06  
Baseline: Starling exercised distributed autonomy in orbit. A captured seed may wait years for Earth guidance.  
Advance: Bound safe behavior of adaptive planners when diagnosis is ambiguous and limit how a faulty subsystem can propagate failure.  
Steps: Pair planning with independent safety constraints, test unanticipated compound faults, and exercise local recovery with delayed oversight.  
Pass: Across a blinded fault suite the system either restores the essential service or reaches the predeclared safe state within its reserve time.  
Timing: Requires an instrumented hardware testbed, adversarially varied benign fault cases and repeated independent trials.  
Confidence: Low  
Source: [NASA Starling extended mission results](https://ntrs.nasa.gov/citations/20260005696) · [NASA model credibility standard](https://standards.nasa.gov/node/263)

### A09 | Return a minimum science product within the photon budget

Sector: Photonics, receivers and coding  
Window: 2040–2065  
Route: Flyby  
Requires: A06, A07  
Baseline: DSOC demonstrated deep-space optical communication. Interstellar studies identify severe constraints on probe power, pointing, filtering and detector noise.  
Advance: Recover a declared science product at the received photons, background, drift, observing time and terminal mass allowed for the flyby.  
Steps: Calibrate detector noise, compare modulation and coding in blind low-count trials, validate the extrapolation against a flight data link.  
Pass: An independent receiver reconstructs the complete product with the declared error bound, aperture availability, energy and contact schedule.  
Timing: Needs detector and flight-terminal advances as well as a receiver campaign. Actual interstellar receipt waits for flight plus light time.  
Confidence: Low  
Source: [Messerschmitt et al.](https://arxiv.org/abs/2001.09987) · [JPL DSOC](https://www.jpl.nasa.gov/missions/deep-space-optical-communications-dsoc/)

### A10 | Select irreplaceable observations in a brief flyby

Sector: Science algorithms and sensing  
Window: 2037–2057  
Route: Flyby  
Requires: A06, A08  
Baseline: AEGIS selects observations on Mars. A first stellar encounter offers a short observation interval, uncertain geometry and a tiny data budget.  
Advance: Preserve scientifically useful surprises while guaranteeing minimum coverage and an interpretable record of selection bias.  
Steps: Train and evaluate on different environments, simulate contact gaps, allocate data by value and compare blind science reconstruction.  
Pass: Independent scientists can answer the declared questions from the transmitted subset and quantify what information was discarded.  
Timing: Mission-like tests require realistic instruments, bounded autonomy and data budgets, followed by a flight analog.  
Confidence: Low  
Source: [JPL AEGIS](https://superintelligence.jpl.nasa.gov/public/projects/aegis/) · [Messerschmitt et al.](https://arxiv.org/abs/2001.09987)

### A11 | Hand over a multi-decade link without losing meaning

Sector: Telecommunications and digital preservation  
Window: 2031–2048  
Route: Shared  
Requires: —  
Baseline: NASA operates delay-tolerant networking and maintains the PDS4 archive. Both depend on continuing ground-side services.  
Advance: Recover observations, commands and provenance after terminal replacement, lost vendors and incompatible software generations.  
Steps: Freeze an archive, transfer authority, retire the original decoder and reconstruct data at an independent receiving site.  
Pass: Successor operators recover the intended observations and units, reject obsolete instructions and trace every accepted product to its origin.  
Timing: An accelerated institutional turnover trial is plausible within two decades. Continuous survival remains an operating obligation.  
Confidence: Moderate  
Source: [NASA DTN operations](https://www.nasa.gov/communicating-with-missions/delay-disruption-tolerant-networking/) · [NASA PDS4 standards](https://pds.nasa.gov/datastandards/documents/)

### A12 | Keep local software verifiable across hardware generations

Sector: Software assurance and metrology  
Window: 2038–2060  
Route: Shared  
Requires: A06, A08, A11  
Baseline: Existing flight systems have controlled configurations and archives. A settlement must replace tools that validate its own replacements.  
Advance: Port essential software to independently built hardware with local verification and a recoverable previous version.  
Steps: Replace the original build environment, replay qualification data, interrupt an update and rehearse recovery with no Earth link.  
Pass: A successor team reproduces essential outputs within tolerances, restores service and audits the full chain from specification to installed release.  
Timing: Needs at least two hardware and operator generations in a realistic testbed.  
Confidence: Low  
Source: [NASA PDS4 standards](https://pds.nasa.gov/datastandards/documents/) · [NASA model credibility standard](https://standards.nasa.gov/node/263)

### A13 | Coordinate robotic construction through partial failures

Sector: Robotics and distributed planning  
Window: 2042–2068  
Route: Capture  
Requires: A07, A08, A12, I17  
Baseline: Distributed spacecraft have coordinated local decisions. Building and repairing a site couples physical loads, inventory and power.  
Advance: Allocate scarce equipment among assembly, inspection and repair even as maps and inventories disagree.  
Steps: Test dissimilar robots in a changing worksite, isolate a failed unit, reschedule jobs and verify critical assemblies independently.  
Pass: The fleet restores a damaged service without exceeding power or spares limits and leaves a verifiable account of physical state.  
Timing: Needs physical fleet trials after robust local control and software recovery exist.  
Confidence: Low  
Source: [NASA Starling extended mission results](https://ntrs.nasa.gov/citations/20260005696) · [NASA in-space assembly](https://www.nasa.gov/isam/)

### A14 | Prove resource access before committing a population

Sector: Surveying, geoscience and site qualification  
Window: 2045–2075  
Route: Capture  
Requires: A02, A08, A13, I01  
Baseline: Remote sensing and local landing surveys constrain different spatial scales. A spectrum cannot establish accessible yield at a site.  
Advance: Convert orbital observations into independently checked local inventories, access hazards, usable yields and refuge locations.  
Steps: Select alternate sites, compare orbital inference with robotic ground truth, operate through environmental cycles and update reserves.  
Pass: A blinded site assessment predicts accessible material and energy cost within mission reserves and identifies an alternate refuge.  
Timing: Dates cover a Solar System analog. The extrasolar survey requires a stopped precursor and multi-year return of evidence.  
Confidence: Low  
Source: [NASA precision landing research](https://www.nasa.gov/stmd-flight-opportunities/transitions-of-flight-tested-technologies/hazard-detection-lidar-system-goes-to-the-moon/) · [LCROSS observations](https://pubmed.ncbi.nlm.nih.gov/20966242/)

### A15 | Recognize when a destination must stay undisturbed

Sector: Environmental science and planetary protection  
Window: 2035–2055  
Route: Capture  
Requires: A02  
Baseline: Planetary protection policy and biosignature studies guide exploration. Ambiguous measurements complicate irreversible site decisions.  
Advance: Qualify a remote observation and contamination-accounting process that distinguishes credible indigenous signals from instrument and mission artifacts.  
Steps: Establish clean controls, compare independent observations, model plausible false positives and exercise orbital stand-off decisions.  
Pass: Independent reviewers can reconstruct the evidence and choose continued observation or an alternative site when ambiguity persists.  
Timing: A decision process can be tested on terrestrial and Solar System analogs before flight. Site-specific evidence comes much later.  
Confidence: Low  
Source: [NASA planetary protection](https://sma.nasa.gov/sma-disciplines/planetary-protection/) · [NASA HWO](https://science.nasa.gov/astrophysics/programs/habitable-worlds-observatory/)

### A16 | Measure common-mode risk across two independent settlements

Sector: Network science and systems risk  
Window: 2045–2080  
Route: Crew  
Requires: A01, A04, A12  
Baseline: Infrastructure resilience methods track interdependencies. Geographic separation can leave shared environmental and software failure modes.  
Advance: Bound joint loss across stellar exposure, common equipment, replacement supply and institutional failure, including missing data.  
Steps: Couple hazard geometry to dependency networks, remove common suppliers, test simultaneous outages at independently managed analog sites.  
Pass: A repeatable analysis identifies correlated losses and each site recovers without the other's critical services for the stated trial.  
Timing: A paired analog needs two independently functioning sites. Extrapolation to stars requires their actual inventories and stellar environments.  
Confidence: Low  
Source: [Brunton et al.](https://arxiv.org/abs/2210.11622) · [NIST resilience planning](https://www.nist.gov/community-resilience/planning-guide)
