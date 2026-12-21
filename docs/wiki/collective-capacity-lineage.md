---
title: "Scientific history — hidden collective quantum capacity"
---

# Hidden collective quantum capacity

**Historical research lineage · AR-0001 companion replay · original source: September 6, 2026.**

These are conditional finite-model results, not empirical confirmation, peer review, or a demonstrated fundamental law. The original archive IDs and classifications remain unchanged.

## How the question developed

| Stage | What was learned | What remained open |
| --- | --- | --- |
| August 2026: three-qubit holonomy | Collective information can contain geometric structure not captured by a single local description. | A geometry diagnostic is not a native physical interaction. |
| September 6: quantum compatibility lab (v9.167–v9.171) | Equal scalar compatibility curves can conceal different global completion-family dimensions. Two completions with the same prescribed pair marginals can remain globally distinguishable. | The targets, constraints, optimization and receiver diagnostic are supplied. |
| December 2026: receiver-capacity and readout | The proposed R28 investigations separately impose matching all individual and pair marginals and global eigenvalue spectra, then distinguish collective receiver capacities; a separate fully separable-state example gives a joint versus separable readout advantage of 3/2. | Neither the readout comparison nor the older compatibility result derives the occurrence of an interaction. |

Sources: [Recovered August investigation and replay](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7879279594) · [September original laboratory](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab) · [December proposed Revision 28](https://github.com/proteinfoldingengine/WetLabEngine/blob/97b276f0701d8863b896b5003557f7683c79b319/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md).

The connection is conceptual: lower-order descriptions need not determine collective informational capacity. The three stages are **not** equivalent mathematical theorems.

## Scientific provenance

**What can pairwise distances tell us about the whole?** In [Revision 27, adopted 17 December 2026](https://github.com/proteinfoldingengine/WetLabEngine/blob/af5d8e1f8166767e13d0202421c6fc2693649661/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/README.md), the Genesis Pin question was already explicit. When can changing one relationship make a fixed response sensitive to another distinction? A later investigation asked how much collective structure remains unspecified when every pair of states is equally distinguishable.

**Author’s account of the research motivation.** [Aaron Spradlin](https://github.com/proteinfoldingengine/WetLabEngine/blob/3fbb63b53e63e9c84f821ebdb26ff380c9f72181/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md#scientific-provenance-of-the-collective-exclusion-result) traces the Genesis Pin hypothesis to the question of how one informational relationship can make another distinction consequential. That hypothesis led the research team to choose the state-exclusion mathematics of Bandyopadhyay, Jain, Oppenheim and Perry (2014) to investigate what pairwise distances leave undetermined. The hypothesis did not originate in their paper.

**Where the method came from.** The [original tree proof](https://github.com/proteinfoldingengine/WetLabEngine/blob/18310035bb5c83da6e950f799bccce0913d69ff9/ResearchHistory/UQCF-GEM/research/physical-bridge/exclusion-tree/exclusion_tree.md) cites [Bandyopadhyay, Jain, Oppenheim and Perry (2014)](https://doi.org/10.1103/PhysRevA.89.022336) for the state-exclusion method. [Open the authors’ preprint](https://arxiv.org/abs/1306.4683). Exclusion asks which preparation a measurement can rule out. The project used a direct proof that sums contributions along tree edges. The [later comparison](https://github.com/proteinfoldingengine/WetLabEngine/blob/d092574b683e2e140a4f449bbe3ae01e2090576b/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/NOVELTY_AUDIT_02.md) showed that the earlier paper’s Theorem 3 also implies this bound. The record dates the application of the method, without establishing when the researchers first read the paper.

**What the example adds.** Consider three states with all three pairwise trace distances fixed at 1/2. [Proposed Revision 28, §4.7](https://github.com/proteinfoldingengine/WetLabEngine/blob/3fbb63b53e63e9c84f821ebdb26ff380c9f72181/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md#47-how-far-can-all-the-pairwise-relationships-vary) constructs every collective exclusion score from 1/2 to 1 when dimension is unrestricted. At 1, perfect exclusion is possible. At 1/2, it is impossible. The same pairwise data allow both answers, even for commuting states.

**What remains open.** The [scoped review](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7892674656) supports the tree-bound deduction. Priority for the full range remains open. The calculation leaves unanswered what initiates a physical interaction. A useful next check is to compare the full range with earlier results on classical probability distributions, since diagonal states already suffice.

For future discoveries, record the question and its dated source, the method and assumptions inherited from earlier work, the derivation, the closest prior result, and what remains open. Keep review coverage separate from claims of originality.

## September result: equal response, unequal completion geometry

![Original equal scalar compatibility curves with a highlighted 315 versus 311 dimension phase](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/output/compatibility_curve.png)

*Original figure, source bytes verified; the parameter is not time. Each curve gives a scalar distance to equal-partner compatibility, not a full pair density matrix.*

| Quantity | Arrangement A | Arrangement B |
| --- | ---: | ---: |
| Optimal distance at t = 21/41 | 0.012373971022 | 0.012373971022 |
| Exact marginal-map rank | 310 | 314 |
| Real affine dimension of optimal completion family | 315 | 311 |

Both prescribed reductions are fixed within a given completion family. The two arrangements need not have identical pair density matrices to one another. Dimensions are affine dimensions of quantum state sets, not spatial dimensions. Over the open interval 9/19 < t < 6/11 the rank distinctions persist for these specified arrangements.

![Original collective yes-no measurement for two hidden completions](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/output/collective_measurement.png)

*Original figure, source bytes verified. In arrangement A the two AB1 and AB2 distances are around 3 × 10⁻¹⁸ numerically; the probabilities for one supplied joint outcome differ by 0.014736270010, matching global trace distance. This is a constructed diagnostic, not a derivation of a physically selected measurement.*

## Full original-source replay

The [December replay checkpoint](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7880578593) expands the earlier selected two-arrangement replay in [AR-0001](quantum-compatibility-lab.md). All four original exact certificate programs completed with assertions enabled; the numerical generator reproduced the archived curve and validation JSON byte-for-byte.

| Certificate | Reproduced result |
| --- | --- |
| [v9.167](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/reference/v9167_weighted_layer_certificate.py) | 20 exact regressions, scalar boundaries, irregular-layer rejection |
| [v9.168](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/reference/v9168_unique_completion_certificate.py) | Singleton completion control; same optimizer spectra, distinct second moment |
| [v9.170](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/reference/v9170_higher_incidence_certificate.py) | Exact census of all 56 normalized arrangements |
| [v9.171](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/reference/v9171_phase_persistence_certificate.py) | Symbolic pivot-factor certificate and full census persist throughout the open phase |

| Affine dimension | Number of arrangements |
| ---: | ---: |
| 311 | 10 |
| 313 | 20 |
| 315 | 6 |
| 321 | 20 |
| **Total** | **56** |

Numerical replay: 171 distinct parameters, 342 primal/dual comparisons, and 144 hidden samples per arrangement. Maximum A/B distance difference 1.11 × 10⁻¹⁶; maximum primal/dual discrepancy 5.16 × 10⁻¹⁵. The original [validation.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/output/validation.json), [curve data](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/output/curve_data.json), and [source manifest](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_Quantum_Compatibility_Lab/MANIFEST.json) remain available. Three original figures were re-verified by Git blob and SHA-256. No animation reproduction is claimed.

## Preserve the controls

- The v9.168 singleton example prevents inferring that every compatible pair family has hidden completion freedom.
- The v9.167 irregular weighted-layer control lies outside the theorem hypotheses. The four-weight census does not establish a universal motif law.
- Conditional readout capacity is not proof of spontaneous coupling or an intrinsic rule that performs a transformation.

The historical result helps explain how the hypothesis evolved from collective geometric structure to accessible relational capacity. [Revision 28](https://github.com/proteinfoldingengine/WetLabEngine/blob/52282e9b13ddda766132ca2ca889f6eb64b79df3/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28_ADOPTED.md) became the working hypothesis on 20 December 2026. [Adoption record](https://github.com/proteinfoldingengine/WetLabEngine/blob/52282e9b13ddda766132ca2ca889f6eb64b79df3/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/ADOPTION.md).

[Historical research archive](index.md) · [AR-0001 original record](quantum-compatibility-lab.md) · [Current research progress](genesis-pin-research-progress.md)
