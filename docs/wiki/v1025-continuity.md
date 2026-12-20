---
title: "V1025–V1089 · What does a smaller error mean?"
---

# V1025–V1089 · What does a smaller error mean?

**AR-0026 · Historical finite-model study · Original source date 2026-06-03**

The ordering of the results reversed when the researchers measured error relative to the size of the change. The choice of denominator determined what the test rewarded.

**Scientific review:** December recount of 1,080 saved transitions. The near-zero condition failed. Later statements about retained order refer to separate finite examples.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Read the two columns together

V1025 compared the actual change in a source with the change predicted by the model’s flow. It measured the mismatch twice, first in raw units and then divided by the size of the source change with a small numerical offset.

| Mean over saved transitions | Raw error | Relative error |
| --- | ---: | ---: |
| Model updates, 360 | 149.177 | 0.411 |
| Two control groups, 720 | 0.685 | 10.365 |

[![Original comparison of normalized continuity error by control type](../assets/history/june03/v1025_native_continuity_by_kind.png)](../assets/history/june03/v1025_native_continuity_by_kind.png)

Small changes can have small absolute errors while most of the change remains unexplained. The reference group did better on relative error. The authors explicitly marked the near-zero test false. Relative success left an unexplained residual.

Sources: [v1025_​native_​continuity_​results.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure_outputs/v1025_native_continuity_results.csv) · [v1025_​native_​continuity_​closure.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure.py) · [v1025_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure_outputs/v1025_summary.json)


## Which distinctions should survive a change of order?

V1041 reported complete overlap of the retained patterns across the tested reorderings. V1042 allowed deletion, duplication or distortion of content. Minimum overlap with the original fell to 0.020986.

V1089 narrowed the claim again. The tested pair information could preserve a nonnegative collection while losing sequence order. Even the signed triples (−2, 1, 1) and (−1, −1, 2) collided under the study’s pair summary. Counting signs distinguishes this example. Recovering a collection and recovering its history are different tasks.

The [V1152 films](v1152-holdout.md) brought those checks together. A reserved set of valid examples then exposed the cost of strict screening.

Sources: [V1041_​GAUGE_​LIKE_​PRUNING_​EQUIVALENCE_​CLASSES_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1041_GAUGE_LIKE_PRUNING_EQUIVALENCE_CLASSES_REPORT.md) · [V1042_​BROKEN_​GAUGE_​PRUNING_​TEST_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1042_BROKEN_GAUGE_PRUNING_TEST_REPORT.md) · [V1089_​FINAL_​DOMAIN_​SEPARATED_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1089_FINAL_DOMAIN_SEPARATED_REPORT.md)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The original graphics retain the authors’ labels. The December recount checks the archived rows. The repository date and experiment number serve different purposes.

| Original artifact | Verified provenance |
| --- | --- |
| [V1041_​GAUGE_​LIKE_​PRUNING_​EQUIVALENCE_​CLASSES_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1041_GAUGE_LIKE_PRUNING_EQUIVALENCE_CLASSES_REPORT.md) | Original bytes verified against the pinned repository. |
| [V1042_​BROKEN_​GAUGE_​PRUNING_​TEST_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1042_BROKEN_GAUGE_PRUNING_TEST_REPORT.md) | Original bytes verified against the pinned repository. |
| [V1089_​FINAL_​DOMAIN_​SEPARATED_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1089_FINAL_DOMAIN_SEPARATED_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1025_​native_​continuity_​closure.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure.py) | Original bytes verified against the pinned repository. |
| [v1025_​native_​continuity_​by_​kind.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure_outputs/v1025_native_continuity_by_kind.png) | Original bytes verified against the pinned repository. |
| [v1025_​native_​continuity_​results.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure_outputs/v1025_native_continuity_results.csv) | Original bytes verified against the pinned repository. |
| [v1025_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%206/v1025_native_continuity_closure_package/v1025_native_continuity_closure_outputs/v1025_summary.json) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_june_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
