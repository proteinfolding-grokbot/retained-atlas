---
title: "V831–V860 · What makes the picture move?"
---

# V831–V860 · What makes the picture move?

**AR-0020 · Ordered simulation and reconstructed visuals · Original source date 2026-05-20**

In the animation two centers travel along prescribed paths. The research question was whether the equations could explain that ordering. The May tests found strong relationships within a single frame and much weaker evidence for predicting change across frames.

**Scientific review:** The animation and its diagnostics were regenerated on December 20, 2026. The other numerical results are transcribed from the May reports. No physical clock or spontaneous motion was derived.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## How to read the replay

The May README records a correction to the interpretation of the image. It explicitly removes the earlier “quantum spin” and physical-time claims. The revised code computes two separate quantities, the winding of an angle and the circulation of a flow. This is why the two readouts need to be inspected together.

**December replay from the May code · 90 frames · 4.5 seconds**

<video controls playsinline preload="metadata" poster="../../assets/history/v831/replay/v831_full_stack_accessibility_flow.png" aria-label="Reconstructed V831 ordered slices with phase, curvature, flow and a diagnostic loop" style="width:100%;height:auto" src="../../assets/history/v831/replay/v831_full_stack_accessibility_flow.mp4"></video>

[Open the replay](../assets/history/v831/replay/v831_full_stack_accessibility_flow.mp4) · [Inspect the still](../assets/history/v831/replay/v831_full_stack_accessibility_flow.png) · [Read all 90 slices](../assets/history/v831/replay/v831_full_stack_diagnostics.csv)

Follow the loop around the marked center. The code draws two angles and subtracts them. Their difference winds once around the loop in all 90 slices, to numerical precision. The flow arrows come from a separate calculation, the negative gradient of log accessibility. Their sampled circulation ranges from −0.1269 to +0.1295. A turn of the phase does not establish a circulating current or quantum spin.

The program also adds a known distortion and subtracts its calculated contribution. The largest root-mean-square residual is about 1.94 × 10⁻⁷. The program knows the correction in advance. It moves the centers by changing a programmed index.

Sources: [full_​stack_​accessibility_​flow.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/full_stack_accessibility_flow.py) · [README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/README.md)


## Could the proposed equations generate the sequence?

V831 built two desired constraints into a proposed action using multipliers. Recovering those conditions by variation was expected. The informative test was whether the remaining equations predicted the data.

V833 reported momentum R² of 0.001 for the proposed second-order terms, against 0.864 for the older first-order fit. A different first-order action in V834 reached only 0.026. V837 recovered 0.931 from the gradient of a fitted potential. That recovery identified useful structure while leaving its origin unresolved.

Sources: [V828_​ADM_​MOMENTUM_​NONCIRCULARITY_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V828_ADM_MOMENTUM_NONCIRCULARITY_AUDIT.md) · [V831_​VARIATIONAL_​DERIVATION_​ACCESSIBILITY_​ADM.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V831_VARIATIONAL_DERIVATION_ACCESSIBILITY_ADM.md) · [V832_​EULER_​LAGRANGE_​STATIONARITY_​TEST.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V832_EULER_LAGRANGE_STATIONARITY_TEST.md) · [V833_​ACTION_​TERM_​DISCOVERY.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V833_ACTION_TERM_DISCOVERY.md) · [V834_​ONSAGER_​ACCESSIBILITY_​FLOW_​ACTION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V834_ONSAGER_ACCESSIBILITY_FLOW_ACTION.md) · [V837_​MOMENTUM_​POTENTIAL_​UNIFICATION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V837_MOMENTUM_POTENTIAL_UNIFICATION.md)


## Where the predictive signal lived

| V853 predictor for the current scalar constraint | Earlier slice | Same slice | Following slice |
| --- | ---: | ---: | ---: |
| Mean flow R² | 0.231 | 0.758 | 0.226 |

