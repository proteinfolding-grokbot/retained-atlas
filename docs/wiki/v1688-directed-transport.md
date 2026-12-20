---
title: "V1688 · Does the route matter?"
---

# V1688 · Does the route matter?

Historical detail withheld pending source provenance.

**AR-0009 · Historical simulation · loop interpretation unconfirmed · Original source date 2026-06-07**

The June recombination work asked what a combined system can retain. V1688 asked whether carrying a correction around a loop leaves evidence of its route. The direction of individual steps mattered. The proposed measure did not isolate an effect of the whole route.

**Scientific review:** The June 10 review code reproduced its archived output byte for byte. Its separate linear control uses a different transport rule. The original visualizer was not regenerated.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## 7 June · Read the original figure

[![Eight nodes, directed edges and correction scores](../assets/history/V1688_v4_static_proof.png)](../assets/history/V1688_v4_static_proof.png)

[Watch the original GIF](../assets/history/V1688_v4_holonomy_animation.gif) · [Open the original MP4](../assets/history/V1688_v4_holonomy_animation.mp4)

Follow the eight steps in the lower chart. Multiplying their signed alignment scores gives 0.000193276. The reported defect multiplies the mean absolute correction, 0.541414, by the distance of that product from one. The result is 0.541309. The large number therefore reflects mostly the starting correction scale. The small product still enters the formula.

Sources: [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_Directed_Native_Holonomy_Report.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_Directed_Native_Holonomy_Report.md) · [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/README.md) · [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_cycle_steps.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_cycle_steps.csv) · [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_metrics.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_metrics.json)


## 10 June · What the controls tested

Across 200 generated cases the mean forward–reverse difference was 0.0002362 in the original order and 0.0002343 after shuffling edge weights. Making the steps reciprocal reduced it to about 10⁻¹⁸. This supports directionality at individual edges. The near-equal averages give little evidence that the original order was essential.

The review also compared two four-step paths in 60 trials. Their mean difference was about 9.13 × 10⁻¹⁶. Here each step was a change between orthonormal frames. Adjacent frame matrices cancel, so the result depends only on the endpoints. This control cannot rule out route dependence for the original transport rule. The stronger loop claim remains unresolved.

Sources: [v1688_holonomy_review/V1688_HOLONOMY_REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/V1688_HOLONOMY_REVIEW.md) · [v1688_holonomy_review/v1688_holonomy_proofs.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/v1688_holonomy_proofs.py) · [v1688_holonomy_review/v1688_holonomy_proofs_OUTPUT.txt](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/v1688_holonomy_proofs_OUTPUT.txt)


## Why this changed the question

A directional step, a route-dependent result and a response that must happen are three different claims. The [August three-qubit study](holonomy.md) defined a different loop from pair responses. [Revision 28 §4.34](https://github.com/proteinfoldingengine/WetLabEngine/blob/4946c6aad4adc81ab7671d23d7f9369ef5576192/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md) asks what follows jointly from the specified relationships. Its common lower bound constrains possible scores without requiring the system to reach it. These models share a question. No derivation connects them here.

Sources: [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_colab_one_cell.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_colab_one_cell.py) · [v1688_holonomy_review/V1688_HOLONOMY_REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/V1688_HOLONOMY_REVIEW.md)


## Original manuscripts, code, data and visuals

The original PNG, GIF and MP4 are preserved unchanged. Both animations contain eight frames and were decoded in full. The machine record contains the hashes of 15 original artifacts. The stored run used a previously supplied input. The review generated its own test examples.

| Original artifact | Verified provenance |
| --- | --- |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_Directed_Native_Holonomy_Report.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_Directed_Native_Holonomy_Report.md) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_colab_one_cell.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_colab_one_cell.py) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [v1688_holonomy_review/V1688_HOLONOMY_REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/V1688_HOLONOMY_REVIEW.md) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [v1688_holonomy_review/v1688_holonomy_proofs.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/v1688_holonomy_proofs.py) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [v1688_holonomy_review/v1688_holonomy_proofs_OUTPUT.txt](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v1688_holonomy_review/v1688_holonomy_proofs_OUTPUT.txt) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/README.md) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_antisymmetric_flux.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_antisymmetric_flux.csv) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_continuity.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_continuity.csv) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_cycle_steps.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_cycle_steps.csv) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_edges.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_edges.csv) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_holonomy_animation.gif](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_holonomy_animation.gif) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_holonomy_animation.mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_holonomy_animation.mp4) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_metrics.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_metrics.json) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_nodes.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_nodes.csv) | Git blob matched. Original bytes hashed on 20 December 2026. |
| [Einstein 11 - V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_static_proof.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%2011%20-%20V1688_holonomy_proof_visualizer_v4_package/V1688_holonomy_proof_visualizer_v4_outputs/V1688_v4_static_proof.png) | Git blob matched. Original bytes hashed on 20 December 2026. |

[Return to the Historical Research Archive](index.md).

