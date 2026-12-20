---
title: "V513 · Which capacity can be used?"
---

# V513 · Which capacity can be used?

Historical detail withheld pending source provenance.

**AR-0012 · Historical synthetic model · conditional results · Original source date 2026-05-14**

V513 separated a stored reserve from an additional capacity whose use depends on bottlenecks and repair cost. The original proposal makes a specific choice about how to combine those limitations. Its simulation lets us check what that choice predicts.

**Scientific review:** The 20 December 2026 replay of the efficiency script matched all 21 candidate rows by regime and name to within 9 × 10⁻¹⁴ in absolute value, with identical missing values. All four generated charts matched pixel for pixel in RGB. File bytes differed. The original infographic is preserved separately.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package) · [Machine-readable archive](../historical-recoveries.json)

## The proposed rule

[![Original V513 proposal and its stated proof goals](../assets/history/v513/v513_gap_closure_infographic.png)](../assets/history/v513/v513_gap_closure_infographic.png)

The model combines component efficiencies with a weighted harmonic mean and reduces the result by an exponential repair penalty. A weak component can sharply limit the combined efficiency. The formal report leaves uniqueness and several proof assumptions open.

[![Candidate efficiencies compared with the simulated target](../assets/history/v513/eta_vs_true.png)](../assets/history/v513/eta_vs_true.png)

The target efficiency and one candidate call the same function. Its perfect R² in all three regimes is an expected consistency check.

Sources: [V513_FORMAL_THEOREM_PACKAGE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/V513_FORMAL_THEOREM_PACKAGE.md) · [v513_eta_proof_harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_harness.py)


## A different question changes the ranking

[![Reserve agreement for seven candidates across three regimes](../assets/history/v513/candidate_comparison.png)](../assets/history/v513/candidate_comparison.png)

[![Original reserve accounting comparison](../assets/history/v513/reserve_accounting.png)](../assets/history/v513/reserve_accounting.png)

In the adversarial regime the harmonic rule with repair gave reserve R² ≈ 0.99959. But when the task was to rank failures, its AUC was 0.990045. The geometric and product entries both reached 0.992826. The code evaluates the same weighted product in two ways, directly and through logarithms. These two rows count as one mathematical alternative. These are small descriptive differences on simulated labels. They do not establish a statistically superior rule.

[![Coefficient recovery error across the three simulated regimes](../assets/history/v513/ood_stability.png)](../assets/history/v513/ood_stability.png)

The failure labels themselves use simulated reserve and repair burden. Recovering a known formula, estimating a coefficient and ranking failures therefore answer different questions.

Sources: [v513_eta_proof_outputs/RESULTS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/RESULTS.md) · [v513_eta_proof_outputs/regime_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/regime_summary.csv) · [v513_eta_proof_outputs/summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/summary.csv)


## Why the distinction matters

[V505](v505-localized-defects.md) tested whether a known local term could be recovered. The [later reserve audit](recoverability-framework.md) showed how a hidden repair burden could still earn a positive score. [Revision 28 §4.36](genesis-pin-research-progress.md) asks what a specified quantum receiver could access under a preservation constraint. The historical model motivates the question. Its efficiency formula supplies no quantum channel or mechanism for starting an interaction.

Sources: [V513_FORMAL_THEOREM_PACKAGE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/V513_FORMAL_THEOREM_PACKAGE.md) · [v513_eta_proof_harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_harness.py)


## Original manuscripts, code, data and visuals

The date records the package commit in UTC. All five original PNGs are preserved without modification. The machine archive includes Git IDs and SHA-256 hashes. The replay used the specified script only.

| Original artifact | Verified provenance |
| --- | --- |
| [README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/README.md) | Original bytes matched the pinned Git blob. |
| [V513_FORMAL_THEOREM_PACKAGE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/V513_FORMAL_THEOREM_PACKAGE.md) | Original bytes matched the pinned Git blob. |
| [V513_GROK_UPDATE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/V513_GROK_UPDATE.md) | Original bytes matched the pinned Git blob. |
| [V513_Gap_Closure_Report.docx](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/V513_Gap_Closure_Report.docx) | Original bytes matched the pinned Git blob. |
| [retained_geometry_big_colab_run.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/retained_geometry_big_colab_run.py) | Original bytes matched the pinned Git blob. |
| [retained_geometry_proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/retained_geometry_proof.py) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_harness.py) | Original bytes matched the pinned Git blob. |
| [v513_gap_closure_demo.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_gap_closure_demo.py) | Original bytes matched the pinned Git blob. |
| [v513_gap_closure_infographic.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_gap_closure_infographic.png) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/RESULTS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/RESULTS.md) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/candidate_comparison.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/candidate_comparison.png) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/eta_vs_true.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/eta_vs_true.png) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/ood_stability.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/ood_stability.png) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/regime_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/regime_summary.csv) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/reserve_accounting.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/reserve_accounting.png) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/summary.csv) | Original bytes matched the pinned Git blob. |
| [v513_eta_proof_outputs/summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v513_formal_theorem_package/v513_eta_proof_outputs/summary.json) | Original bytes matched the pinned Git blob. |

[Return to the Historical Research Archive](index.md).

