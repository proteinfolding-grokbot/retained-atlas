---
title: "V811–V824 · Which states remain reachable?"
---

# V811–V824 · Which states remain reachable?

**AR-0019 · Model interpretation and numerical replay · Original source date 2026-05-20**

The May notes record a change of question. The model could describe a pattern across a surface, yet the proposed local current did poorly at explaining how it changed. V811 asked whether the surface might describe which states remained reachable.

**Scientific review:** V823 and V824 reproduced six archived outputs exactly. The experiments use constructed fields. Reachability is an interpretation of the proxy, and a physical law remains open.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201) · [Machine-readable archive](../historical-recoveries.json)

## When the scalar fit stopped helping

After the [Atrium experiments](v771-ordered-geometry.md), the team tried to account for directional movement. V780 still needed calibration. In V794 and V800, the scalar constraint reached a reported mean R² of 1.000. The two directional components scored about 0.030 and 0.084.

A current should also account for changes in the local balance. In V807 the best reported balance score was 0.010. Adding a hidden reservoir in V809 yielded a held-out score of 0.010. These tests weakened the case for the particular currents tried. They could not rule out every possible transport model.

Sources: [V780_​FINAL_​STEP4_​THEOREM_​STATUS_​FREEZE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V780_FINAL_STEP4_THEOREM_STATUS_FREEZE.md) · [V794_​MOMENTUM_​FAILURE_​FREEZE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V794_MOMENTUM_FAILURE_FREEZE.md) · [V800_​FINAL_​STEP4_​TENSOR_​BRANCH_​STATUS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V800_FINAL_STEP4_TENSOR_BRANCH_STATUS.md) · [V807_​TRANSPORT_​CONSERVATION_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V807_TRANSPORT_CONSERVATION_AUDIT.md) · [V809_​HIDDEN_​RESERVOIR_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V809_HIDDEN_RESERVOIR_AUDIT.md)


## The turn in the original notes

V811 put the question in plain language, asking “which future states remained reachable”. V813 turned that idea into a quantity called accessibility, A. A measure of how sharply its logarithm bends across neighboring sites predicted a curvature proxy with mean held-out R² of 0.879.

V815 asked a harder question. Could local features predict how accessibility itself would change? The best reported score was 0.010. These scores measure different targets. V816 retained the relation among quantities in one state and left the rule for reaching a new state open.

Sources: [V811_​ACCESSIBILITY_​GEOMETRY_​INTERPRETATION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V811_ACCESSIBILITY_GEOMETRY_INTERPRETATION.md) · [V813_​ACCESSIBILITY_​CURVATURE_​TEST.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V813_ACCESSIBILITY_CURVATURE_TEST.md) · [V815_​ACCESSIBILITY_​EVOLUTION_​LAW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V815_ACCESSIBILITY_EVOLUTION_LAW.md) · [V816_​ACCESSIBILITY_​EVOLUTION_​POSTMORTEM.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V816_ACCESSIBILITY_EVOLUTION_POSTMORTEM.md)


## Two replays and a simpler comparison

The scripts form a balance from capacity, burden and a weighted repair term. They exponentiate that balance to obtain A. Taking the logarithm nearly returns the starting balance. The small numerical offset inside the logarithm accounts for the slight difference.

| Six held-out cases per script | Log accessibility, mean R² | Original balance, mean R² |
| --- | ---: | ---: |
| V823 | 0.883549 | 0.883548 |
| V824 | 0.870044 | 0.870043 |

Each run held out one simulated case at a time. The target came from a separate field that shared inputs with the predictor. Both formulas worked about equally well. These data give little reason to prefer the exponential definition.

Sources: [v823_​repro_​accessibility_​curvature.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_repro_accessibility_curvature.py) · [accessibility_​curvature_​proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/accessibility_curvature_proof.py) · [V823 · heldout_​accessibility_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_results/heldout_accessibility_scores.csv) · [V824 · heldout_​accessibility_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/proof_results/heldout_accessibility_scores.csv)


## Why the perfect perturbation score has a narrower meaning

