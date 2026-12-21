---
title: "Hofstadter and quantum coherence — the March 2025 proposal and November 2026 audit"
---

# Hofstadter and quantum coherence — the March 2025 proposal and November 2026 audit

Historical detail withheld pending source provenance.

**AR-0008 · Historical model, conditional mathematical obstruction and corrected experimental attribution · Original source date 2026-11-28**

A historically important proposal linked quantum coherence to the Hofstadter spectrum. A reproducible retrospective audit recovered the mathematical spectrum but showed that the spectrum alone cannot determine a physical coherence lifetime. An independently checked correction also separated a real basis-rotation calibration from unsupported earlier experimental attributions. The negative result is central to understanding why the project now distinguishes encoded relationships from physically accessible and consequential relationships.

**Scientific review:** The retrospective audit is conditional mathematics and numerical replay, not a device measurement. Corrected independent Gemini review run 46195048480 on frozen packet b09808ac accepted both scoped jobs (Harper comparison and Fig. 3E withdrawal), with NOT_DERIVED retained; the previous run 46193824670 failed job (b). Review ZIP SHA-256 e64cf3027bf89fca7f1045435b03b14d448f913c88fa19228cd34cc6c645fd7a. Coordinator inspected the exact workflow acceptance conditions, successful job logs and independently fetched the primary experimental paper/table; the raw verdict ZIP was not separately read. This does not certify the original March claim, ε* threshold, or a physical native Genesis Pin.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM) · [Machine-readable archive](../historical-recoveries.json)

## Original research visuals

[![Original 2026 audit: Hofstadter spectrum versus four different phase-contrast envelopes for the same Hamiltonian.](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/comparison.png)](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/comparison.png)

*Original retrospective audit figure. Left: dimensionless eigenvalues across flux. Right: analytic curves and numerical points at four supplied dephasing rates. Identical Hamiltonian does not fix the envelope; this is a controlled model comparison, not hardware data.* [Source and original-size figure](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/comparison.png).

## The historical proposal and what was actually reconstructed

The retrospective source reconstructs a periodic 100-site ring at 500 equally spaced flux values with nearest-neighbor hopping and a cosine onsite potential. The 50,000 dimensionless energies pass trace, second-moment, reflection and zero-flux checks. The two reported lifetime corrections differ by exactly a factor of 100: 100.007387 μs versus 100.738700 μs, using the same 100 μs reference. The 2026 audit identifies these as formula arithmetic rather than a measurement on 256 qubits.

Sources: [research/physical-bridge/harper-coherence-audit/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/README.md) · [research/physical-bridge/harper-coherence-audit/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/PROTOCOL.md) · [research/physical-bridge/harper-coherence-audit/results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/results.json)

