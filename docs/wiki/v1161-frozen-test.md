---
title: "V1161 · The valid wave packet that fell just short"
---

# V1161 · The valid wave packet that fell just short

**AR-0030 · Historical finite-model study · Original source date 2026-06-03**

The [Ω adjustment](v1160-path-validation.md) left a practical question. Would a fixed procedure recognize new valid histories across three families? A December 20 replay accepted 35 of 36 and rejected all 144 invalid controls.

**Scientific review:** This author-side replay uses the published simulation and its own calibration. The package name describes its intended use. Independent replication remains open.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Freeze the procedure and keep the miss

We ran the archived Python harness unchanged. It calibrates separate thresholds for each family. These counts come from the replay. The generators differ from V1159, so the two totals cannot measure a change in accuracy on a common sample.

| Family | Valid accepted | Invalid accepted |
|---|---:|---:|
| Diffusion | 12/12 | 0/48 |
| Branching | 12/12 | 0/48 |
| Wave packet | 11/12 | 0/48 |

Wave packet 8 cleared the pattern, provenance and transport checks. Its residual and source alignment also passed. Flow alignment was 0.4290114466 against a minimum of 0.4290118968. A gap of about 0.0000004502 decided the verdict. Moving the Ω threshold again would leave this failure intact.

This limits what the model can tell us about a history. It can check consistency with supplied rules. A rejection can also reflect the precision of a calibrated boundary. That distinction matters when [asking what a better score means](v1215-closure-test.md).

[All 180 replay verdicts](../assets/history/transfer-replay/v1161_clean_room_results.csv) · [Calibration thresholds](../assets/history/transfer-replay/v1161_clean_room_calibration.csv)

Sources: [v1161_​clean_​room_​replication_​package.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1161_clean_room_replication_package.zip)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

June 3 marks the repository deposit. Earlier figures retain their original version labels. Linked replay tables were generated on December 20, 2026.

| Original artifact | Verified provenance |
| --- | --- |
| [v1161_​clean_​room_​replication_​package.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1161_clean_room_replication_package.zip) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_transfer_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
