---
title: "V747–V771 · What could the fitted equations explain?"
---

# V747–V771 · What could the fitted equations explain?

**AR-0018 · Historical model comparison · proof status preserved · Original source date 2026-05-19**

The project asked whether local repair and remaining capacity could explain the shape of the simulated field. The May records preserve an important limit. A formula can reproduce a quantity that its own definition already determines. Predicting it from other information is a separate test.

**Scientific review:** The 20 December audit checked all 24 saved grid and depth combinations against the V759.1 summary and compared the later reports with their archived outputs. The V771 packet preserves a request for review and a checklist. A completed review and the programs for rerunning the fits are absent from the packet.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work) · [Machine-readable archive](../historical-recoveries.json)

## Two ways to describe the same field

Starting from the [V745 field proposal](v745-omega-film.md), the team defined φ as the logarithm of a positive factor Ω. One quantity, G, measures how a point differs from its neighbors through the Laplacian of φ. The second, R, weights that same quantity by a local scale.

**G = −2 Δφ**

**R = exp(−2φ) G**

V747 compared G with a proposed source. The reported fit was weak, with R² of 0.292 against 0.270 in the null comparison. The team then tested which features of the source could account for the field across multiple grid sizes.

Sources: [V747_STEP4_STRUCTURAL_GR_MATCHING.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V747_STEP4_STRUCTURAL_GR_MATCHING.md) · [V771_peer_review_packet/V767_DUAL_BRANCH_DERIVATION_MEMO.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/V767_DUAL_BRANCH_DERIVATION_MEMO.md)


## What improved the fit

V759.1 recorded eight grid sizes and three update depths. Recomputing from those 24 rows gives mean R² of 0.996006 for G and 0.999638 for R. The lowest values were 0.991367 and 0.999364. They describe the tested grids and fitted formulas.

V765 asked what the source terms contributed. Values at a point gave R² of 0.241 and first derivatives alone gave 0.514. Using the Laplacians of repair and surplus gave 0.993. In this comparison, the variation relative to neighbors carried information that the simpler choices missed.

V766 reported a near-perfect match when G was multiplied by exp(−2φ). That calculation recovers R by definition. A separate fit without the two explicit exponential terms still achieved R² of 0.996964. The comparison supports useful predictors in the tested family and leaves uniqueness open.

Sources: [V771_peer_review_packet/v759_1_dual_branch_scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v759_1_dual_branch_scores.csv) · [V771_peer_review_packet/v759_1_dual_branch_source_freeze_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v759_1_dual_branch_source_freeze_results.json) · [V771_peer_review_packet/v765_lower_order_falsification_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v765_lower_order_falsification_results.json) · [V771_peer_review_packet/v766_r_side_conformal_correction_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v766_r_side_conformal_correction_results.json)


## Why the team stopped short of a law

V769 retained fitted coefficients. V770 called the structure closed within ordered updates while explicitly leaving the continuum proof, coefficient derivation and physical meaning of ordering unresolved. V771 asked whether a simpler source could do as well and whether the result depended on a particular update schedule.

That last question matters for the Genesis Pin. In May, an ordering was a starting assumption. In [the later hypothesis](genesis-pin-research-progress.md), the open question is whether a relationship can itself make another distinction consequential. A fit across supplied steps cannot explain what initiates the next one.

The connection is a retrospective comparison. These simulations supply no derivation of the later quantum model. [Follow the next archived question about histories and endpoints](v997-genesis-pin-audit.md).

Sources: [V771_peer_review_packet/v769_intrinsic_coefficient_collapse_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v769_intrinsic_coefficient_collapse_results.json) · [V771_peer_review_packet/V770_STEP4_THEOREM_PROOF_STATUS_FREEZE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/V770_STEP4_THEOREM_PROOF_STATUS_FREEZE.md) · [V771_peer_review_packet/FALSIFICATION_CHECKLIST.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/FALSIFICATION_CHECKLIST.json) · [V771_peer_review_packet/README_PEER_REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/README_PEER_REVIEW.md)


## Original manuscripts, code, data and visuals

The early comparison and all twelve files of the V771 packet are indexed here. The project’s use of “structural closure” refers to the fitted simulation. The proof and physical interpretation were left open in the original status memo.

| Original artifact | Verified provenance |
| --- | --- |
| [V747_STEP4_STRUCTURAL_GR_MATCHING.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V747_STEP4_STRUCTURAL_GR_MATCHING.md) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/EXECUTIVE_SUMMARY.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/EXECUTIVE_SUMMARY.md) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/FALSIFICATION_CHECKLIST.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/FALSIFICATION_CHECKLIST.json) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/MANIFEST.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/MANIFEST.json) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/README_PEER_REVIEW.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/README_PEER_REVIEW.md) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/V760_FORMAL_STEP4_STRUCTURAL_CLOSURE_MEMO.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/V760_FORMAL_STEP4_STRUCTURAL_CLOSURE_MEMO.md) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/V767_DUAL_BRANCH_DERIVATION_MEMO.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/V767_DUAL_BRANCH_DERIVATION_MEMO.md) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/V770_STEP4_THEOREM_PROOF_STATUS_FREEZE.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/V770_STEP4_THEOREM_PROOF_STATUS_FREEZE.md) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/v759_1_dual_branch_scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v759_1_dual_branch_scores.csv) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/v759_1_dual_branch_source_freeze_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v759_1_dual_branch_source_freeze_results.json) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/v765_lower_order_falsification_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v765_lower_order_falsification_results.json) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/v766_r_side_conformal_correction_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v766_r_side_conformal_correction_results.json) | Verified against the Git blob and recorded SHA-256. |
| [V771_peer_review_packet/v769_intrinsic_coefficient_collapse_results.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/GR%20Work/V771_peer_review_packet/v769_intrinsic_coefficient_collapse_results.json) | Verified against the Git blob and recorded SHA-256. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_atrium_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
