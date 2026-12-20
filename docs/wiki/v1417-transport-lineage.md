---
title: "V1412–1417 · Could transport come before lineage?"
---

# V1412–1417 · Could transport come before lineage?

**AR-0040 · Historical finite-model study · Original source date 2026-06-03**

Transport describes how a distinction moves. Lineage records which earlier source it came from. The team first tested whether transport was required for a valid history, then whether it determined which source relationships survived.

**Scientific review:** The V1417 diagram records a working interpretation of synthetic graph tests. The tests left the order within the first pair unresolved. They did not derive a physical clock, a unique causal order or the initiation of an interaction.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## A necessary condition within the tests

V1412 reported 121 cases where the experiment disrupted transport while preserving identity, source order and continuity. None stayed valid. Conversely, 329 cases retained high transport scores while failing the integrity checks. Transport alone could not certify a history.

V1413 initially reported near-perfect ranking under relabeling. The audit found that the scoring rule and the target shared information. After removing the part of source order explained by admissibility, the admissibility score reached only about 0.578 AUC on the residual target. The team withdrew the stronger interpretation of independent evidence for invariance.

Sources: [v1412_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1412_2_artifacts.zip) · [v1413_​4_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1413_4_artifacts.zip)


## Why the first arrow disappeared

V1416 favored transport first. Early admissible transport correlated with later lineage at about 0.454. In the reverse direction the correlation was about 0.198. Removing transport also damaged later lineage retention.

V1417 tested the integrated ordering. With continuity last, the reported mean AUCs were about 0.795 for transport first and 0.792 for lineage first. The gap of roughly 0.0028 did not resolve the order. The team placed transport and lineage together.

<pre class="original-diagram" style="overflow-x:auto;white-space:pre">transport/admissibility  +  lineage retention
               ↓
          continuity
               ↓
        H-like summaries
               ↓
      geometry-like summaries
</pre>

*Original V1417.2 diagram. The plus sign keeps both requirements without choosing which one initiates the other.*

The [later source-binding test](v1482-source-binding.md) gives this distinction a concrete use. A sequence can remain intact while the recorded source changes. Whether one relationship must make another consequential remains open.

Sources: [v1416_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1416_2_artifacts.zip) · [v1417_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1417_2_artifacts.zip)


## Repository history

June 3 is the UTC deposit date at [f2009b4b](https://github.com/proteinfoldingengine/WetLabEngine/commit/f2009b4b75b68f23e759a9487b2b56fd23edd5cd). Experiment dates are not inferred from the upload.

## Original manuscripts, code, data and visuals

The June 3 repository deposit preserves these historical model claims. Diagrams retain the original wording and layout. December checks are labeled separately.

| Original artifact | Verified provenance |
| --- | --- |
| [v1412_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1412_2_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1413_​4_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1413_4_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1416_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1416_2_artifacts.zip) | Original bytes verified against the pinned repository. |
| [v1417_​2_​artifacts.zip](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%207/v1417_2_artifacts.zip) | Original bytes verified against the pinned repository. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_transport_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
