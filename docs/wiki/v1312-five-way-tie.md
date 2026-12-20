---
title: "V1308–1312.1 · Five histories shared the best identity score"
---

# V1308–1312.1 · Five histories shared the best identity score

**AR-0036 · Historical finite-model study · Original source date 2026-06-03**

The [scrambled response](v1306-response.md) raised two questions. Which history ranked first? How much support remained for the alternatives? The answers could point in different directions.

**Scientific review:** V1309 used the word “minimal” for the combinations tested under its chosen criteria. The replay verifies the archived calculations. It cannot establish a unique physical rule or substitute for independent review.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## What the archived program actually compared

V1309 records the V1308 result that identity and closure together passed the full test. V1312 prepared a review packet. On December 20 we ran the unmodified V1312.1 program. All five output CSVs matched the deposit byte for byte. The program compared ten candidates under seven settings in 72 cases across nine size combinations.

| V1312.1 setting | Valid ranked first | All checks passed | Mean valid weight |
|---|---:|---:|---:|
| Identity | 0/72 | 0/72 | 20.06% |
| Closure | 57/72 | 0/72 | 28.13% |
| Closure and momentum | 72/72 | 0/72 | 83.81% |
| Identity and closure | 72/72 | 72/72 | 99.79% |
| All three | 72/72 | 72/72 | 99.79% |

The program required more than 95% valid weight and less than 5% on identity-matched alternatives. It also checked transport residual, flow coherence and closure. Closure with momentum put the right history first 72 times but failed the full test every time.

Sources: [V1309_​FREEZE_​MINIMAL_​SUFFICIENCY_​THEOREM_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1309_artifacts/V1309_FREEZE_MINIMAL_SUFFICIENCY_THEOREM_REPORT.md) · [v1309_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1309_artifacts/v1309_summary.json) · [V1312_​EXTERNAL_​ADVERSARIAL_​REVIEW_​PACKET.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_external_adversarial_review_package/V1312_EXTERNAL_ADVERSARIAL_REVIEW_PACKET.md) · [V1312_​1_​CLEAN_​ROOM_​EVIDENCE_​HARNESS_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/V1312_1_CLEAN_ROOM_EVIDENCE_HARNESS_REPORT.md) · [v1312_​1_​clean_​room_​evidence_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_clean_room_evidence_harness.py) · [v1312_​1_​case_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_case_diagnostics.csv) · [v1312_​1_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_summary_by_regime.csv)


## December recount · Separate identity from the shared terms

Even the setting labeled “identity only” included source path, repair and access loss, with weights 1, 0.05 and 0.05. The archived program therefore evaluated more than the identity column.

For a separate check, we removed those shared terms and counted all tied minima before selecting a winner. In every case the identity score alone tied the valid history with four altered responses — scrambled, nonlinear, spectral and lagged. Adding the closure score made the valid history the unique minimum in all 72 cases. Closure with momentum also gave 72 unique valid minima.

The extra comparison concerns rank alone. It explains why a first-place count cannot identify a unique rule. [V1313](v1313-local-failures.md) then asked how much weight a deliberately altered response could retain.

Sources: [v1312_​1_​candidate_​terms.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_candidate_terms.csv) · [v1312_​1_​clean_​room_​evidence_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_clean_room_evidence_harness.py) · [v1312_​1_​candidate_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_candidate_summary.csv) · [v1312_​1_​by_​scale.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_by_scale.csv)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 3 repository deposit preserves these simulation records. The December 20 recount distinguishes archived verdicts from new checks.

| Original artifact | Verified provenance |
| --- | --- |
| [V1309_​FREEZE_​MINIMAL_​SUFFICIENCY_​THEOREM_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1309_artifacts/V1309_FREEZE_MINIMAL_SUFFICIENCY_THEOREM_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1309_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1309_artifacts/v1309_summary.json) | Original bytes verified against the pinned repository. |
| [V1312_​1_​CLEAN_​ROOM_​EVIDENCE_​HARNESS_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/V1312_1_CLEAN_ROOM_EVIDENCE_HARNESS_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1312_​1_​by_​scale.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_by_scale.csv) | Original bytes verified against the pinned repository. |
| [v1312_​1_​candidate_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_candidate_summary.csv) | Original bytes verified against the pinned repository. |
| [v1312_​1_​candidate_​terms.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_candidate_terms.csv) | Original bytes verified against the pinned repository. |
| [v1312_​1_​case_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_case_diagnostics.csv) | Original bytes verified against the pinned repository. |
| [v1312_​1_​clean_​room_​evidence_​harness.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_clean_room_evidence_harness.py) | Original bytes verified against the pinned repository. |
| [v1312_​1_​summary_​by_​regime.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_1_clean_room_evidence_package/v1312_1_summary_by_regime.csv) | Original bytes verified against the pinned repository. |
| [V1312_​EXTERNAL_​ADVERSARIAL_​REVIEW_​PACKET.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1312_external_adversarial_review_package/V1312_EXTERNAL_ADVERSARIAL_REVIEW_PACKET.md) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_identity_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