The earlier and following slices were almost equally informative. This test supplied no clear direction of cause. In V860 the discrepancy with fixed coefficients fell from 1.0994 at grid size 12 to 0.8989 at 28, then rose to 0.9300 at 32. Convergence to zero remained unproved.

The next records in this archive ask a related question about endpoints. [V923](v923-source-roles.md) shows exactly which distinctions a final description could hide. The intervening versions are a gap in this recovered sequence.

Sources: [V851_​HAMILTONIAN_​LEAKAGE_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V851_HAMILTONIAN_LEAKAGE_AUDIT.md) · [V852_​CURVATURE_​FLOW_​MEDIATION_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V852_CURVATURE_FLOW_MEDIATION_AUDIT.md) · [V853_​FLOW_​HAMILTONIAN_​DIRECTIONALITY.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V853_FLOW_HAMILTONIAN_DIRECTIONALITY.md) · [V860_​SCALING_​BARRIER_​DIAGNOSTIC.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V860_SCALING_BARRIER_DIAGNOSTIC.md)


## Repository history

May 20 UTC at [bef848e6](https://github.com/proteinfoldingengine/WetLabEngine/commit/bef848e6686a883c725381dc6c73a964fc9e3f9c). Follow-up records deposited May 22 at [cf2eb960](https://github.com/proteinfoldingengine/WetLabEngine/commit/cf2eb9603457541af5760f9bbbbd06f31c3517d8).

## Original manuscripts, code, data and visuals

The original plotting program survives. Its named movie, still and diagnostics were absent from the pinned source tree. The three replay files have separate hashes in the register. The May 20 proposal and the May 22 follow-up are dated by their repository deposits.

| Original artifact | Verified provenance |
| --- | --- |
| [README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/README.md) | Git blob and SHA-256 verified. |
| [V828_​ADM_​MOMENTUM_​NONCIRCULARITY_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V828_ADM_MOMENTUM_NONCIRCULARITY_AUDIT.md) | Git blob and SHA-256 verified. |
| [V831_​VARIATIONAL_​DERIVATION_​ACCESSIBILITY_​ADM.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V831_VARIATIONAL_DERIVATION_ACCESSIBILITY_ADM.md) | Git blob and SHA-256 verified. |
| [V832_​EULER_​LAGRANGE_​STATIONARITY_​TEST.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V832_EULER_LAGRANGE_STATIONARITY_TEST.md) | Git blob and SHA-256 verified. |
| [V833_​ACTION_​TERM_​DISCOVERY.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V833_ACTION_TERM_DISCOVERY.md) | Git blob and SHA-256 verified. |
| [V834_​ONSAGER_​ACCESSIBILITY_​FLOW_​ACTION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V834_ONSAGER_ACCESSIBILITY_FLOW_ACTION.md) | Git blob and SHA-256 verified. |
| [V837_​MOMENTUM_​POTENTIAL_​UNIFICATION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/V837_MOMENTUM_POTENTIAL_UNIFICATION.md) | Git blob and SHA-256 verified. |
| [full_​stack_​accessibility_​flow.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%202/full_stack_accessibility_flow.py) | Git blob and SHA-256 verified. |
| [V851_​HAMILTONIAN_​LEAKAGE_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V851_HAMILTONIAN_LEAKAGE_AUDIT.md) | Git blob and SHA-256 verified. |
| [V852_​CURVATURE_​FLOW_​MEDIATION_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V852_CURVATURE_FLOW_MEDIATION_AUDIT.md) | Git blob and SHA-256 verified. |
| [V853_​FLOW_​HAMILTONIAN_​DIRECTIONALITY.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V853_FLOW_HAMILTONIAN_DIRECTIONALITY.md) | Git blob and SHA-256 verified. |
| [V860_​SCALING_​BARRIER_​DIAGNOSTIC.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/History/V860_SCALING_BARRIER_DIAGNOSTIC.md) | Git blob and SHA-256 verified. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_may_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
