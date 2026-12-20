---
title: "V15.45 · Why an even grid can hide a pattern"
---

# V15.45 · Why an even grid can hide a pattern

The response factors into a discrete Laplacian followed by averaging over neighboring positions along both axes. On an even periodic grid, alternating signs can cancel exactly. On an odd grid the same alternating pattern cannot close around the edge.

| Grid side | Rank | Invisible directions after centering |
| --- | ---: | ---: |
| 5 | 24 | 0 |
| 6 | 24 | 11 |
| 7 | 48 | 0 |
| 8 | 48 | 15 |

Sizes six and eight test the extended formula. The original carriers had sides five and seven.

[![Exact operator matrix on the five by five grid](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/artifacts/matrix_exact_L5.png)](https://github.com/proteinfoldingengine/WetLabEngine/blob/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/artifacts/matrix_exact_L5.png)

*Exact operator matrix on the five by five grid*

[![Spectrum across odd and even grid sizes](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/artifacts/spectrum_exact_L5678.png)](https://github.com/proteinfoldingengine/WetLabEngine/blob/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/artifacts/spectrum_exact_L5678.png)

*Spectrum across odd and even grid sizes*

[Original L = 5 movie](https://github.com/proteinfoldingengine/WetLabEngine/blob/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/artifacts/v1545_L5_largest_eigenmode.mp4) · [Original L = 7 movie](https://github.com/proteinfoldingengine/WetLabEngine/blob/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/artifacts/v1545_L7_largest_eigenmode.mp4). The torus is a display surface. Displacement represents scalar amplitude. The operator does not determine a physical shape or a motion in time.

## What this changed for the hypothesis

On the original centered inputs, distinct directions survive automatically. The 592 nonproportional output comparisons therefore inherit a property of the inputs. Counting those comparisons again as independent support for a source would overstate the evidence.

## Evidence and scope

[Original research record](https://github.com/proteinfoldingengine/WetLabEngine/blob/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/README.md) · [Code and supporting files](https://github.com/proteinfoldingengine/WetLabEngine/tree/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary) · [How the figures were made](https://github.com/proteinfoldingengine/WetLabEngine/blob/77089bf262fdbf2deeaed50901ac2e37f1730f81/ResearchHistory/UQCF-GEM/demos/v15.45-curvature-factorization-spectral-boundary/VISUALIZATION.md)

This reconstruction reports the original study under its stated assumptions. The connection to Revision 28 is retrospective.

[← V15.44 · Which fields does the map erase?](v1544-curvature.md) · [Research guide](research-ladder.md) · [V15.46 · Where did the joint state come from? →](v1546-representation.md)

---

Historical detail withheld pending source provenance.

The notice applies to unrecovered legacy wording.

<span id="24-sep-field-note-visualization-not-a-new-gate"></span>
