---
title: "V1153 · Where the preference entered the model"
---

# V1153 · Where the preference entered the model

**AR-0028 · Historical finite-model study · Original source date 2026-06-03**

Seven histories began with equal weights. After 160 updates almost all the weight belonged to one history. The saved arithmetic explains how that preference accumulated.

**Scientific review:** The original numerical engine regenerated all 1,120 update rows and seven final rows byte for byte. The model specifies the alternatives, costs and update rule. It leaves physical initiation open.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## What moves in the original animation

[![Original V1153 animation showing weight shifting among seven candidate histories](../assets/history/june03/v1153_emergent_pruning.gif)](../assets/history/june03/v1153_emergent_pruning.gif)

Each history started at one seventh. The first saved row already reflects one update. The reference then held 0.803873. Each round multiplies the previous weight by an exponential penalty and normalizes the seven results. The penalty adds source mismatch, order mismatch, flow imbalance, repair cost and loss of accessibility with equal coefficients.

The program sets the exponential scale to 2.2. The winner is determined by accumulated costs along the generated paths. A final snapshot of cost can therefore mislead.

Sources: [v1153_​first_​principles_​recoverable_​pruning_​engine.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_recoverable_pruning_engine.py) · [v1153_​ordered_​update_​history.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_ordered_update_history.csv)


## Why the runner-up lost

[![Original comparison of informational costs over the ordered updates](../assets/history/june03/v1153_informational_potential.png)](../assets/history/june03/v1153_informational_potential.png)

At the end the order-shuffled history actually had a lower instantaneous cost than the reference, about 3.363 against 3.443. Across all 160 updates its cumulative cost was higher by 10.33742. Multiplying that gap by 2.2 and exponentiating its negative gives a weight ratio of about 1.33 × 10⁻¹⁰, matching the table.

The December recount also shows where the preference came from. The runner-up saved 12.201 units on flow imbalance but paid 10.560 more in source mismatch and 10.618 more in repair. The code includes the same mismatch in both terms. They cannot be counted as independent evidence.

The new model replaced the fixed acceptance test with a prescribed weighting rule. The hypothesis still needs an account of why those costs matter and what initiates the next update. [Follow the later recombination experiments](l3-l4-retained-recombination.md).

[v1153 final weights](../assets/history/june03/v1153_final_weights.png)

[v1153 pruning entropy](../assets/history/june03/v1153_pruning_entropy.png)

[v1153 weight trajectories](../assets/history/june03/v1153_weight_trajectories.png)

Sources: [v1153_​final_​state.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_final_state.csv) · [v1153_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_summary.json) · [V1153_​FIRST_​PRINCIPLES_​RECOVERABLE_​PRUNING_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/V1153_FIRST_PRINCIPLES_RECOVERABLE_PRUNING_REPORT.md)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The original graphics retain the authors’ labels. The December recount checks the archived rows. The repository date and experiment number serve different purposes.

| Original artifact | Verified provenance |
| --- | --- |
| [V1153_​FIRST_​PRINCIPLES_​RECOVERABLE_​PRUNING_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/V1153_FIRST_PRINCIPLES_RECOVERABLE_PRUNING_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1153_​emergent_​pruning.gif](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_emergent_pruning.gif) | Original bytes verified against the pinned repository. |
| [v1153_​final_​state.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_final_state.csv) | Original bytes verified against the pinned repository. |
| [v1153_​final_​weights.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_final_weights.png) | Original bytes verified against the pinned repository. |
| [v1153_​informational_​potential.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_informational_potential.png) | Original bytes verified against the pinned repository. |
| [v1153_​ordered_​update_​history.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_ordered_update_history.csv) | Original bytes verified against the pinned repository. |
| [v1153_​pruning_​entropy.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_pruning_entropy.png) | Original bytes verified against the pinned repository. |
| [v1153_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_summary.json) | Original bytes verified against the pinned repository. |
| [v1153_​weight_​trajectories.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_outputs/v1153_weight_trajectories.png) | Original bytes verified against the pinned repository. |
| [v1153_​first_​principles_​recoverable_​pruning_​engine.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1153_first_principles_recoverable_pruning/v1153_first_principles_recoverable_pruning_engine.py) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_june_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
