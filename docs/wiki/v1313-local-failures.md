---
title: "V1313 · A valid winner concealed eleven failures"
---

# V1313 · A valid winner concealed eleven failures

**AR-0037 · Historical finite-model study · Original source date 2026-06-03**

The [earlier test](v1312-five-way-tie.md) used a fixed set of alternatives. V1313 searched for altered responses that could satisfy the frozen checks. The valid history won all five contests. Eleven individual trials still met the audit’s spoof criterion.

**Scientific review:** These are simulated alternatives. The trial counts and the five case winners have different denominators. The original verdict was FAIL_OR_WEAK_PASS.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Where the failures occurred

Each case included 20 attempts. The team recorded 25 trials of each kind across five cases.

| Alteration | Trials meeting the spoof criterion |
|---|---:|
| Direct | 0/25 |
| Joint | 0/25 |
| Localized | 10/25 |
| Spectral | 1/25 |

Ten of the eleven successes were localized. This gave the team a concrete reason to check whether an error concentrated in one part of a history could escape a global score.

Sources: [V1313_​OPTIMIZER_​ADVERSARIAL_​SPOOFING_​AUDIT_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/V1313_OPTIMIZER_ADVERSARIAL_SPOOFING_AUDIT_REPORT.md) · [v1313_​optimizer_​attack_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_optimizer_attack_diagnostics.csv) · [v1313_​summary_​by_​attack.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_summary_by_attack.csv)


## What was left after choosing a winner

The valid history retained 72.45% of the weight on average. The altered candidates together retained 27.55%, reaching 46.39% in one case. A strong pass required zero spoofs and more than 95% average valid weight. Both conditions failed.

The [later local diagnostic](v1479-action.md) also asked what a global check could miss. The public records linked here leave intervening steps open. This comparison is a retrospective connection between the questions.

Sources: [v1313_​case_​selection_​results.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_case_selection_results.csv) · [v1313_​candidate_​weights.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_candidate_weights.csv) · [v1313_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_summary.json)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 3 repository deposit preserves these simulation records. The December 20 recount distinguishes archived verdicts from new checks.

| Original artifact | Verified provenance |
| --- | --- |
| [V1313_​OPTIMIZER_​ADVERSARIAL_​SPOOFING_​AUDIT_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/V1313_OPTIMIZER_ADVERSARIAL_SPOOFING_AUDIT_REPORT.md) | Original bytes verified against the pinned repository. |
| [v1313_​candidate_​weights.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_candidate_weights.csv) | Original bytes verified against the pinned repository. |
| [v1313_​case_​selection_​results.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_case_selection_results.csv) | Original bytes verified against the pinned repository. |
| [v1313_​optimizer_​attack_​diagnostics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_optimizer_attack_diagnostics.csv) | Original bytes verified against the pinned repository. |
| [v1313_​summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_summary.json) | Original bytes verified against the pinned repository. |
| [v1313_​summary_​by_​attack.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1313_artifacts/v1313_summary_by_attack.csv) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_identity_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
