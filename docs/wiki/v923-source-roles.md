---
title: "V923 · Two identical endpoints, two different answers"
---

# V923 · Two identical endpoints, two different answers

**AR-0021 · Finite classification experiment · Original source date 2026-05-22**

In one run an active repair rule began in an acceptable state and had nothing to do. In another, a passive rule simply held that state. Both ended where they began. What information would let a later reader tell them apart?

**Scientific review:** Exact recount on 840 archived records. Three source roles suffice and two fail under the chosen five observation categories. The target labels themselves depend on how the cases were generated.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203) · [Machine-readable archive](../historical-recoveries.json)

## Look first at the rows that never moved

Open lines 59 and 73 of the CSV, counting the header as line 1. Both use seed 15011, size 18 and the same prealigned low-energy geometry. The script recorded zero steps and zero accepted steps in each.

| CSV line | Mode supplied to the model | Interpretation assigned in the table |
| ---: | --- | --- |
| 59 | defect_forced | Active, already inside the acceptable region |
| 73 | passive_hold | Passive, remained inside the region |

**December recount.** Compare the first 26 fields except the mode, keeping all other values exactly as written. This yields 722 distinct groups. Ten groups contain conflicting labels, covering 60 rows. Each contains four instances of one answer and two of another. Excluding the mode matters. Including it would give the reader information about the source.

Sources: [v923_​ternary_​endpoint_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_ternary_endpoint_scores.csv)


## What the original film reveals

<video controls playsinline preload="metadata" poster="../../assets/history/v923/v923_geometry_information_bridge_full_stack.png" aria-label="Original V923 film separating 840 records into three supplied source roles" style="width:100%;height:auto" src="../../assets/history/v923/v923_full_stack_geometry_information_animation.mp4"></video>

[Open the original six-second film](../assets/history/v923/v923_full_stack_geometry_information_animation.mp4) · [Full-size still](../assets/history/v923/v923_geometry_information_bridge_full_stack.png) · [Four comparisons](../assets/history/v923/v923_lift_ladder_full_stack.png)

Follow the colors across the two panels. Color already reveals which role the program assigned. The animation arranges observations in groups and spreads the points for visibility. On the right the supplied roles occupy heights 0, 1 and 2. That separation is a plotting choice. The points are records, and their height has no measured physical distance or duration.

Sources: [V923_​FULL_​STACK_​ANIMATION_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_animation/run/V923_FULL_STACK_ANIMATION_REPORT.md) · [v923_​full_​stack_​geometry_​information_​animation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_animation/v923_full_stack_geometry_information_animation.py)


## Why two labels inevitably missed at least 70 cases

The May test reduced each observation to one of five categories. Inside the largest category, 438 records required three answers, occurring 212, 172 and 54 times. In the 200 stationary records the three counts were 120, 64 and 16. A decoder with only two source labels can give at most two answers per category. Even the best choice must miss at least 54 + 16 = 70 cases.

[![Best classification accuracy by number of source symbols, reaching one at three symbols](../assets/history/v923/v923_accuracy_by_symbol_count.png)](../assets/history/v923/v923_accuracy_by_symbol_count.png)

The original program compared all 15 ways of grouping four source families. For each category and symbol it returned the most frequent answer on the same rows. The best error totals were **312, 70, 0 and 0** for one through four symbols. Exactly one of the six three-way groupings worked. It combined passive and structured sources, leaving active and rejected or broken sources separate.

The 70-error bound applies to the five-category summary. The 60 rows in the December recount answer a separate question about the more detailed fields. Neither count proves that every possible description needs three labels.

Sources: [v923_​all_​source_​role_​partitions.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_all_source_role_partitions.csv) · [v923_​observable_​quotient_​only_​collision_​groups.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_observable_quotient_only_collision_groups.csv) · [v923_​full_​stack_​source_​role_​closure_​proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/v923_full_stack_source_role_closure_proof.py)


## Did the five observation categories already reveal a source clue?

**December control on the archived table.** One category explicitly names a structured origin. All ten entries in it are structured sources outside the accepted region. The other outside category contains 164 rejected or broken sources and four active sources. To check how much that separation mattered, we combined those 178 rows into one category, left the other records alone and repeated all 15 groupings.

| Categories in the saved records | No added label | Best two labels | Best three labels | Best four labels |
| --- | ---: | ---: | ---: | ---: |
| Original five | 312 errors | 70 | 0 | 0 |
| Four after combining the outside cases | 322 errors | 70 | 0 | 0 |

The extra category accounted for ten correct answers in the simplest comparison. The minimum of three labels survived this change because the other two groups still required three answers apiece. The control removes one particular source clue. The records still use supplied families and classification rules.

