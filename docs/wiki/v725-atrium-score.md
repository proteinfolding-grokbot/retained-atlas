---
title: "V725 · Did a richer score reveal more?"
---

# V725 · Did a richer score reveal more?

**AR-0015 · Historical simulation · source replay · Original source date 2026-05-19**

After [V723 and V724](v724-restoration-test.md) showed how a disturbance could expose hidden differences, the team asked whether the shape of the recovery mattered. V725 combined four features into a single number called the Atrium metric. The simplest feature already separated the two groups perfectly in this sample.

**Scientific review:** The 20 December replay matched the original report at its printed precision. The two plots below come from that replay. Independent scientific assessment remains open.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work) · [Machine-readable archive](../historical-recoveries.json)

## How the comparison worked

The simulation paired two copies of the same 32 × 32 field. Both received the same four shocks and the same noise during recovery. One had stronger restoration (k = 1), the other weaker restoration (k = 0.35). The program set both strengths. It measured how far the field remained from a target after ten recovery updates.

The score combined the standardized distance left over, incomplete contraction, remaining spatial roughness and the inefficiency of the return path. A larger score meant poorer recovery. Fourteen separate strong examples set the reference scale.

[![Replay of V725. Blue high-capacity scores lie near zero and orange low-capacity scores cluster above twenty.](../assets/history/v725/replay/atrium_metric_distribution.png)](../assets/history/v725/replay/atrium_metric_distribution.png)

*Reconstructed on 20 December 2026 from the May script.* Each color represents 36 runs. The gap between groups is visible. The comparison below asks whether adding three terms improved their ranking.

Across all 36 × 36 comparisons, both the four-part score and the distance deficit alone ranked the weaker run higher every time. Both had area under the ROC curve (AUC) 1.000. The two passive summaries each scored 0.500 because the design gave each pair a shared history.

Sources: [v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md) · [v725_python_and_md/v725_atrium_metric_extraction.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/v725_atrium_metric_extraction.py)


## Why the curves separate at zero

[![V725 replay of the capacity gap sweep. Both response scores coincide at one for the five positive gaps.](../assets/history/v725/replay/v725_k_gap_ablation.png)](../assets/history/v725/replay/v725_k_gap_ablation.png)

*Reconstructed on 20 December 2026.* For every tested positive gap the orange line covers the blue line. The first point uses a different labeling rule.

At zero gap, both branches use the same strength, state, shock and noise. Their scores agree pair by pair. The script replaces the branch labels with random bits from seed 99 for this one point. That choice produces the published 0.524 for the composite. Keeping the paired labels gives 0.500 exactly. A small departure from chance here carries no evidence of hidden capacity.

Sources: [v725_python_and_md/v725_atrium_metric_extraction.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/v725_atrium_metric_extraction.py) · [v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md)


## How this shaped the question

The May report proposed moving from one number per run to a local field. Before assigning physical meaning to that field, a simpler question remained. Does its score keep the same meaning when the disturbance changes? [V737](v737-paired-rank.md) made that comparison possible.

To reproduce the figures, run <code>python v725_atrium_metric_extraction.py</code> in a clean working directory. The replay used Python 3.12.16, NumPy 2.3.5, pandas 2.2.3, Matplotlib 3.10.8, scikit-learn 1.8.0 and tabulate 0.10.0.

Sources: [v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md) · [v725_python_and_md/v725_atrium_metric_extraction.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/v725_atrium_metric_extraction.py)


## Original manuscripts, code, data and visuals

The May 19 deposit contains the authored report and the Python script. We did not locate the two original PNGs in the pinned tree. Both displayed files came directly from the unmodified script. Their hashes are stored separately from the historical sources. The script also writes a shorter report. The link below retains the original authored text.

| Original artifact | Verified provenance |
| --- | --- |
| [v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/V725_ATRIUM_METRIC_EXTRACTION.md) | Verified against the Git blob and recorded SHA-256. |
| [v725_python_and_md/v725_atrium_metric_extraction.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/v725_python_and_md/v725_atrium_metric_extraction.py) | Verified against the Git blob and recorded SHA-256. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_atrium_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
