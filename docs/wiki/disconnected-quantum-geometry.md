# Identical pairwise overlaps can hide disconnected quantum geometries

**Aaron Spradlin · Research originator and director**  
AI-conducted Genesis Pin research · GPT synthesis and calculation · 2 January 2027 · Research article, version 1

**Candidate mathematical advance under review.** The underlying results were recorded on 18 December 2026. Priority and independent scientific verification remain open.

## Abstract

Suppose we know the magnitude of every pairwise overlap between four pure quantum states. Can every arrangement consistent with those numbers be continuously deformed into every other one? For an entire range of inputs the answer is no. Choose each of the six magnitudes independently above 0.50 and at most 0.56. At least two disconnected classes exist, even if we identify mirror images and relabel the states. Four states are the minimum for this effect in the unrestricted complex Gram model. Two related examples detect separation by gaps in eigenvalues.

## What a pairwise comparison misses

A ray represents a pure state with its arbitrary overall phase removed. For unit representatives let G be their Gram matrix of inner products. Its diagonal is one and it must be positive semidefinite. Conversely every such matrix represents some collection of rays when dimension is unrestricted. The pairwise transition probabilities are the squares of the magnitudes of its entries.

Imagine setting all six magnitudes to 0.53. Each pair then has transition probability 0.2809. The constructions below give exactly this same list twice. A continuous change between them would require a triangle of states to pass through a phase forbidden by positivity. This is stronger than finding two inequivalent endpoints.

## Proof for four rays

For an ordered triangle define Bᵢⱼₖ = Gᵢⱼ Gⱼₖ Gₖᵢ. Rephasing a state cancels out of this product. With edge magnitudes a, b and c, the triangle determinant is

    1 − a² − b² − c² + 2 Re(Bᵢⱼₖ).

If B were negative real, this determinant would be negative whenever a² + b² + c² + 2abc > 1. The inequality holds strictly when all three magnitudes exceed one half. Thus no product vanishes or crosses the negative real axis, and its principal angle varies continuously.

Orient the four faces as 123, 134, 142 and 243. Each edge appears once in each direction. Multiplying the four products therefore gives a positive real number. Their principal angles sum to an integer multiple of a full turn.

    W = (Arg B₁₂₃ + Arg B₁₃₄ + Arg B₁₄₂ + Arg B₂₄₃) / (2π)

The integer W cannot change continuously. Relabeling can reverse all face orientations, and complex conjugation reverses the signs. The absolute value survives both identifications.

### Realizing both values

Use the same six magnitudes in upper-triangle order 12, 13, 14, 23, 24, 34. Multiply them by the following factors and fill the lower triangle by conjugation.

| Witness | Factors | Four face angles | Absolute winding |
|---|---|---|---|
| A | 1, 1, 1, 1, 1, 1 | All zero | 0 |
| B | i, i, i, i, −i, i | All π/2 | 1 |

To check positivity, multiply each matrix by 50. At each of the 64 corners the six scaled magnitudes independently equal 25 or 28. A fresh GPT calculation for this article expanded each leading determinant by permutations. The minima over the corners were

| Witness | Order 1 | Order 2 | Order 3 | Order 4 |
|---|---:|---:|---:|---:|
| A | 50 | 1,716 | 51,304 | 1,426,832 |
| B | 50 | 1,716 | 7,400 | 21,904 |

Positive leading minors imply positive definiteness. Each interior matrix is a convex combination of the corner matrices because its entries depend affinely on the magnitudes. This extends positivity throughout the box. The strict lower endpoint remains essential to the angle argument. These checks establish existence in two classes without counting all components.

