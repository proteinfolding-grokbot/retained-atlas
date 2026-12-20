---
title: "V1400–1401.0 · The winner depended on list order"
---

# V1400–1401.0 · The winner depended on list order

**AR-0038 · Historical finite-model study · Original source date 2026-06-03**

The V1401 handoff explicitly returns to [V1313](v1313-local-failures.md) and V1315. A local check had reduced the weight given to altered histories. The team then asked whether a retained path could account for both transport and a local scalar pattern.

**Scientific review:** The original program supplies the event order, registry and origin check. It tests the consequences of having a trusted origin. The origin itself remains an assumption.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Two measures moved differently

<pre class="original-diagram" style="overflow-x:auto;white-space:pre">bit / source distinction
→ retained admissible path
→ identity + closure
→ local momentum / continuity propagation
→ local constraint propagation
→ H-like scalar branch
→ ADM-like bridge
</pre>

*Original V1401 handoff diagram. This records the proposed sequence of questions. The final steps were research goals.*

V1400 compared eight simulated cases per setting. The transport error M averaged 1.3402 with closure alone and 0.0187 with identity and closure. The local scalar error H stayed near 1.02. Identity alone already gave the same mean M to four decimal places. A lower transport error did not establish that the model could explain the local scalar pattern.

Sources: [V1400_​LOCAL_​CONSTRAINT_​PROPAGATION_​BRIDGE_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1400_artifacts/V1400_LOCAL_CONSTRAINT_PROPAGATION_BRIDGE_REPORT.md) · [v1400_​case_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1400_artifacts/v1400_case_summary.csv) · [v1400_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1400_artifacts/v1400_summary_by_regime.csv) · [V1401_​FULL_​STACK_​TRANSFER_​PACKAGE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_full_stack_transfer_package/V1401_FULL_STACK_TRANSFER_PACKAGE.md)


## Why eight reported wins carried half the weight

V1401.0 included a control called genesis_counterfeit. The program left its history unchanged and failed its origin check by name. The legitimate history came first in the candidate list. Both candidates had identical identity, closure, momentum, source-path, repair and access-loss scores in all eight cases.

| V1401.0 setting | Recorded valid wins | Unique valid minima | Mean valid weight |
|---|---:|---:|---:|
| Identity and closure | 8/8 | 0/8 | 50% |
| Add momentum | 8/8 | 0/8 | 50% |
| Add the origin check as well | 8/8 | 8/8 | ≈100% |

The original program chose the first maximum. In a December check, reversing the candidate list changed all eight winners under each tied setting. The full rule kept all eight valid winners. Its extra information came from the supplied origin test.

Running the original program unchanged reproduced five CSVs byte for byte. The order reversal is a separate check on the saved scores. The next question was [which measurements could be combined](v1405-compression.md) without losing useful distinctions.

Sources: [v1401_​0_​full_​stack_​baseline_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_full_stack_baseline_harness.py) · [v1401_​0_​candidate_​terms.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_candidate_terms.csv) · [v1401_​0_​case_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_case_summary.csv) · [v1401_​0_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_summary_by_regime.csv) · [v1401_​0_​summary_​by_​H_​definition.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_summary_by_H_definition.csv) · [v1401_​0_​local_​window_​HM_​constraints.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_local_window_HM_constraints.csv) · [V1401_​0_​FULL_​STACK_​BASELINE_​HARNESS_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/V1401_0_FULL_STACK_BASELINE_HARNESS_REPORT.md)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 3 repository deposit preserves these historical model claims. Diagrams retain the original wording and layout. December checks are labeled separately.

| Original artifact | Verified provenance |
| --- | --- |
| [V1400_​LOCAL_​CONSTRAINT_​PROPAGATION_​BRIDGE_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1400_artifacts/V1400_LOCAL_CONSTRAINT_PROPAGATION_BRIDGE_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1400_​case_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1400_artifacts/v1400_case_summary.csv) | Original bytes verified against the pinned repository. |
| [v1400_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1400_artifacts/v1400_summary_by_regime.csv) | Original bytes verified against the pinned repository. |
| [V1401_​0_​FULL_​STACK_​BASELINE_​HARNESS_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/V1401_0_FULL_STACK_BASELINE_HARNESS_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1401_​0_​candidate_​terms.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_candidate_terms.csv) | Original bytes verified against the pinned repository. |
| [v1401_​0_​case_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_case_summary.csv) | Original bytes verified against the pinned repository. |
| [v1401_​0_​full_​stack_​baseline_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_full_stack_baseline_harness.py) | Original bytes verified against the pinned repository. |
| [v1401_​0_​local_​window_​HM_​constraints.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_local_window_HM_constraints.csv) | Original bytes verified against the pinned repository. |
| [v1401_​0_​summary_​by_​H_​definition.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_summary_by_H_definition.csv) | Original bytes verified against the pinned repository. |
| [v1401_​0_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_0_full_stack_baseline_package/v1401_0_summary_by_regime.csv) | Original bytes verified against the pinned repository. |
| [V1401_​FULL_​STACK_​TRANSFER_​PACKAGE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1401_full_stack_transfer_package/V1401_FULL_STACK_TRANSFER_PACKAGE.md) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_transport_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
