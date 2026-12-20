---
title: "V1476–1480 · Could a good diagnostic guide a repair?"
---

# V1476–1480 · Could a good diagnostic guide a repair?

**AR-0032 · Historical finite-model study · Original source date 2026-06-06**

[V1215](v1215-closure-test.md) showed that a weighted mixture could improve while the wrong history won. The June 6 deposit takes up a related question. Could a local error score tell the model how to change? The recovered files leave a gap between these experiments.

**Scientific review:** These are synthetic histories. The model first decides which histories are admissible. Only then can its update run. The controls test that gate, so they cannot establish how the update would behave on a bad history.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Ten apparent gains at the limit of precision

V1476 tested a local measure called H. Three valid histories passed. The admission rule excluded all 24 altered histories before H was measured. V1477 then fed the local discrepancy back into the model. None of its 54 rows recorded an improvement in H.

Ten rows did flag an improvement in closure. Every one went from 0.5 to 0.5000000000000001, the next representable value in double precision. The original labels remain in the CSV. The numbers provide no convincing evidence of a useful gain. All 15 grouped settings failed the combined test.

Sources: [v1476_​frozen_​local_​h_​null_​resistance.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1476_frozen_local_h_null_resistance.zip) · [v1477_​local_​h_​coupling_​backreaction.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1477_local_h_coupling_backreaction.zip)


## A lower cost with the same closure

V1478 compared four ways to weight a combined cost, called the action. V1479 fixed the selected weights and ran the update on three admitted histories. In each one H fell and the recorded flow residual stayed at zero.

| History | Action before | Action after | Closure before and after |
|---|---:|---:|---:|
| Full valid | 0.70788 | 0.46692 | 0.5 |
| Weak repair | 0.70788 | 0.46692 | 0.5 |
| Neutral heavy | 0.70997 | 0.49273 | 0.5 |

The gate stopped all 18 altered histories before the action ran. V1480 treated retained identity and event order as prerequisites for the model’s geometry. That left a practical test for [multiple sources](v1482-source-binding.md). Would a history still pass if someone exchanged its sources?

Sources: [v1478_​minimal_​variational_​action_​search.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1478_minimal_variational_action_search.zip) · [v1479_​frozen_​action_​null_​test.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1479_frozen_action_null_test.zip) · [v1480_​minimal_​law_​closure_​report.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1480_minimal_law_closure_report.zip)


## Repository history

June 6 is the UTC deposit date at [e08ee219](https://github.com/proteinfoldingengine/WetLabEngine/commit/e08ee2192aaf5e3070dc357bd580e917dede55e9). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 6 deposit preserves the authors’ simulation labels. The December 20 recount uses stored rows and formulas. It is an internal check.

| Original artifact | Verified provenance |
| --- | --- |
| [v1476_​frozen_​local_​h_​null_​resistance.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1476_frozen_local_h_null_resistance.zip) | Original bytes verified against the pinned repository. |
| [v1477_​local_​h_​coupling_​backreaction.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1477_local_h_coupling_backreaction.zip) | Original bytes verified against the pinned repository. |
| [v1478_​minimal_​variational_​action_​search.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1478_minimal_variational_action_search.zip) | Original bytes verified against the pinned repository. |
| [v1479_​frozen_​action_​null_​test.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1479_frozen_action_null_test.zip) | Original bytes verified against the pinned repository. |
| [v1480_​minimal_​law_​closure_​report.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%208%20v1638_full_stack_retained_bridge_l123_package/History/v1480_minimal_law_closure_report.zip) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_order_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