Sources: [v923_​ternary_​endpoint_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_ternary_endpoint_scores.csv) · [v923_​all_​source_​role_​partitions.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_all_source_role_partitions.csv)


## What the hypothesis still needed

The source role resolved the ambiguity once the experimenter supplied it. A physical account must explain what retains that distinction and how another operation gains access to it. [V925](v925-role-controls.md) asked what happens when the label changes or the reader encounters a new category.

**More original figures**

[Comparison of encodings](../assets/history/v923/v923_lift_necessity_accuracy.png) · [Seven outcome classes](../assets/history/v923/v923_ternary_confusion_matrix.png) · [Random label errors](../assets/history/v923/v923_random_role_noise_accuracy.png) · [Directed label changes](../assets/history/v923/v923_targeted_role_flip_accuracy.png)

Sources: [v923_​full_​stack_​geometry_​information_​bridge.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_geometry_information_bridge.py) · [FULL_​REPORT_​AND_​PROOF.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/FULL_REPORT_AND_PROOF.md)


## Repository history

May 22 UTC deposit [cf2eb960](https://github.com/proteinfoldingengine/WetLabEngine/commit/cf2eb9603457541af5760f9bbbbd06f31c3517d8).

## Original manuscripts, code, data and visuals

The separate V921 input named by the scripts was not located in the pinned tree. For the replay we recovered its 34 columns from the V923 table, omitting the four appended proof columns, and redirected the file paths. The seven PNGs reproduced byte for byte. The animation coordinates matched, while the encoded movie differed. All visuals here are the original deposits.

| Original artifact | Verified provenance |
| --- | --- |
| [FULL_​REPORT_​AND_​PROOF.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/FULL_REPORT_AND_PROOF.md) | Git blob and SHA-256 verified. |
| [v923_​accuracy_​by_​symbol_​count.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_accuracy_by_symbol_count.png) | Original media, preserved byte for byte. |
| [v923_​all_​source_​role_​partitions.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_all_source_role_partitions.csv) | Git blob and SHA-256 verified. |
| [v923_​lift_​necessity_​accuracy.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_lift_necessity_accuracy.png) | Original media, preserved byte for byte. |
| [v923_​lift_​necessity_​table.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_lift_necessity_table.csv) | Git blob and SHA-256 verified. |
| [v923_​observable_​quotient_​only_​collision_​groups.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_observable_quotient_only_collision_groups.csv) | Git blob and SHA-256 verified. |
| [v923_​random_​role_​noise_​accuracy.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_random_role_noise_accuracy.png) | Original media, preserved byte for byte. |
| [v923_​targeted_​role_​flip_​accuracy.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_targeted_role_flip_accuracy.png) | Original media, preserved byte for byte. |
| [v923_​targeted_​role_​flip_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_targeted_role_flip_scores.csv) | Git blob and SHA-256 verified. |
| [v923_​ternary_​confusion_​matrix.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_ternary_confusion_matrix.png) | Original media, preserved byte for byte. |
| [v923_​ternary_​endpoint_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/outputs/v923_ternary_endpoint_scores.csv) | Git blob and SHA-256 verified. |
| [v923_​full_​stack_​source_​role_​closure_​proof.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_source_role_closure_proof/v923_full_stack_source_role_closure_proof.py) | Git blob and SHA-256 verified. |
| [v923_​geometry_​information_​bridge_​full_​stack.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/run/v923_geometry_information_bridge_full_stack.png) | Original media, preserved byte for byte. |
| [v923_​lift_​ladder_​full_​stack.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/run/v923_lift_ladder_full_stack.png) | Original media, preserved byte for byte. |
| [V923_​FULL_​STACK_​ANIMATION_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_animation/run/V923_FULL_STACK_ANIMATION_REPORT.md) | Git blob and SHA-256 verified. |
| [v923_​animation_​endpoint_​coordinates.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_animation/run/v923_animation_endpoint_coordinates.csv) | Git blob and SHA-256 verified. |
| [v923_​full_​stack_​geometry_​information_​animation.mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_animation/run/v923_full_stack_geometry_information_animation.mp4) | Original media, preserved byte for byte. |
| [v923_​full_​stack_​geometry_​information_​animation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_animation/v923_full_stack_geometry_information_animation.py) | Git blob and SHA-256 verified. |
| [v923_​full_​stack_​geometry_​information_​bridge.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%203/v923_full_stack_visualization/v923_full_stack_geometry_information_bridge.py) | Git blob and SHA-256 verified. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_may_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
