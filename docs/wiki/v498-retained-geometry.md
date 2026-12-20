---
title: "V498 · What did the network geometry predict?"
---

# V498 · What did the network geometry predict?

Historical detail withheld pending source provenance.

**AR-0010 · Historical synthetic model · conditional results · Original source date 2026-05-14**

V498 asked whether stress relative to available capacity could help predict where a network would deform. It made that question measurable across six simulated families. The code also built the proposed relationship into the simulated observations.

**Scientific review:** The original seed-498 script reproduced all 30 output files byte for byte on 20 December 2026. This is a reproducibility check, not an independent test against physical measurements.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package) · [Machine-readable archive](../historical-recoveries.json)

## How to read the figures

[![Aggregate stress relative to reserve and metric deformation](../assets/history/v498/aggregate_source_ratio_metric.png)](../assets/history/v498/aggregate_source_ratio_metric.png)

The script starts with a graph and assigns stress, memory, repair and a reserve of usable capacity. It computes a predicted deformation. It then adds a network-specific term and random noise to that prediction to generate the quantity labeled observed.

[![Predicted and simulated curvature-like scores](../assets/history/v498/aggregate_metric_curvature.png)](../assets/history/v498/aggregate_metric_curvature.png)

The curvature score is a proxy for local changes in network distances and concentration. Here too the simulated observation starts from the predictor. The tight diagonal measures how much of that built-in pattern survives the added variation. It cannot establish that physical geometry arises this way.

Sources: [V498_FORMAL_RETAINED_GEOMETRY_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/V498_FORMAL_RETAINED_GEOMETRY_REPORT.md) · [v498_retained_geometry_proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_retained_geometry_proof.py)


## Where the model was weakest

[![Original summary scores for the six network families](../assets/history/v498/v498_summary_bars.png)](../assets/history/v498/v498_summary_bars.png)

| Network | Deformation R² | Curvature proxy R² | Original figures |
|---|---:|---:|---|
| Lattice | 0.876 | 0.816 | [Network](../assets/history/v498/geometry_lattice.png) · [Load](../assets/history/v498/source_ratio_metric_lattice.png) · [Curvature](../assets/history/v498/curvature_consistency_lattice.png) · [Defects](../assets/history/v498/defect_law_lattice.png) |
| Random geometric | 0.754 | 0.480 | [Network](../assets/history/v498/geometry_random_geometric.png) · [Load](../assets/history/v498/source_ratio_metric_random_geometric.png) · [Curvature](../assets/history/v498/curvature_consistency_random_geometric.png) · [Defects](../assets/history/v498/defect_law_random_geometric.png) |
| Scale free | 0.952 | 0.920 | [Network](../assets/history/v498/geometry_scale_free.png) · [Load](../assets/history/v498/source_ratio_metric_scale_free.png) · [Curvature](../assets/history/v498/curvature_consistency_scale_free.png) · [Defects](../assets/history/v498/defect_law_scale_free.png) |
| Small world | 0.921 | 0.878 | [Network](../assets/history/v498/geometry_small_world.png) · [Load](../assets/history/v498/source_ratio_metric_small_world.png) · [Curvature](../assets/history/v498/curvature_consistency_small_world.png) · [Defects](../assets/history/v498/defect_law_small_world.png) |
| Tree with loops | 0.971 | 0.939 | [Network](../assets/history/v498/geometry_tree_with_loops.png) · [Load](../assets/history/v498/source_ratio_metric_tree_with_loops.png) · [Curvature](../assets/history/v498/curvature_consistency_tree_with_loops.png) · [Defects](../assets/history/v498/defect_law_tree_with_loops.png) |
| Fragmented | 0.863 | 0.728 | [Network](../assets/history/v498/geometry_fragmented.png) · [Load](../assets/history/v498/source_ratio_metric_fragmented.png) · [Curvature](../assets/history/v498/curvature_consistency_fragmented.png) · [Defects](../assets/history/v498/defect_law_fragmented.png) |

The random geometric network had the weakest curvature agreement (R² ≈ 0.480), while the tree with loops had the strongest (≈ 0.939). Defect localization scored at least 0.9995 by AUC in every family. The label generator used the same defect score as the predictor, so near-perfect ranking is weak evidence for a new mechanism.

