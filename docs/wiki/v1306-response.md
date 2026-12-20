---
title: "V1303–1307 · The right path with the wrong response"
---

# V1303–1307 · The right path with the wrong response

**AR-0035 · Historical finite-model study · Original source date 2026-06-03**

Two histories followed the same route. One carried the original response. The other scrambled it. This comparison changed what the team meant by retaining an informational relationship.

**Scientific review:** The diagrams below preserve the original text layouts. Their arrows express the authors’ proposed dependencies in a simulation. The labels refer to model diagnostics.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Why path identity looked sufficient

The [V1215 comparison](v1215-closure-test.md) separated a better mixture from a correctly identified history. V1303 then asked whether a choice carried consistent transport across ordered slices. With closure alone, the valid history ranked first in 12 of 18 cases. With momentum alone, it ranked first in 18 of 18. The mean transport residual fell from 0.688 to 0.163.

V1305 reports that in V1304, identity alone performed about as well as the combinations tested. The team proposed that retaining the same path might explain both how the source and response fit together (closure) and how the pattern moved (transport).

<pre class="original-diagram" style="overflow-x:auto;white-space:pre">retained path identity
        ↓
 ┌──────────────────────┐
 │                      │
B-like/source-flow      ADM_M-like
closure propagation     momentum/transport propagation
</pre>

*Original V1305 diagram. Both branches descend from the same retained path.*

Sources: [V1303_​MOMENTUM_​PROPAGATION_​TEST_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1303_artifacts/V1303_MOMENTUM_PROPAGATION_TEST_REPORT.md) · [v1303_​case_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1303_artifacts/v1303_case_diagnostics.csv) · [v1303_​case_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1303_artifacts/v1303_case_summary.csv) · [V1305_​FREEZE_​UNIFIED_​CAUSAL_​DIAGRAM_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1305_artifacts/V1305_FREEZE_UNIFIED_CAUSAL_DIAGRAM_REPORT.md) · [v1305_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1305_artifacts/v1305_summary.json)


## The response scramble exposed a missing check

In all 18 V1306 pairs, scrambling the response preserved the recorded identity and momentum scores. It changed the closure score in every pair. The valid candidate still ranked first every time under the identity setting, but the altered histories kept almost half the total weight.

| V1306 setting | Mean valid weight | Mean weight on identity-matched alternatives |
|---|---:|---:|
| Identity | 50.67% | 49.33% |
| Identity and momentum | 50.67% | 49.33% |
| Identity and closure | ≈100% | <0.001% |

<pre class="original-diagram" style="overflow-x:auto;white-space:pre">retained path identity
        ↓
        ├── momentum consistency → ADM_M-like propagation
        │
        └── closure consistency  → rejects identity-matched closure counterfeits
</pre>

*Original V1307 revision. Closure now checks whether the response fits the path.*

The team had a reason to keep a separate response check. The [next comparison](v1312-five-way-tie.md) asked which combinations could satisfy every test.

Sources: [V1306_​IDENTITY_​MATCHED_​COUNTERFEIT_​TEST_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/V1306_IDENTITY_MATCHED_COUNTERFEIT_TEST_REPORT.md) · [v1306_​candidate_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/v1306_candidate_diagnostics.csv) · [v1306_​case_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/v1306_case_diagnostics.csv) · [v1306_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/v1306_summary_by_regime.csv) · [V1307_​FREEZE_​REFINED_​UNIFICATION_​CLAIM_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1307_artifacts/V1307_FREEZE_REFINED_UNIFICATION_CLAIM_REPORT.md) · [v1307_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1307_artifacts/v1307_summary.json)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 3 repository deposit preserves these simulation records. The December 20 recount distinguishes archived verdicts from new checks.

| Original artifact | Verified provenance |
| --- | --- |
| [V1303_​MOMENTUM_​PROPAGATION_​TEST_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1303_artifacts/V1303_MOMENTUM_PROPAGATION_TEST_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1303_​case_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1303_artifacts/v1303_case_diagnostics.csv) | Original bytes verified against the pinned repository. |
| [v1303_​case_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1303_artifacts/v1303_case_summary.csv) | Original bytes verified against the pinned repository. |
| [V1305_​FREEZE_​UNIFIED_​CAUSAL_​DIAGRAM_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1305_artifacts/V1305_FREEZE_UNIFIED_CAUSAL_DIAGRAM_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1305_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1305_artifacts/v1305_summary.json) | Original bytes verified against the pinned repository. |
| [V1306_​IDENTITY_​MATCHED_​COUNTERFEIT_​TEST_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/V1306_IDENTITY_MATCHED_COUNTERFEIT_TEST_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1306_​candidate_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/v1306_candidate_diagnostics.csv) | Original bytes verified against the pinned repository. |
| [v1306_​case_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/v1306_case_diagnostics.csv) | Original bytes verified against the pinned repository. |
| [v1306_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1306_artifacts/v1306_summary_by_regime.csv) | Original bytes verified against the pinned repository. |
| [V1307_​FREEZE_​REFINED_​UNIFICATION_​CLAIM_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1307_artifacts/V1307_FREEZE_REFINED_UNIFICATION_CLAIM_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1307_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1307_artifacts/v1307_summary.json) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_identity_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
