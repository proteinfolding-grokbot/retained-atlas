---
title: "V505 · Where does the balance fail?"
---

# V505 · Where does the balance fail?

Historical detail withheld pending source provenance.

**AR-0011 · Historical synthetic model · conditional results · Original source date 2026-05-14**

V498 assigned a response to a network. V505 asked whether the balance still worked when a local disturbance was concentrated along a narrow seam. It compared three ways of treating that disturbance across five grid sizes.

**Scientific review:** The original weak-form validation script reproduced all eight archived outputs byte for byte on 20 December 2026. This checks a numerical construction. Continuum convergence and physical identification remain open.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package) · [Machine-readable archive](../historical-recoveries.json)

## What the three panels mean

[![Original fields for the scale factor, source and curvature proxy](../assets/history/v505/omega_source_curvature.png)](../assets/history/v505/omega_source_curvature.png)

The model rescales a background geometry using a field Ω. It concentrates a correction where the source and two supplied indicators overlap. A weak balance compares the field change after weighting and summing over the grid. That can detect a contribution even when it is concentrated in a small region.

[![Original integrated defect mass and peak across five grids](../assets/history/v505/defect_measure_localization.png)](../assets/history/v505/defect_measure_localization.png)

The integrated correction rose from 0.1045 to 0.1088 as the grid grew from 48 × 48 to 192 × 192. Its peak stayed near 5.3–5.4. Five finite grids cannot establish a singular limit.

Sources: [V505_CONTINUUM_OBJECT_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/V505_CONTINUUM_OBJECT_REPORT.md) · [v505_weak_form_validation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_weak_form_validation.py)


## What the comparison actually recovered

[![Residuals with the correction omitted, smoothed or retained](../assets/history/v505/weak_form_conservation.png)](../assets/history/v505/weak_form_conservation.png)

On the finest grid the mean relative residual was 0.208674 without the correction, 0.000986 after smoothing and 0.0000837 with the localized term. The script generated its target using the localized term plus noise. The smaller error shows that the check detects the supplied structure. It cannot independently establish the law.

[![Mean scale and absolute gradient across grid refinements](../assets/history/v505/omega_refinement.png)](../assets/history/v505/omega_refinement.png)

[![Agreement with the simulated curvature proxy](../assets/history/v505/curvature_from_omega.png)](../assets/history/v505/curvature_from_omega.png)

The mean scale remained close to 1.1 while the mean absolute gradient rose from about 3.60 to 5.36. Stable averages did not settle local behavior. The localized residual also rose between the 72 and 96 grids, so its improvement was not monotone.

Sources: [v505_outputs/V505_RUN_RESULTS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/V505_RUN_RESULTS.md) · [v505_outputs/v505_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/v505_summary.csv)


## How the question changed

[V498](v498-retained-geometry.md) had made the assumed response explicit. [V513](v513-usable-reserve.md) next asked how to convert a nominal reserve into usable capacity. Both questions motivate the separation in [Revision 28 §1.1](genesis-pin-research-progress.md) between a premise supplied to a model and a consequence derived from it.

Sources: [V505_CONTINUUM_OBJECT_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/V505_CONTINUUM_OBJECT_REPORT.md)


## Original manuscripts, code, data and visuals

The date records the package commit in UTC. All five original PNGs are preserved without modification. The machine archive includes Git IDs and SHA-256 hashes. The replay used the specified script only.

| Original artifact | Verified provenance |
| --- | --- |
| [README.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/README.md) | Original bytes matched the pinned Git blob. |
| [V505_CONTINUUM_OBJECT_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/V505_CONTINUUM_OBJECT_REPORT.md) | Original bytes matched the pinned Git blob. |
| [V505_GROK_UPDATE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/V505_GROK_UPDATE.md) | Original bytes matched the pinned Git blob. |
| [v505_weak_form_validation.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_weak_form_validation.py) | Original bytes matched the pinned Git blob. |
| [v505_outputs/V505_RUN_RESULTS.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/V505_RUN_RESULTS.md) | Original bytes matched the pinned Git blob. |
| [v505_outputs/curvature_from_omega.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/curvature_from_omega.png) | Original bytes matched the pinned Git blob. |
| [v505_outputs/defect_measure_localization.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/defect_measure_localization.png) | Original bytes matched the pinned Git blob. |
| [v505_outputs/omega_refinement.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/omega_refinement.png) | Original bytes matched the pinned Git blob. |
| [v505_outputs/omega_source_curvature.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/omega_source_curvature.png) | Original bytes matched the pinned Git blob. |
| [v505_outputs/v505_summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/v505_summary.csv) | Original bytes matched the pinned Git blob. |
| [v505_outputs/v505_summary.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/v505_summary.json) | Original bytes matched the pinned Git blob. |
| [v505_outputs/weak_form_conservation.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v505_continuum_object_package/v505_outputs/weak_form_conservation.png) | Original bytes matched the pinned Git blob. |

[Return to the Historical Research Archive](index.md).

