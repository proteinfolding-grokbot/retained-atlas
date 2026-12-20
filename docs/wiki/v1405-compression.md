---
title: "V1405–1410 · Which measurements could be combined?"
---

# V1405–1410 · Which measurements could be combined?

**AR-0039 · Historical finite-model study · Original source date 2026-06-03**

Transport agreement alone had left a scalar discrepancy. The team asked how much of the full model a smaller set of measurements could recover, then asked whether the measurements had to act in a particular order.

**Scientific review:** The scores measure how well the model ranks labeled cases. A high score cannot establish that one measurement causes another. Results from different prediction tasks have different meanings.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## Keeping a scalar check

V1405.0 tested groups of measurements on held-out graph families. AUC measures how often a positive example ranks above a negative one, with half credit for ties. A score of 0.5 is chance ordering.

| Measurements | Mean test AUC |
|---|---:|
| Current alignment only | 0.91608 |
| Add continuity | 0.94100 |
| Add H instead | 0.99816 |
| Add H and continuity | 0.99980 |
| Full model | 0.99989 |

The scalar H supplied much of the missing predictive information. V1405.4 records a shorter description that added standardized H and continuity together. Its reported AUC was approximately 0.999892.

<pre class="original-diagram" style="overflow-x:auto;white-space:pre">identity preservation
+
ordered propagation
+
Helmholtz-constrained current alignment
+
scalar-continuity diagnostic S_CH
</pre>

*The original V1405.4 working model. The combined diagnostic S_CH is the sum of standardized H and standardized continuity.*

Sources: [v1405_​0_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1405_0_artifacts.zip) · [v1405_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1405_2_artifacts.zip) · [v1405_​4_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1405_4_artifacts.zip)


## The ranking did not fix an order

V1410.1 asked how candidate sequences performed across several residual targets. The leading two mean AUCs were 0.75726 and 0.75673. The first sequence began with admissibility and the second with continuity.

V1410.2 then compared individual measurements and combinations. Continuity alone led that table at 0.75540. Combining identity and transport scored 0.73095. The earlier compression result could not settle which dependency came first. [The next tests](v1417-transport-lineage.md) changed transport and lineage separately.

Sources: [v1410_​1_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1410_1_artifacts.zip) · [v1410_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1410_2_artifacts.zip)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 3 repository deposit preserves these historical model claims. Diagrams retain the original wording and layout. December checks are labeled separately.

| Original artifact | Verified provenance |
| --- | --- |
| [v1405_​0_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1405_0_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1405_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1405_2_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1405_​4_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1405_4_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1410_​1_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1410_1_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1410_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1410_2_artifacts.zip) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_transport_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
