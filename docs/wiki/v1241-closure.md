---
title: "V12.41 · A qubit identity and a deliberately broken control"
---

# V12.41 · A qubit identity and a deliberately broken control

A prescribed sequence rotates a qubit state. At each of 121 positions the program compares two expressions for the same bracket of Pauli observables. It also evaluates an intentionally altered expression.

| Maximum absolute discrepancy | Value |
| --- | ---: |
| Exact expression in the saved table | 0 |
| Altered control | 0.297 |

The zero is a numerical report for this implementation. The control shows what the comparison detects when the identity is broken.

[![Original verification plot comparing the bracket and control](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation_verification.png)](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation_verification.png)

*Original verification plot comparing the bracket and control* · [Original file](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation_verification.png)

[![Original animation of the ordered parameter sweep](https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation.gif)](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation.gif)

*Original animation of the ordered parameter sweep* · [Original file](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation.gif)

## What this changed for the hypothesis

The algebra constrains relationships across the supplied transformations. The sweep parameter orders the pictures. Nothing in this calculation causes the system to take another step. That distinction matters when asking how an interaction begins.

## Evidence and scope

[Design](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/docs/superpowers/specs/2026-09-10-v1241-public-simulation-design.md) · [121 diagnostics](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation_diagnostics.csv) · [Run log](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation_run.log) · [Original movie](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/outputs/v1241_public_simulation.mp4) · [Program](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/UQCF_GEM_v12_41_PUBLIC_SIMULATION_COMPLETE/uqcf_v1241_public_sim.py).

*This reconstruction uses public sources. The connection to Revision 28 is a retrospective interpretation.*

[Follow the discoveries](research-ladder.md) · [Historical archive](index.md)

---

Historical detail withheld pending source provenance.

This notice applies to unrecovered legacy text.
