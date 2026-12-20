---
title: "V723–V724 · What can a disturbance reveal?"
---

# V723–V724 · What can a disturbance reveal?

Historical detail withheld pending source provenance.

**AR-0013 · Historical synthetic model · conditional results · Original source date 2026-05-18**

Two simulated systems could share a history and still respond differently to the same disturbance. The key to interpreting the result was knowing exactly where the model introduced that difference.

**Scientific review:** On 20 December 2026 the V724 script reproduced all eight CSV tables within absolute and relative tolerances of 1e-10. File bytes differed. V723 is documented from the source and report. The report was prepared for review. This replay checks reproducibility only.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs) · [Machine-readable archive](../historical-recoveries.json)

## Why the earlier success was ambiguous

[V513](v513-usable-reserve.md) had separated calculating a reserve from predicting failure. V722 raised a related problem. According to the original report, changing restoration capacity altered the whole trajectory. Even passive measures separated the groups. A successful classifier could simply have recognized the different starting histories.

V723 reused one passive trajectory for both members of each pair. The capacity parameter entered during relaxation after a supplied disturbance. V724 then allowed the two capacity ranges to overlap and added saturation, fatigue and random stalls.

Sources: [V723_V724_PEER_REVIEW_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md) · [V724_OBSERVATION_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V724_OBSERVATION_REPORT.md) · [config.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/config.json) · [v723_passive_equivalent_recoverability_audit.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v723_passive_equivalent_recoverability_audit.py) · [v724_stress_test_recoverability_audit.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v724_stress_test_recoverability_audit.py)


## What the probe could distinguish

The simulation assigned high and low capacity labels. It calibrated the restoration deficit against 24 reference runs. A larger standardized deficit means poorer recovery. In **44 of 48 held-out pairs** the low-capacity member had the larger deficit. Four pairs went against that expectation. The passive mean distance was identical within every pair by construction.

[![Paired restoration differences compared with the zero passive differences](../assets/history/v724/paired_delta_adm_z_vs_passive.png)](../assets/history/v724/paired_delta_adm_z_vs_passive.png)

The pooled ranking question is different. Across all 96 held-out runs, the active score reached **ROC AUC 0.845** against **0.500** for passive mean distance. That comparison includes runs from different pairs. The assigned labels describe the simulation conditions, not observed physical failures.

[![Overlap of the two restoration deficit distributions](../assets/history/v724/adm_z_distribution.png)](../assets/history/v724/adm_z_distribution.png)

[![Active and passive ranking curves](../assets/history/v724/roc_specificity_comparison.png)](../assets/history/v724/roc_specificity_comparison.png)

Sources: [audit_log.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/audit_log.csv) · [heldout_test_log.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/heldout_test_log.csv) · [paired_counterfactual_deltas.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/paired_counterfactual_deltas.csv) · [perturbation_family_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/perturbation_family_summary.csv) · [probe_log.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/probe_log.csv) · [summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/summary.json) · [summary_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/summary_metrics.csv)


## Where the distinction weakened

The separation depended on the capacity gap and on how recovery was observed. At 3, 6, 10 and 14 relaxation steps, active AUC was 0.667, 0.778, 0.694 and 0.833. The dip at 10 steps matters. Damping changed too, and each setting used just 12 runs. These data cannot isolate the effect of waiting longer.

[![Nonmonotonic ranking performance as damping and duration change](../assets/history/v724/window_sweep.png)](../assets/history/v724/window_sweep.png)

[![Ranking performance across imposed capacity gaps](../assets/history/v724/k_gap_sweep.png)](../assets/history/v724/k_gap_sweep.png)

Sources: [k_gap_sweep.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/k_gap_sweep.csv) · [window_sweep.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/window_sweep.csv)


## How this changes the reading of Revision 28

The historical lesson for the hypothesis is to ask which operation can expose a distinction and what the experiment had to supply. Here the model supplied both the hidden capacity and the probe. A passive tie alone could never establish that the systems had equal capacity. The experiment leaves the origin of the interaction open.

[Revision 28 §4.37](genesis-pin-research-progress.md) applies a related check to a separate quantum question. Pure density operators on their own joint support cannot realize the common nonzero centered-square line required by the cited results. The analogy is methodological. The May simulation establishes no quantum theorem or spontaneous trigger.

Sources: [V723_V724_PEER_REVIEW_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md)


## Original manuscripts, code, data and visuals

All five V724 plots retain their original bytes. The source folder also contains separate media, including a V721 clip. These are excluded from the V724 figure set.

| Original artifact | Verified provenance |
| --- | --- |
| [V723_PEER_REVIEW_README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V723_PEER_REVIEW_README.md) | Matched the original Git blob. |
| [V723_V724_PEER_REVIEW_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md) | Matched the original Git blob. |
| [V724_OBSERVATION_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V724_OBSERVATION_REPORT.md) | Matched the original Git blob. |
| [adm_z_distribution.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/adm_z_distribution.png) | Matched the original Git blob. |
| [audit_log.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/audit_log.csv) | Matched the original Git blob. |
| [config.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/config.json) | Matched the original Git blob. |
| [heldout_test_log.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/heldout_test_log.csv) | Matched the original Git blob. |
| [k_gap_sweep.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/k_gap_sweep.csv) | Matched the original Git blob. |
| [k_gap_sweep.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/k_gap_sweep.png) | Matched the original Git blob. |
| [paired_counterfactual_deltas.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/paired_counterfactual_deltas.csv) | Matched the original Git blob. |
| [paired_delta_adm_z_vs_passive.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/paired_delta_adm_z_vs_passive.png) | Matched the original Git blob. |
| [perturbation_family_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/perturbation_family_summary.csv) | Matched the original Git blob. |
| [probe_log.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/probe_log.csv) | Matched the original Git blob. |
| [roc_specificity_comparison.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/roc_specificity_comparison.png) | Matched the original Git blob. |
| [summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/summary.json) | Matched the original Git blob. |
| [summary_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/summary_metrics.csv) | Matched the original Git blob. |
| [v723_passive_equivalent_recoverability_audit.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v723_passive_equivalent_recoverability_audit.py) | Matched the original Git blob. |
| [v724_stress_test_recoverability_audit.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v724_stress_test_recoverability_audit.py) | Matched the original Git blob. |
| [window_sweep.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/window_sweep.csv) | Matched the original Git blob. |
| [window_sweep.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/window_sweep.png) | Matched the original Git blob. |

[Return to the Historical Research Archive](index.md).

