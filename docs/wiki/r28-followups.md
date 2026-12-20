# What can the receiver actually distinguish?

**Revision 28 · 20 December 2026** · [Adopted edition](https://github.com/proteinfoldingengine/WetLabEngine/blob/52282e9b13ddda766132ca2ca889f6eb64b79df3/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28_ADOPTED.md) · [Research copy](https://github.com/proteinfoldingengine/WetLabEngine/blob/3bced78061c4d951b430938ee9088643ba49b7cb/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md) · [Research progress](genesis-pin-research-progress.md)

In the four-state example, a mathematical rule can separate the states into two classes. A receiver restricted to three particular tests cannot tell the classes apart reliably, even if it chooses each test using every earlier outcome. What changes when the receiver gets a reference?

## A reference can change the answer

The gap below compares the lowest probability of a yes for one class with the highest probability for the other. A strictly positive gap separates the classes at the level of their response probabilities.

| Resources available in the archived example | What the receiver can do |
| --- | --- |
| Only the three intersection tests | No finite adaptive sequence gives a positive gap. |
| The specified relay with a known reference | A binary test gives a gap of 112/1809, about 6.19 percentage points. |
| The same relay after averaging over a forgotten uniform reference | The class signal disappears. |
| Two inputs and a joint comparison | The question changes to whether the classes agree. The optimal worst-case gap is 2/27, about 7.41 percentage points. |

[Reference test](https://github.com/proteinfoldingengine/WetLabEngine/blob/5dbf4f6eb682212c642ff806a9fa0ccae46c4dda/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/PHASE_AVAILABILITY.md) · [Agreement test](https://github.com/proteinfoldingengine/WetLabEngine/blob/f495b71a03e246a00e64d6b72f25559cd96f0284/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/SHARED_PHASE.md)

The receiver needs a physical way to use the reference or compare the inputs. The model specifies those resources. The scientific question is whether an interaction can provide them on its own.

## What changed in the research copy

The [adopted edition](https://github.com/proteinfoldingengine/WetLabEngine/blob/52282e9b13ddda766132ca2ca889f6eb64b79df3/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28_ADOPTED.md) ends at entry 189. The [working copy](https://github.com/proteinfoldingengine/WetLabEngine/blob/3bced78061c4d951b430938ee9088643ba49b7cb/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md) records subsequent research separately. Neither extension changes the adopted text.

**190 · Where did the contrast go?** [Grok’s review](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7896755760) supports §5.6 for the specified channel. If the relevant input contrast is nonzero, the complete complementary output must carry a distinction even when the stopped receiver is silent. This makes no guarantee about access to that output or about how the contrast arose.

**191 · Which relationships are usable?** [The comparison](https://github.com/proteinfoldingengine/WetLabEngine/tree/3bced78061c4d951b430938ee9088643ba49b7cb/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/followup_33/) links the 17 studies without direct citations in the adopted text and maps the 16 already cited. Section 4.2 distinguishes defining a phase class from reading it. Section 4.3 explains how several different scores can reflect one underlying coherence. Section 4.10 identifies the extra geometric condition needed for a shared pair to rule out orthogonal hidden directions in this example and credits the source for the third-quartet test.

**[Grok’s independent review](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7896874252).** Grok supported the additions to §§4.2, 4.3 and 4.10 within the specified models. All 33 source mappings matched, and Grok reproduced all 34 archived outputs. The adopted edition still ends at 189.

[Review scope](https://github.com/proteinfoldingengine/WetLabEngine/blob/3bced78061c4d951b430938ee9088643ba49b7cb/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/followup_33/REVIEW.md) · [Grok’s clarification](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7896925446)

**Which condition matters?** In the cycle calculation, fixing six overlap magnitudes forces some complete cycle to have strength above 23/311040 on every edge. That estimate is conservative. Allow the magnitudes to vary and all strengths can approach zero together, even when the same vector and projector dependencies survive. The cycle describes constraints among the rays. It supplies no sequence of physical events.

For rows 6, 7, 14 and 15, Grok checked the algebra and reran the supplied programs. Some helper routines were not independently reimplemented. The remaining historical mappings were checked against their sources. The physical origin of the interaction remains open.

## From the original reports to the manuscript

The row numbers identify the comparison below. The last column gives references in the adopted edition. A dash means that the working copy supplies the direct source through entry 191.

| Row | Source report | Section | Adopted reference |
| ---: | --- | --- | ---: |
| 1 | [Intrinsic visibility](https://github.com/proteinfoldingengine/WetLabEngine/blob/71dd265f0e496e74072da4c4179bca06dd0f491c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/INTRINSIC_VISIBILITY.md) | §4.2 | — |
| 2 | [Phase availability](https://github.com/proteinfoldingengine/WetLabEngine/blob/5dbf4f6eb682212c642ff806a9fa0ccae46c4dda/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/PHASE_AVAILABILITY.md) | §4.2 | — |
| 3 | [Shared phase](https://github.com/proteinfoldingengine/WetLabEngine/blob/f495b71a03e246a00e64d6b72f25559cd96f0284/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/SHARED_PHASE.md) | §4.2 | — |
| 4 | [Overlap phase](https://github.com/proteinfoldingengine/WetLabEngine/blob/ccdd64f9b9833efb088a9884722bad2d40cea739/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/OVERLAP_PHASE.md) | §4.2 | — |
| 5 | [Phase order](https://github.com/proteinfoldingengine/WetLabEngine/blob/2a5d2466797b78882e668e243c5845aab0202e3c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/PHASE_ORDER.md) | §4.2 | — |
| 6 | [Completion overlap](https://github.com/proteinfoldingengine/WetLabEngine/blob/96678f2bc602bc0ddd41e75e78371b143473119c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/COMPLETION_OVERLAP.md) | §4.2 | — |
| 7 | [Closed phase](https://github.com/proteinfoldingengine/WetLabEngine/blob/ef0a2fd907752f8f1aedf6cd0dacd48b2eaf44cc/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/CLOSED_PHASE.md) | §4.2 | — |
| 8 | [Cycle strength](https://github.com/proteinfoldingengine/WetLabEngine/blob/2fef3365634aae64e6b35a236d0503cee533794d/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/CYCLE_STRENGTH.md) | §4.2 | — |
| 9 | [Cycle weakening](https://github.com/proteinfoldingengine/WetLabEngine/blob/8da0754bc61e540fd8b6ef4a9da80d7a19fac675/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/CYCLE_WEAKENING.md) | §4.2 | — |
| 10 | [Collective identity](https://github.com/proteinfoldingengine/WetLabEngine/blob/e932d009933123f870bd61705a673531b91991be/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/COLLECTIVE_IDENTITY.md) | §4.3 | — |
| 11 | [Description rigidity](https://github.com/proteinfoldingengine/WetLabEngine/blob/2b9a7d6ab912cebc6279ebd4411a82383a43c861/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/DESCRIPTION_RIGIDITY.md) | §4.3 | — |
| 12 | [Incompatibility identity](https://github.com/proteinfoldingengine/WetLabEngine/blob/61de99f178c200754e875afd7ef4a576ba27a737/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/INCOMPATIBILITY_IDENTITY.md) | §4.3 | — |
| 13 | [Derived consistency](https://github.com/proteinfoldingengine/WetLabEngine/blob/24f4fe28ef4e7fee07cb1390d9cfa4b9ef696053/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/DERIVED_CONSISTENCY.md) | §4.3 | — |
| 14 | [Exclusion witness](https://github.com/proteinfoldingengine/WetLabEngine/blob/10f5dc743765c89ebdf7891218ec50c32c2b3de1/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/EXCLUSION_WITNESS.md) | §4.3 | — |
| 15 | [Exclusion gain](https://github.com/proteinfoldingengine/WetLabEngine/blob/7740f6deec613c089238e30b8e21602153f9279b/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/EXCLUSION_GAIN.md) | §4.3 | — |
| 16 | [Distinction consistency](https://github.com/proteinfoldingengine/WetLabEngine/blob/0b41521cef5f2abd254f40388820ad48f9255c04/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/DISTINCTION_CONSISTENCY.md) | §4.3 | — |
| 17 | [Hidden identity](https://github.com/proteinfoldingengine/WetLabEngine/blob/12cde371858815d9c93b3f4d1049524924b1e74c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/HIDDEN_IDENTITY.md) | §4.3 | — |
| 18 | [Plane visibility](https://github.com/proteinfoldingengine/WetLabEngine/blob/2bebb05719d83ae72ee51ec71955e26fc32e22d1/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/PLANE_VISIBILITY.md) | §4.3 | 31 |
| 19 | [Mutual reference](https://github.com/proteinfoldingengine/WetLabEngine/blob/740e979fa76bc450080f29b00d690061130ff199/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/MUTUAL_REFERENCE.md) | §4.3 | 32 |
| 20 | [Overlap geometry](https://github.com/proteinfoldingengine/WetLabEngine/blob/b6ace50f9ab02c5749804a04385b0309283a6a52/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/OVERLAP_GEOMETRY.md) | §4.3 | 42 |
| 21 | [Edge concealment](https://github.com/proteinfoldingengine/WetLabEngine/blob/a62d9b4fffb12606bcc99e44f7a94b23a0aa403b/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/EDGE_CONCEALMENT.md) | §4.10 | 56 |
| 22 | [Intersection branches](https://github.com/proteinfoldingengine/WetLabEngine/blob/2fa6c3ddc8ffe61f18d269bcbbd5f61aeaf12af8/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/INTERSECTION_BRANCHES.md) | §4.10 | 56 |
| 23 | [Third dependency](https://github.com/proteinfoldingengine/WetLabEngine/blob/f79fc48aa113fa289b5aa5737aeb7e66ab9f7e5f/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/THIRD_DEPENDENCY.md) | §4.10 | 57 |
| 24 | [Visibility consistency](https://github.com/proteinfoldingengine/WetLabEngine/blob/737030363d673b6ff72b3cf3e20f4550d98b5df1/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/VISIBILITY_CONSISTENCY.md) | §4.10 | 58 |
| 25 | [Joint exclusion](https://github.com/proteinfoldingengine/WetLabEngine/blob/d39bfb447d2e111033794c26eeb840654c5754d0/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/JOINT_EXCLUSION.md) | §4.12 | 61 |
| 26 | [Qualitative joint](https://github.com/proteinfoldingengine/WetLabEngine/blob/209acae05b6bac8d37926a26b3fc80bb2126887c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/QUALITATIVE_JOINT.md) | §4.14 | 63 |
| 27 | [Triple compatibility](https://github.com/proteinfoldingengine/WetLabEngine/blob/a0bd44f46b5418204f11e3e6ff9a3adae1545438/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/TRIPLE_COMPATIBILITY.md) | §4.16 | 67 |
| 28 | [Private gaps](https://github.com/proteinfoldingengine/WetLabEngine/blob/3e6873226c82eaed73fe17c28ce88a914857df6c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/PRIVATE_GAPS.md) | §4.23 | 76 |
| 29 | [Scale free](https://github.com/proteinfoldingengine/WetLabEngine/blob/4fcf29ce59ef1349de85d7e9d1ae282e027c3a83/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/SCALE_FREE.md) | §4.24 | 77 |
| 30 | [Capacity escape](https://github.com/proteinfoldingengine/WetLabEngine/blob/e739eb655fc814cdb22d0948f19934c4c2af0951/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/CAPACITY_ESCAPE.md) | §4.28 | 83 |
| 31 | [Distinction gain](https://github.com/proteinfoldingengine/WetLabEngine/blob/b5c905b7588852149f3c9397cbdf19ac2a7ebf8f/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/DISTINCTION_GAIN.md) | §4.29 | 84 |
| 32 | [Intrinsic gain](https://github.com/proteinfoldingengine/WetLabEngine/blob/6a7b6e62e532c504d63a98b5ef15ab503085fa8f/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/INTRINSIC_GAIN.md) | §4.30 | 85 |
| 33 | [Gain consistency](https://github.com/proteinfoldingengine/WetLabEngine/blob/b0834f533abee278daff12b4ddaff19816232660/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/GAIN_CONSISTENCY.md) | §4.32 | 88 |

## What was reproduced

The [merge](https://github.com/proteinfoldingengine/WetLabEngine/commit/37cc46e0daa6c11073730edf2480b12933546f5f) preserved all 101 evidence files, including five programs identical on both branches. There are 33 reports, 34 programs and 34 output logs. The qualitative joint study has two programs. All 34 runs matched the archived outputs byte for byte in two passes, 17,862 bytes per pass. These comparisons check the calculations. They cannot establish that a physical interaction occurs.

[Run the checks](https://github.com/proteinfoldingengine/WetLabEngine/blob/3bced78061c4d951b430938ee9088643ba49b7cb/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/followup_33/REPLAY.md) · [Program and output hashes](https://github.com/proteinfoldingengine/WetLabEngine/blob/3bced78061c4d951b430938ee9088643ba49b7cb/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/followup_33/runs.csv) · [Machine-readable comparison](../r28-followups.json) · [Historical archive](index.md)
