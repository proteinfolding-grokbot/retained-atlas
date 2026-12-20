---
title: "V745 · What did the moving surface represent?"
---

# V745 · What did the moving surface represent?

**AR-0017 · Original film · partial numerical verification · Original source date 2026-05-19**

The team moved from [one score for a whole run](v737-paired-rank.md) to a field that varied from place to place. Two records survive. The original film shows a rule for drawing a changing surface. Separate tables record how well a numerical model predicted changes. Their scales differ.

**Scientific review:** On 20 December 2026 we verified the original movie, inspected frames 0, 30 and 59, and recalculated scores from both saved tables. The numerical experiment could not be regenerated from the supplied script. Independent scientific assessment remains open.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work) · [Machine-readable archive](../historical-recoveries.json)

## How to read the original film

<video controls playsinline preload="metadata" aria-label="Original V745 simulation of a rotating surface with four moving defects" style="display:block;width:100%;max-width:48rem;height:auto" src="../../assets/history/v745/atrium_metric_flow.mp4"></video>

[Open the unchanged MP4](../assets/history/v745/atrium_metric_flow.mp4) · 6 seconds · 60 frames · 1000 × 800 pixels. The original title and labels are intact.

Look at the orange patches halfway through. Color tracks four moving concentrations of simulated defects. Height tracks the square of a response factor, Ω, on a flat reference grid. A bright patch can sit in a hollow because these are different quantities. The camera also turns 1.5 degrees per frame.

The renderer places four centers on a 120 × 120 grid, prescribes their motion and combines their effects with waves of repair. The label t advances by 0.1 per frame. The film illustrates those programmed rules. It does not show an observed change in physical space.

Sources: [atrium_metric_flow.mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/atrium_metric_flow.mp4) · [AtriumSimulation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/AtriumSimulation.py)


## Why the movie cannot reproduce the tables

The README directs the reader to a Python file to produce numerical results. That file is identical to the animation script. It writes the movie and has no code to fit the model or generate the listed tables.

There is a numerical check as well. The renderer transforms its input with a logistic function, doubles it and subtracts 0.9. Its factor therefore lies between −0.9 and 1.1. Even the smallest of the 400 saved values of <code>omega_mean</code> is about 1.124. None can be the mean of that rendered factor on the same scale. The shared V745 label alone cannot connect the two calculations.

Sources: [V745_omega_replication_package/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/README.md) · [V745_omega_replication_package/v745_replicate_omega_branch.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/v745_replicate_omega_branch.py) · [AtriumSimulation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/AtriumSimulation.py) · [V745_omega_replication_package/outputs/v745_omega_run_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_run_metrics.csv)


## What the numerical record still supports

The run IDs restart twice. Splitting each file at those restarts recovers three groups whose sizes, gaps and results match the archived main, null and noisy summaries. The table below uses the saved rows. AUC asks whether the score ranks the weaker group higher. R² asks how well predictions fit changes in the mean of log Ω.

| Saved group | Pairs | Mean Ω AUC | Passive mean AUC | Change R² |
| --- | ---: | ---: | ---: | ---: |
| Main | 70 | 0.804 | 0.500 | 0.583 |
| Equal capacity | 70 | 0.500 | 0.500 | 0.733 |
| Noisy | 60 | 0.890 | 0.500 | 0.429 |

The equal-capacity case is the key. Changes in the field remained predictable even when the two labels could no longer be distinguished. A model can track variation that tells us nothing about the distinction of interest.

Applying the seven saved coefficients and intercept with the archived means and scales reproduced all 10,800 predictions to within 0.0000000003. This checks the arithmetic of the archived model. How the simulation produced the rows and how the training and test sets were separated remain unverified.

Sources: [V745_omega_replication_package/outputs/v745_omega_run_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_run_metrics.csv) · [V745_omega_replication_package/outputs/v745_omega_coarse_law_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_coarse_law_metrics.csv) · [V745_omega_replication_package/outputs/v745_omega_replication_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_replication_results.json) · [V745_omega_replication_package/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/PROTOCOL.md)


## Where the hypothesis went next

The [next investigation](v771-ordered-geometry.md) asked what structure the field equations themselves supplied. For the later Genesis Pin hypothesis, this marks a limit on the analogy. Predicting a field under a chosen update rule leaves open why an informational distinction would require any update at all.

Sources: [V745_omega_replication_package/CLAIM_BOUNDARIES.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/CLAIM_BOUNDARIES.md) · [V745_omega_replication_package/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/PROTOCOL.md)


## Original manuscripts, code, data and visuals

The May 19 upload preserves the movie under its original filename. The two Python files share Git blob 2e6d0659f6dcc9c728c31c19ea7dc4200789cb35. The original numerical tables, reporting code discrepancy and scope of verification are retained together.

| Original artifact | Verified provenance |
| --- | --- |
| [AtriumSimulation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/AtriumSimulation.py) | Verified against the Git blob and recorded SHA-256. |
| [atrium_metric_flow.mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/atrium_metric_flow.mp4) | Original MP4 preserved byte for byte. All 60 frames decoded. |
| [V745_omega_replication_package/CLAIM_BOUNDARIES.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/CLAIM_BOUNDARIES.md) | Verified against the Git blob and recorded SHA-256. |
| [V745_omega_replication_package/MANIFEST.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/MANIFEST.json) | Verified against the Git blob and recorded SHA-256. |
| [V745_omega_replication_package/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/PROTOCOL.md) | Verified against the Git blob and recorded SHA-256. |
| [V745_omega_replication_package/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/README.md) | Verified against the Git blob and recorded SHA-256. |
| [V745_omega_replication_package/outputs/v745_omega_coarse_law_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_coarse_law_metrics.csv) | Original saved output. Checked from the rows, with no fresh simulation. |
| [V745_omega_replication_package/outputs/v745_omega_replication_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_replication_results.json) | Original saved output. Checked from the rows, with no fresh simulation. |
| [V745_omega_replication_package/outputs/v745_omega_run_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/outputs/v745_omega_run_metrics.csv) | Original saved output. Checked from the rows, with no fresh simulation. |
| [V745_omega_replication_package/v745_replicate_omega_branch.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V745_omega_replication_package/v745_replicate_omega_branch.py) | Byte-identical to AtriumSimulation.py. Writes the movie only. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_atrium_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