In a second test the code defined the proxy by applying a linear difference operator to log accessibility. Subtracting the two proxy values and applying the same operator to the change in the logarithm agree by linearity. All 20 trials in each script scored 1.000. This is a useful arithmetic check.

The enduring distinction is between describing the available states and explaining why a particular change occurs. [V831–V860](v831-ordered-flow.md) tested that distinction directly.

Sources: [V823 · perturbation_​null_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_results/perturbation_null_scores.csv) · [V824 · perturbation_​null_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/proof_results/perturbation_null_scores.csv)


## Repository history

May 20 UTC deposits [0e2e388a](https://github.com/proteinfoldingengine/WetLabEngine/commit/0e2e388a43e818da5b9eb311b6729b27ebdeda9a) and [cb880707](https://github.com/proteinfoldingengine/WetLabEngine/commit/cb8807078b2a43e059e2a9fad777b03b23e6d000). Repository dates do not establish run times.

## Original manuscripts, code, data and visuals

The earlier figures of merit below come from the V822 packet. The two later scripts ran unchanged in separate output directories. Each regenerated two CSV files and one JSON summary, all byte-identical to the May deposits.

| Original artifact | Verified provenance |
| --- | --- |
| [V780_​FINAL_​STEP4_​THEOREM_​STATUS_​FREEZE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V780_FINAL_STEP4_THEOREM_STATUS_FREEZE.md) | Git blob and SHA-256 verified. |
| [V794_​MOMENTUM_​FAILURE_​FREEZE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V794_MOMENTUM_FAILURE_FREEZE.md) | Git blob and SHA-256 verified. |
| [V800_​FINAL_​STEP4_​TENSOR_​BRANCH_​STATUS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V800_FINAL_STEP4_TENSOR_BRANCH_STATUS.md) | Git blob and SHA-256 verified. |
| [V807_​TRANSPORT_​CONSERVATION_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V807_TRANSPORT_CONSERVATION_AUDIT.md) | Git blob and SHA-256 verified. |
| [V809_​HIDDEN_​RESERVOIR_​AUDIT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V809_HIDDEN_RESERVOIR_AUDIT.md) | Git blob and SHA-256 verified. |
| [V811_​ACCESSIBILITY_​GEOMETRY_​INTERPRETATION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V811_ACCESSIBILITY_GEOMETRY_INTERPRETATION.md) | Git blob and SHA-256 verified. |
| [V813_​ACCESSIBILITY_​CURVATURE_​TEST.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V813_ACCESSIBILITY_CURVATURE_TEST.md) | Git blob and SHA-256 verified. |
| [V815_​ACCESSIBILITY_​EVOLUTION_​LAW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V815_ACCESSIBILITY_EVOLUTION_LAW.md) | Git blob and SHA-256 verified. |
| [V816_​ACCESSIBILITY_​EVOLUTION_​POSTMORTEM.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V822_peer_review_packet/V816_ACCESSIBILITY_EVOLUTION_POSTMORTEM.md) | Git blob and SHA-256 verified. |
| [v823_​repro_​accessibility_​curvature.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_repro_accessibility_curvature.py) | Git blob and SHA-256 verified. |
| [V823 · heldout_​accessibility_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_results/heldout_accessibility_scores.csv) | The original script regenerated these bytes exactly. |
| [V823 · perturbation_​null_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_results/perturbation_null_scores.csv) | The original script regenerated these bytes exactly. |
| [v823_​results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V823_reproducibility_packet/v823_results/v823_results.json) | The original script regenerated these bytes exactly. |
| [accessibility_​curvature_​proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/accessibility_curvature_proof.py) | Git blob and SHA-256 verified. |
| [V824 · heldout_​accessibility_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/proof_results/heldout_accessibility_scores.csv) | The original script regenerated these bytes exactly. |
| [V824 · perturbation_​null_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/proof_results/perturbation_null_scores.csv) | The original script regenerated these bytes exactly. |
| [proof_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%20Phase%201/V824_accessibility_curvature_paper_python_proof/proof_results/proof_summary.json) | The original script regenerated these bytes exactly. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_may_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
