---
title: "V1011 · A valid history with a scrambled source"
---

# V1011 · A valid history with a scrambled source

**AR-0025 · Historical finite-model study · Original source date 2026-06-03**

After [V997](v997-genesis-pin-audit.md), a history could still pass every check on its origin while the values credited with producing its pattern were in the wrong places. V1011.1 separated the two questions.

**Scientific review:** The saved table contains 280 modeled cases across seven groups. The correction distinguishes the supplied controls. Its thresholds have no independent physical interpretation.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## What the old rule missed

Compare the 40 reference histories with the 40 histories whose source values were shuffled. All 80 passed the geometry comparison, the initial record check and a check on the size of the residual. The old rule admitted both groups.

[![Original V1011.1 plot comparing pattern similarity with source alignment](../assets/history/june03/v1011_1_geometry_vs_source_alignment.png)](../assets/history/june03/v1011_1_geometry_vs_source_alignment.png)

The revised test compared where the source values occurred with where the pattern called for them. The mean source alignment score was about 0.716 for the reference group and 0.018 after shuffling. The new rule kept all 40 reference cases and rejected all 40 shuffled cases. The other five groups each failed the initial record check.

Sources: [V1011_​1_​UPDATE_​EXPLANATION_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/V1011_1_UPDATE_EXPLANATION_REPORT.md) · [v1011_​1_​full_​certification_​results.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_full_certification_results.csv) · [v1011_​1_​full_​certification_​closure_​fix.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_closure_fix.py)


## Why the distinction mattered

V1019 states the logical limit. If two histories have exactly the same visible description but require opposite answers, any rule reading that description alone must give a wrong answer for at least one. Near equality of a numerical score in V1011 is a weaker observation. The exact argument requires equality of the chosen description.

This shifted the hypothesis from checking a starting record to asking whether the retained relationship explains the change. [V1025](v1025-continuity.md) tried to measure that directly.

[![Original source alignment by history type](../assets/history/june03/v1011_1_source_alignment_by_kind.png)](../assets/history/june03/v1011_1_source_alignment_by_kind.png)

[v1011 1 bianchi residual by kind](../assets/history/june03/v1011_1_bianchi_residual_by_kind.png)

[v1011 1 omega similarity by kind](../assets/history/june03/v1011_1_omega_similarity_by_kind.png)

[v1011 bianchi residual by kind](../assets/history/june03/v1011_bianchi_residual_by_kind.png)

[v1011 geometry vs closure](../assets/history/june03/v1011_geometry_vs_closure.png)

[v1011 omega similarity by kind](../assets/history/june03/v1011_omega_similarity_by_kind.png)

Sources: [V1019_​FORMAL_​PROOF_​NOTE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1019_FORMAL_PROOF_NOTE.md) · [v1011_​1_​by_​kind_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_by_kind_summary.csv)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The original graphics retain the authors’ labels. The December recount checks the archived rows. The repository date and experiment number serve different purposes.

| Original artifact | Verified provenance |
| --- | --- |
| [V1019_​FORMAL_​PROOF_​NOTE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/History/V1019_FORMAL_PROOF_NOTE.md) | Original bytes verified against the pinned repository. |
| [V1011_​1_​UPDATE_​EXPLANATION_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/V1011_1_UPDATE_EXPLANATION_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1011_​1_​full_​certification_​closure_​fix.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_closure_fix.py) | Original bytes verified against the pinned repository. |
| [v1011_​1_​bianchi_​residual_​by_​kind.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_bianchi_residual_by_kind.png) | Original bytes verified against the pinned repository. |
| [v1011_​1_​by_​kind_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_by_kind_summary.csv) | Original bytes verified against the pinned repository. |
| [v1011_​1_​full_​certification_​results.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_full_certification_results.csv) | Original bytes verified against the pinned repository. |
| [v1011_​1_​geometry_​vs_​source_​alignment.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_geometry_vs_source_alignment.png) | Original bytes verified against the pinned repository. |
| [v1011_​1_​omega_​similarity_​by_​kind.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_omega_similarity_by_kind.png) | Original bytes verified against the pinned repository. |
| [v1011_​1_​source_​alignment_​by_​kind.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_1_full_certification_package/v1011_1_full_certification_outputs/v1011_1_source_alignment_by_kind.png) | Original bytes verified against the pinned repository. |
| [v1011_​bianchi_​residual_​by_​kind.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_bianchi_closure_audit/v1011_bianchi_closure_outputs/v1011_bianchi_residual_by_kind.png) | Original bytes verified against the pinned repository. |
| [v1011_​geometry_​vs_​closure.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_bianchi_closure_audit/v1011_bianchi_closure_outputs/v1011_geometry_vs_closure.png) | Original bytes verified against the pinned repository. |
| [v1011_​omega_​similarity_​by_​kind.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%205/v1011_bianchi_closure_audit/v1011_bianchi_closure_outputs/v1011_omega_similarity_by_kind.png) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_june_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