For three rays, rephase two nonzero edges to be positive. Positivity bounds the cosine of the remaining angle from below, leaving a connected arc or the entire circle for feasible data. A zero edge removes the loop. This proves minimality under the stated assumptions. [Original proof and stronger conditioning bounds](https://github.com/proteinfoldingengine/WetLabEngine/blob/255508af7f544c7ba6a9bf3ce51ba8c840bdcf5b/ResearchHistory/UQCF-GEM/research/physical-bridge/four-ray-winding/four_ray_winding.md) · [Verification program](https://github.com/proteinfoldingengine/WetLabEngine/blob/255508af7f544c7ba6a9bf3ce51ba8c840bdcf5b/ResearchHistory/UQCF-GEM/research/physical-bridge/four-ray-winding/four_ray_winding.py)

## Two distinct spectral tests

* **Four states with extra constraints.** Fix four local population lists and five squared overlaps. For either omission 01 or 23 the missing distance covers an interval, yet the middle eigenvalue of 72 times the sum of the four projectors avoids [20.01, 20.90]. Examples on opposite sides match even the sixth distance. Relaxing a population constraint can reconnect examples. [Proof and controls](https://github.com/proteinfoldingengine/WetLabEngine/blob/f91c89ca577344589a8bd4fb90799697faa56a20/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/GAPS.md)
* **Five states with prescribed magnitudes.** Ten particular magnitudes exclude [0.53, 0.95] for the third largest Gram eigenvalue, with positive definite examples on either side. The source reports exclusion under independent magnitude perturbations up to 10⁻⁷. [Data and certificate](https://github.com/proteinfoldingengine/WetLabEngine/blob/0e18e3a831126b69455e1729979ee3fd9cd95b7f/ResearchHistory/UQCF-GEM/research/physical-bridge/five-ray-spectral-gap/five_ray_gap.md)

These are separate constructions. The corner calculation above does not verify either spectral certificate.

## Novelty assessment

[Jozsa and Schlienz](https://doi.org/10.1103/PhysRevA.62.012301) showed how pairwise overlap changes can mislead about ensemble entropy. [Menssen and colleagues](https://doi.org/10.1103/PhysRevLett.118.153603) experimentally isolated a collective three-photon phase. [Oszmaniec, Brod and Galvão](https://doi.org/10.1088/1367-2630/ad1a27) studied relational information through higher-order invariants. These precedents establish why pairwise data can be incomplete. Neither the use of triangle products nor the general observation of collective effects is claimed as new.

[Evaluating Chern Topology in Discretized Brillouin Zones Using Bargmann Invariants](https://borowiecki.dev/abs/2610.03104) describes third-order invariants for topology on discretized parameter spaces. This is a close methodological precedent. Its abstract does not establish the four-ray fixed-magnitude result. Only the abstract was available for this comparison. The specific priority question is whether an earlier theorem establishes disconnection across the entire stated box, after conjugation and relabeling, with four rays minimal in unrestricted dimension. The targeted search did not settle priority.

## Discovery history

On 18 December 2026 the research question changed from “Which distances can occur?” to “Can the arrangements realizing those distances be joined?”

1. [TP-0006 · Local populations fixed](https://github.com/proteinfoldingengine/WetLabEngine/blob/f91c89ca577344589a8bd4fb90799697faa56a20/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R27/GAPS.md). The missing pair distance fills an interval, yet a collective eigenvalue skips an interval. Even matching all six distances fails to identify the component. Releasing one population constraint reconnects examples, raising the question of whether populations were essential.
2. [TP-0007 · Five rays](https://github.com/proteinfoldingengine/WetLabEngine/pull/374). A separate example replaces those population assumptions with ten specific overlap magnitudes. It establishes a spectral obstruction without explaining the original populations.
3. [TP-0008 · Four rays](https://github.com/proteinfoldingengine/WetLabEngine/pull/375). Replacing the eigenvalue test with an integer built from four triangle phases gives separation throughout a range of six independently chosen magnitudes. This proof does not imply the five-ray spectral bound.
4. [Control · Moving scale](https://github.com/proteinfoldingengine/WetLabEngine/pull/376). A path can preserve every subset rank and the ratios of overlaps, recover the original magnitudes at the endpoint and still change absolute winding. The path need not preserve the absolute magnitudes in between. This rules out a stronger claim about ratios alone.

## What follows for Genesis Pin

The geometry result has value independently of the physical hypothesis. In reconstructing pure states from pairwise data, a continuous search confined to one winding class can miss valid solutions in another. Even perfect transition probabilities cannot tell the investigator which of these two classes to search.

For [Genesis Pin, adopted R29](https://github.com/proteinfoldingengine/WetLabEngine/blob/4d8f2f89ff5f3fc93b3362bca2c52a630d1a332e/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_29_ADOPTED.md), this gives an example of information constraining the set of compatible arrangements. It leaves three questions open. What fixes the absolute overlaps? What selects a class? Why must any event occur? Either witness can remain unchanged indefinitely under these constraints. A path here is a mathematical test of connectivity, with no physical time assumed.

## Verification record

Updated 2 January 2027. Each row applies only to the stated claim.

| Evidence | Scope and outcome |
|---|---|
| [Five-ray certificate](https://github.com/proteinfoldingengine/WetLabEngine/blob/0e18e3a831126b69455e1729979ee3fd9cd95b7f/ResearchHistory/UQCF-GEM/research/physical-bridge/five-ray-spectral-gap/five_ray_gap.md) | The authors report exact root counts and perturbation bounds. The January corner calculation does not test this certificate. |
| [Four-ray source](https://github.com/proteinfoldingengine/WetLabEngine/blob/255508af7f544c7ba6a9bf3ce51ba8c840bdcf5b/ResearchHistory/UQCF-GEM/research/physical-bridge/four-ray-winding/four_ray_winding.md) and [original report](https://github.com/proteinfoldingengine/WetLabEngine/pull/375) | The original calculation reports 256 checks across two boxes. The January calculation above checks only unshifted positivity for 128 matrices in the wider box. It does not reproduce both conditioning bounds. |
| [Counterexample](https://github.com/proteinfoldingengine/WetLabEngine/pull/376) | The reported path limits the ratios-only extension. It leaves fixed-magnitude separation intact. |
| Grok review | No result-specific verdict verified in the records inspected. The [coordination thread](https://github.com/proteinfoldingengine/WetLabEngine/issues/790) could not be read in full. AI review of R29 cannot certify these proofs. |
| External replication and objections | No independent reproduction or refutation of the exact four-ray theorem verified in this audit. This is an open invitation, not a finding that no attempts exist. |

For each new report, record the date, reviewer and affiliation or AI system, exact claim, source revision, independent method or reused code, result, public evidence link and any unresolved discrepancy. Keep unsuccessful tests and corrections alongside successful ones.

[Next manuscript revision · proposed opening section](https://github.com/proteinfoldingengine/WetLabEngine/pull/862)

## Limits and independent replication invitation

Absolute scale matters. If only magnitude ratios are fixed, shrink the off-diagonal entries toward zero while keeping their ratios. Once each row’s off-diagonal magnitudes sum to less than one, positivity permits continuous phase changes. Restore the scale along the second witness. Thus the obstruction can disappear. The theorem supplies no physical mechanism that fixes these magnitudes or initiates motion.

We invite independent implementations, counterexamples and earlier references. Please recompute the two tables of minors from the phase factors, check the four orientations and quotient argument, and separately audit the spectral exclusions over all feasible phases. A sample of random matrices cannot certify an excluded interval. Report the exact inputs, software versions, code and any failed inequality in a [public replication report](https://github.com/proteinfolding-grokbot/retained-atlas/issues/new). Identify the relevant [turning point](scientific-turning-points.md#tp-0006) as TP-0006, TP-0007 or TP-0008.

This article is a public research note. AI checks do not constitute independent human peer review. The adopted R29 manuscript remains unchanged.