Sources: [v498_outputs/V498_RUN_RESULTS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/V498_RUN_RESULTS.md) · [v498_outputs/v498_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/v498_summary.csv) · [v498_outputs/v498_summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/v498_summary.json)


## From a fitted response to a constraint

The [later May reserve audit](recoverability-framework.md) asked whether a nominal reserve could actually be used after repair costs. A rule-breaking example still earned a positive score. Both records illustrate why a favorable score needs a comparison that can expose a failed assumption.

[Revision 28 §4.36](https://github.com/proteinfoldingengine/WetLabEngine/blob/85178fb9b770b9d08724e59dd888ac4f0b27cd9c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md) asks a narrower question in a distinct quantum model. Given a specified channel geometry, how much distinguishability can reach a receiver while the source retains a tested contrast? The bound constrains possible responses. It does not make a response occur. V498 provides historical motivation, not a derivation of that bound.

Sources: [V498_FORMAL_RETAINED_GEOMETRY_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/V498_FORMAL_RETAINED_GEOMETRY_REPORT.md) · [v498_retained_geometry_proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_retained_geometry_proof.py)


## Original manuscripts, code, data and visuals

The date records the report commit in UTC. The wiki preserves all 27 original plots unchanged. The three aggregate plots appear above. The table links four plots for each network family. Original code, reports and outputs are linked below.

| Original artifact | Verified provenance |
| --- | --- |
| [README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/README.md) | Original Git blob matched. |
| [V498_FORMAL_RETAINED_GEOMETRY_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/V498_FORMAL_RETAINED_GEOMETRY_REPORT.md) | Original Git blob matched. |
| [V498_GROK_UPDATE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/V498_GROK_UPDATE.md) | Original Git blob matched. |
| [v498_retained_geometry_proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_retained_geometry_proof.py) | Original Git blob matched. |
| [v498_outputs/V498_RUN_RESULTS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/V498_RUN_RESULTS.md) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/aggregate_metric_curvature.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/aggregate_metric_curvature.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/aggregate_source_ratio_metric.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/aggregate_source_ratio_metric.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/curvature_consistency_fragmented.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/curvature_consistency_fragmented.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/curvature_consistency_lattice.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/curvature_consistency_lattice.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/curvature_consistency_random_geometric.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/curvature_consistency_random_geometric.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/curvature_consistency_scale_free.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/curvature_consistency_scale_free.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/curvature_consistency_small_world.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/curvature_consistency_small_world.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/curvature_consistency_tree_with_loops.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/curvature_consistency_tree_with_loops.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/defect_law_fragmented.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/defect_law_fragmented.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/defect_law_lattice.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/defect_law_lattice.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/defect_law_random_geometric.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/defect_law_random_geometric.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/defect_law_scale_free.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/defect_law_scale_free.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/defect_law_small_world.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/defect_law_small_world.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/defect_law_tree_with_loops.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/defect_law_tree_with_loops.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/geometry_fragmented.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/geometry_fragmented.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/geometry_lattice.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/geometry_lattice.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/geometry_random_geometric.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/geometry_random_geometric.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/geometry_scale_free.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/geometry_scale_free.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/geometry_small_world.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/geometry_small_world.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/geometry_tree_with_loops.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/geometry_tree_with_loops.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/source_ratio_metric_fragmented.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/source_ratio_metric_fragmented.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/source_ratio_metric_lattice.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/source_ratio_metric_lattice.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/source_ratio_metric_random_geometric.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/source_ratio_metric_random_geometric.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/source_ratio_metric_scale_free.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/source_ratio_metric_scale_free.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/source_ratio_metric_small_world.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/source_ratio_metric_small_world.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/source_ratio_metric_tree_with_loops.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/source_ratio_metric_tree_with_loops.png) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/v498_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/v498_summary.csv) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/v498_summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/v498_summary.json) | Original Git blob matched. Replay identical byte for byte. |
| [v498_outputs/v498_summary_bars.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v498_retained_geometry_formal_report_package/v498_outputs/v498_summary_bars.png) | Original Git blob matched. Replay identical byte for byte. |

[Return to the Historical Research Archive](index.md).

