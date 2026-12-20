---
title: "V737 · When can two recovery scores be compared?"
---

# V737 · When can two recovery scores be compared?

**AR-0016 · Historical simulation · exact replay and retrospective count · Original source date 2026-05-19**

The combined score ordered all 420 matched pairs correctly. Across different runs it sometimes assigned a worse score to the system with stronger restoration. The simpler measure of distance left to recover kept the correct order throughout the main sample.

**Scientific review:** On 20 December 2026 the original script reproduced both CSV files and the summary JSON byte for byte. The reversal counts below are a new audit of the saved rows. They are separate from the May conclusions and have no independent scientific verdict.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work) · [Machine-readable archive](../historical-recoveries.json)

## Two pairs show why the ranking changed

In each row, the lower-capacity system has the larger score. Now compare the two bold values diagonally. The stronger system hit by a Gaussian pulse looks worse than the weaker one hit by colored noise.

| Pair and disturbance | Stronger recovery | Weaker recovery |
| --- | ---: | ---: |
| 160 · Gaussian packet | **3.304** | 5.327 |
| 303 · Colored noise | 0.508 | **2.267** |

The simpler residual measures the fraction of the starting distance still left at the end. For the same diagonal comparison, the fractions were 0.058 and 0.598. This measure kept the expected ranking.

Sources: [V737_atrium_reproducibility_bundle/outputs/v737_main_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_main_metrics.csv) · [V737_atrium_reproducibility_bundle/v737_reproduce_atrium_metric.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/v737_reproduce_atrium_metric.py)


## Matched pairs and pooled comparisons answer different questions

For the December audit we compared each of 420 weaker runs with each of 420 stronger runs, including its own partner. Of 176,400 comparisons, 169,348 had the expected order, 7,052 reversed it and none tied. The resulting AUC of 0.960023 matches the May summary. These comparisons reuse the same 840 runs.

Of the reversals, 7,039 crossed disturbance families and 13 occurred within the Gaussian family. Every reversal involved a stronger Gaussian run. The residual alone had zero reversals. That perfect result was specific to the main setting.

| Capacity gap | Combined score AUC | Residual AUC | Passive mean AUC |
| --- | ---: | ---: | ---: |
| 0.80 · main sample | 0.960 | 1.000 | 0.500 |
| 0.15 · separate sweep | 0.626 | 0.942 | 0.500 |
| 0.05 · separate sweep | 0.542 | 0.686 | 0.500 |
| 0 · separate sweep | 0.500 | 0.500 | 0.500 |

Each sweep setting used 260 new pairs. At zero gap V737 retained the pair labels, and both branches returned identical scores.

Sources: [V737_atrium_reproducibility_bundle/outputs/v737_main_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_main_metrics.csv) · [V737_atrium_reproducibility_bundle/outputs/v737_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_results.json) · [V737_atrium_reproducibility_bundle/outputs/v737_gap_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_gap_metrics.csv)


## What changed after V725

[V725](v725-atrium-score.md) used a two-dimensional field and a calibrated deficit. V737 used a 72-element signal, 28 updates and a different five-term score without that calibrated term. It tested the broader idea that a response can reveal capacity under matched starting conditions.

The score never reads the capacity label directly. The simulator does use the capacity to set both the restoring force and noise amplitude. The two branches share a random seed, yet receive different noise amplitudes. The README describes family holdouts. The code groups rows from the main sample by family, so those results measure performance within families and leave transfer to unseen families open.

The implication for the Genesis Pin is methodological. A distinction can be accessible under a specified comparison even when a common ranking fails across comparisons. The next [field experiment and original film](v745-omega-film.md) asked whether a spatial description could capture the response.

Sources: [V737_atrium_reproducibility_bundle/v737_reproduce_atrium_metric.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/v737_reproduce_atrium_metric.py) · [V737_atrium_reproducibility_bundle/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/README.md) · [V737_atrium_reproducibility_bundle/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/PROTOCOL.md) · [V737_atrium_reproducibility_bundle/CLAIM_BOUNDARIES.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/CLAIM_BOUNDARIES.md)


## Original manuscripts, code, data and visuals

The manifest dates the bundle to May 18. Its Git deposit is May 19. Run <code>python v737_reproduce_atrium_metric.py</code> on a clean copy with NumPy 2.3.5 and pandas 2.2.3. The name “Independent” in the script title describes the harness. It does not establish a review by another researcher.

| Original artifact | Verified provenance |
| --- | --- |
| [V737_atrium_reproducibility_bundle/CLAIM_BOUNDARIES.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/CLAIM_BOUNDARIES.md) | Verified against the Git blob and recorded SHA-256. |
| [V737_atrium_reproducibility_bundle/MANIFEST.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/MANIFEST.json) | Verified against the Git blob and recorded SHA-256. |
| [V737_atrium_reproducibility_bundle/PROTOCOL.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/PROTOCOL.md) | Verified against the Git blob and recorded SHA-256. |
| [V737_atrium_reproducibility_bundle/README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/README.md) | Verified against the Git blob and recorded SHA-256. |
| [V737_atrium_reproducibility_bundle/outputs/v737_gap_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_gap_metrics.csv) | Unmodified script reproduced this file byte for byte. |
| [V737_atrium_reproducibility_bundle/outputs/v737_main_metrics.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_main_metrics.csv) | Unmodified script reproduced this file byte for byte. |
| [V737_atrium_reproducibility_bundle/outputs/v737_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/outputs/v737_results.json) | Unmodified script reproduced this file byte for byte. |
| [V737_atrium_reproducibility_bundle/v737_reproduce_atrium_metric.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V737_atrium_reproducibility_bundle/v737_reproduce_atrium_metric.py) | Verified against the Git blob and recorded SHA-256. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_atrium_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
