---
title: "V721 · What did the recovery window measure?"
---

# V721 · What did the recovery window measure?

Historical detail withheld pending source provenance.

**AR-0014 · Historical simulation · timing clarification · Original source date 2026-05-18**

The team asked whether watching a system recover could reveal how strongly it returns to a target. The movie shows the response. The code tells us when the measurement was taken.

**Scientific review:** On 20 December 2026 we replayed the original seeded simulation and scoring code. All four displayed statistics at frame 224 matched to three decimals. This spot check does not certify every frame.

[Original complete research package](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE) · [Machine-readable archive](../historical-recoveries.json)

## The original 380 frames

<video controls playsinline preload="metadata" style="width:100%;height:auto" src="../../assets/history/v721/shock.mp4"></video>

[Open the original MP4](../assets/history/v721/shock.mp4) · 28 frames per second. The blue and orange groups each contain eight simulated paths. The arrows show the restoring field supplied by the model.

At frame 224 (8 seconds), the mean absolute coordinate and spread are 0.020 and 0.020 for blue, 0.090 and 0.077 for orange. These displayed statistics differ from the Euclidean distance used for scoring.

Sources: [V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py) · [v724_stress_test_outputs/v721_ensemble_shock_demo (2).mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v721_ensemble_shock_demo%20%282%29.mp4)


## Two different counts of sixteen

The first of twelve shocks arrives at step 110. The program adds the impulse, performs 16 internal relaxation updates, then saves point 110. The shaded interval extends to point 126. That later point supplies the distance used in the score. The intervening steps include fresh noise.

The weak group averaged 10.09 reference standard deviations above the strong group. The code used the eight strong paths to set both the reference mean and its scale. The movie’s labels describe the assigned conditions. The printed separation is a standardized difference, not a significance test.

Sources: [V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py) · [v724_stress_test_outputs/v721_ensemble_shock_demo (2).mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v721_ensemble_shock_demo%20%282%29.mp4)


## Why the next control mattered

V721 used different random seeds for the groups and applied different restoring strengths even between shocks. The movie therefore leaves a question unanswered. Could an observer have separated the groups without the shocks?

The later report says passive measures also separated V722. [V723 and V724](v724-restoration-test.md) addressed that ambiguity by sharing a passive trajectory within each pair. Their question was narrower and more informative. What does the probe reveal once the prior history is held fixed?

For [Revision 28](genesis-pin-research-progress.md), the enduring distinction is between an encoded capacity, an available means of exposing it and an event that actually occurs. The simulation specifies the force and schedules every intervention. It cannot establish spontaneous initiation or a quantum mechanism.

Sources: [V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py) · [v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md) · [v724_stress_test_outputs/v721_ensemble_shock_demo (2).mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v721_ensemble_shock_demo%20%282%29.mp4)


## Original manuscripts, code, data and visuals

The V722 directory contains a script titled V721. The original V721 movie survives in the V724 folder. Both names and hashes are preserved in the source register.

| Original artifact | Verified provenance |
| --- | --- |
| [V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/V722/V721_FINAL_ENSEMBLE_SHOCK_DEMO.py) | Original Git blob matched. |
| [v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/V723_V724_PEER_REVIEW_REPORT.md) | Original Git blob matched. |
| [v724_stress_test_outputs/v721_ensemble_shock_demo (2).mp4](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/v724_stress_test_outputs/v721_ensemble_shock_demo%20%282%29.mp4) | Original Git blob matched. |

[Return to the Historical Research Archive](index.md).

