---
title: "V1209–1215 · A better average can still pick the wrong history"
---

# V1209–1215 · A better average can still pick the wrong history

**AR-0031 · Historical finite-model study · Original source date 2026-06-03**

The [V1153 experiment](v1153-weights.md) assigned weights to competing histories. V1211 raised a circularity concern. If a rule rewards agreement between source and flow, what can an improved agreement score tell us?

**Scientific review:** The five diagnostics share simulated data. Their agreement supports transfer across measures within this model. It does not establish a physical selection law or explain why an interaction starts.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## What changed after internal review

[![V1153 original trajectories of competing weights](../assets/history/june03/v1153_weight_trajectories.png)](../assets/history/june03/v1153_weight_trajectories.png)

The original V1153 curves show how the weights evolved in the earlier model. V1209 narrowed the claim and V1210 prepared an adversarial review. V1211 was an internal rehearsal. It asked whether the apparent gain simply repeated the training objective.

V1212 proposed evaluating the weighted result with five measures excluded from the scoring rule. V1213 records an upgrade from “WEAK PASS” to “PASS” for the tested simulations alone. This was an internal assessment.

Sources: [V1209_​CLAIM_​HARDENED_​BRIDGE_​MANUSCRIPT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1209_artifacts/V1209_CLAIM_HARDENED_BRIDGE_MANUSCRIPT.md) · [V1210_​ADVERSARIAL_​CHECKLIST.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1210_external_adversarial_audit_package/V1210_ADVERSARIAL_CHECKLIST.md) · [V1211_​INTERNAL_​ADVERSARIAL_​DRY_​RUN_​REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1211_artifacts/V1211_INTERNAL_ADVERSARIAL_DRY_RUN_REVIEW.md) · [V1212_​ANTI_​TAUTOLOGY_​TEST_​PLAN.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1211_artifacts/V1212_ANTI_TAUTOLOGY_TEST_PLAN.md) · [V1213_​CLAIM_​CARD.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1213_artifacts/V1213_CLAIM_CARD.md) · [v1213_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1213_artifacts/v1213_summary.json)


## Two different questions for the same seven histories

On December 20 we reran V1215 unchanged. Each of 36 cases reused the same seven candidates twice. One run gave the closure penalty zero weight. The other penalized an imbalance between source and flow. The diagnostics measured the weighted combination. A separate check asked which single candidate received the most weight.

| Replay measure | Without penalty | With penalty |
|---|---:|---:|
| Mean weight on valid history | 0.1755 | 0.4939 |
| Valid history ranked first | 7/36 | 18/36 |
| Nonlinear error | 0.6771 | 0.0921 |
| Spectral error | 4.3970 | 0.4755 |
| Derivative error | 0.7038 | 0.0323 |
| Lagged error | 0.5853 | 0.0926 |
| Mutual proxy error | 2.0257 | 1.5494 |

Each of the five errors fell in all 36 pairs. All seven earlier valid winners stayed first and eleven more moved into first place. In the other 18 cases the mixture improved on every measure while an invalid candidate still ranked first.

This separates a more consistent collective pattern from recovery of its generating history. The later question in Revision 28 is narrower still. Which distinctions can a receiver actually register, and what would make it respond? The simulations supply the weighting operation.

[Paired results](../assets/history/transfer-replay/v1215_case_diagnostics.csv) · [All 504 candidate weights](../assets/history/transfer-replay/v1215_candidate_weights.csv)

Sources: [v1215_​clean_​room_​supported_​bridge_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1215_clean_room_supported_bridge_package/v1215_clean_room_supported_bridge_harness.py) · [README_​V1215.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1215_clean_room_supported_bridge_package/README_V1215.md) · [V1215_​REVIEWER_​INSTRUCTIONS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1215_clean_room_supported_bridge_package/V1215_REVIEWER_INSTRUCTIONS.md)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

June 3 marks the repository deposit. Earlier figures retain their original version labels. Linked replay tables were generated on December 20, 2026.

| Original artifact | Verified provenance |
| --- | --- |
| [v1153_​weight_​trajectories.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_weight_trajectories.png) | Original bytes verified against the pinned repository. |
| [V1209_​CLAIM_​HARDENED_​BRIDGE_​MANUSCRIPT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1209_artifacts/V1209_CLAIM_HARDENED_BRIDGE_MANUSCRIPT.md) | Original bytes verified against the pinned repository. |
| [V1210_​ADVERSARIAL_​CHECKLIST.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1210_external_adversarial_audit_package/V1210_ADVERSARIAL_CHECKLIST.md) | Original bytes verified against the pinned repository. |
| [V1211_​INTERNAL_​ADVERSARIAL_​DRY_​RUN_​REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1211_artifacts/V1211_INTERNAL_ADVERSARIAL_DRY_RUN_REVIEW.md) | Original bytes verified against the pinned repository. |
| [V1212_​ANTI_​TAUTOLOGY_​TEST_​PLAN.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1211_artifacts/V1212_ANTI_TAUTOLOGY_TEST_PLAN.md) | Original bytes verified against the pinned repository. |
| [V1213_​CLAIM_​CARD.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1213_artifacts/V1213_CLAIM_CARD.md) | Original bytes verified against the pinned repository. |
| [v1213_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1213_artifacts/v1213_summary.json) | Original bytes verified against the pinned repository. |
| [README_​V1215.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1215_clean_room_supported_bridge_package/README_V1215.md) | Original bytes verified against the pinned repository. |
| [V1215_​REVIEWER_​INSTRUCTIONS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1215_clean_room_supported_bridge_package/V1215_REVIEWER_INSTRUCTIONS.md) | Original bytes verified against the pinned repository. |
| [v1215_​clean_​room_​supported_​bridge_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1215_clean_room_supported_bridge_package/v1215_clean_room_supported_bridge_harness.py) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_transfer_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