- [Original March public announcement (historical claim, truncated preview)](https://x.com/aaronspradlin/status/1900032591375589618)
- [Original March equation post (truncated preview)](https://x.com/aaronspradlin/status/1900032832002834744)
- [Original lattice code post (truncated preview)](https://x.com/aaronspradlin/status/1900034700674289724)

## A surviving scientific lesson: phase evolution does not select decay

Hold the Hamiltonian, initial two-mode superposition and readout fixed. The pure-dephasing family has phase contrast C(t) = exp(−γt) under a supplied rate γ, and lifetime T₂ = 1/γ (infinite for γ = 0). Four rates give infinite, 200, 100 and 50 μs. The 20 numerical states agree with the inherited v15.23 channel within the protocol tolerance. The archived channel theorem itself classifies preprocessors of a specified sharp event with a positive correlation matrix and unit diagonal; the binary coefficient remains free. Identifying the two sectors with energy modes and giving the coefficient a time law are supplied in this audit.

Calibrating two distinct supplied noise models to 100 μs at zero flux leaves different predictions at flux 308/499: constant-rate 100 μs versus energy-dependent 50.19569913 μs. The squared-gap ratio is 1.9922025538. This demonstrates a conditional non-identifiability and gives a held-out discriminator, not an empirically selected law.

Sources: [research/physical-bridge/harper-coherence-audit/replay.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/replay.py) · [research/physical-bridge/harper-coherence-audit/results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/results.json) · [demos/v15.23-sufficient-channel-family/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/README.md) · [demos/v15.23-sufficient-channel-family/retention_family.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/retention_family.py)


## Reading the original audit figure · Why the red curve is easy to misread

The March 2025 proposal asked whether the spectrum could predict a coherence lifetime. The November 2026 reconstruction gives a way to check that inference. The vertical line on the left marks 308/499, the grid point nearest 0.618. The calculation takes the lowest and highest energy modes there. The line selects the Hamiltonian used for all four curves on the right.

Read across the four dots at 100 μs. The normalized contrast is 1.0000, 0.6065, 0.3679 and 0.1353 for supplied rates of 0, 5,000, 10,000 and 20,000 per second. The 20 stored values agree with the corresponding exponential curves to within 4.2 × 10⁻¹⁰. This checks the calculation given a rate. It cannot tell us which rate the system would have.

The red curve uses a lifetime of exactly 50 μs. The nearby 50.19569913 μs value belongs to a separate exploratory comparison added after the protocol. That test starts both models at 100 μs at zero flux and asks whether they still agree at the marked flux. Only the model with a rate proportional to the squared energy gap predicts the shorter lifetime. No device observation chooses between them here.

This correction changed what a claim about coherence needs to specify. A relationship can be encoded in a state, while the operation that makes it visible remains unspecified. Revision 28 §4.31 narrows the possible receiver response by requiring a channel to preserve specified source distances. Even then a constant receiver remains possible. The two models illustrate the same missing step in different settings. Neither explains why a coupling begins.

Sources: [research/physical-bridge/harper-coherence-audit/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/README.md) · [research/physical-bridge/harper-coherence-audit/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/PROTOCOL.md) · [research/physical-bridge/harper-coherence-audit/replay.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/replay.py) · [research/physical-bridge/harper-coherence-audit/results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/results.json) · [research/physical-bridge/harper-coherence-audit/comparison.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/comparison.png)

- [November audit · PR #182](https://github.com/proteinfoldingengine/WetLabEngine/pull/182)
- [Revision 28 draft · §4.31](https://github.com/proteinfoldingengine/WetLabEngine/blob/5fc66172e1718c452fe3368a7f423d41ba70cf3d/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md)

## The experimental correction belongs in the historical record

Semeghini et al. (Science 374, 1242–1247, 2021; doi:10.1126/science.abi8794) Fig. 3E shows dual-string parity measured versus basis-rotation quench duration, with the time axis in nanoseconds. The deposited table has 14 samples between 5 and 44 ns; maximum sampled parity 0.09221466364323508 at 29 ns, consistent with the authors’ approximate 30 ns calibration. It is not a coherence decay measurement.

The historical attribution of 85.0063 μs, 23.0243 k_B and F(k) ≈ 0.00578 to this panel was withdrawn in the corrected review packet. The March formula in the reconstructed code gives 23.02429906938, i.e. a model calculation, versus ln(10¹⁰) ≈ 23.02585093. No other origin for the first and third numbers is established here.

Sources: [research/physical-bridge/harper-coherence-audit/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/README.md) · [research/physical-bridge/harper-coherence-audit/results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/results.json)

- [Published paper, Fig. 3E](https://eapg.mit.edu/wp-content/uploads/2022/10/Quantum-Liquid-Semeghini-science.abi8794.pdf#page=3)
- [Original Harvard Dataverse Fig3E.tab](https://dataverse.harvard.edu/api/access/datafile/5205453)
- [Corrected attribution and primary-source check](https://github.com/proteinfoldingengine/WetLabEngine/pull/183#issuecomment-7246516533)
- [Earlier failed review](https://github.com/proteinfoldingengine/WetLabEngine/actions/runs/46193824670)
- [Corrected frozen independent review](https://github.com/proteinfoldingengine/WetLabEngine/actions/runs/46195048480)
- [Reviewed input and criteria](https://github.com/proteinfoldingengine/WetLabEngine/blob/d53e7d3508cdb3dc31c27fc32a634e36a650f0bd/.github/scripts/uqcf_pr183_review.py)

## What this leaves open

The important distinction is between mathematical spectrum, a supplied physical coupling and a measured consequence. To predict a physical phase lifetime, the device encoding, independently constrained noise operator, reference calibration and held-out phase-sensitive observations are necessary. The early October ε* proposal remains separate; the exact original verifier and complete data have not been located. Do not use this audit as a validation of that threshold or a derivation of intrinsic physical occurrence.

Sources: [research/physical-bridge/harper-coherence-audit/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/PROTOCOL.md) · [research/physical-bridge/harper-coherence-audit/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/README.md)

- [Historical Origin Law / Phase-N proposal](https://proteinfolding-grokbot.github.io/retained-atlas/wiki/origin-law/)
- [Research PR #182](https://github.com/proteinfoldingengine/WetLabEngine/pull/182)
- [Frozen audit PR #183 (open)](https://github.com/proteinfoldingengine/WetLabEngine/pull/183)

## Original manuscripts, code, data and visuals

Original frozen 2026 audit source, channel dependencies and figure are linked at immutable Git revisions. The unmodified replay reproduced the stored JSON byte-for-byte (SHA-256 f133707dc536a1afd35d9dd02b5f71f4a7f052e2460ff20d1544689283bd49e1). March original posts are linked in the source README; previews show original claim, equation and lattice-code setup but are truncated. Underlying March manuscripts, complete original hardware data, and October ε* verifier artifacts remain unverified and are not presented as recovered evidence. The coordinator retrieved and checked the primary Dataverse table; GitHub Actions received HTTP 403 for that endpoint. The publication provenance review can independently inspect the already-public complete transcription in the frozen corrected review script, not a new Dataverse download.

| Original artifact | Verified provenance |
| --- | --- |
| [research/physical-bridge/harper-coherence-audit/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/README.md) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [research/physical-bridge/harper-coherence-audit/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/PROTOCOL.md) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [research/physical-bridge/harper-coherence-audit/replay.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/replay.py) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [research/physical-bridge/harper-coherence-audit/results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/results.json) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [research/physical-bridge/harper-coherence-audit/comparison.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/research/physical-bridge/harper-coherence-audit/comparison.png) | Original published research figure; complete PNG bytes verified. |
| [demos/v15.23-sufficient-channel-family/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/README.md) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [demos/v15.23-sufficient-channel-family/retention_family.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/retention_family.py) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [demos/v15.23-sufficient-channel-family/baseline/event_sufficiency.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/baseline/event_sufficiency.py) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [demos/v15.23-sufficient-channel-family/baseline/baseline/adaptive.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/baseline/baseline/adaptive.py) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| [demos/v15.23-sufficient-channel-family/baseline/baseline/vendor/v1513.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/baseline/baseline/vendor/v1513.py) | Complete original public bytes inspected and SHA-256/Git blob identified. |
| `demos/v15.23-sufficient-channel-family/baseline/baseline/vendor/__init__.py` · [Containing folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/b09808acf6aac33e6385c4956253b130420a3059/ResearchHistory/UQCF-GEM/demos/v15.23-sufficient-channel-family/baseline/baseline/vendor) | Empty file (0 bytes). Complete original public bytes inspected and SHA-256/Git blob identified. |

[Return to the Historical Research Archive](index.md).

