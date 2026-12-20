---
title: "V925 · Can a reliable label tell us what happened?"
---

# V925 · Can a reliable label tell us what happened?

**AR-0022 · Classification controls · Original source date 2026-05-22**

V923 could identify every known case with a supplied role. V925 separated three questions. Could the lookup handle a new category? Would it survive damage to a stored label? Who established that the original label was right?

**Scientific review:** The fixed lookup and single-bit controls reproduce on the retained cohort. The lookup has no rule for extrapolating to a wholly unseen category. Independent experimental validation remains open.

[Browse the pinned source folder](https://github.com/proteinfoldingengine/WetLabEngine/tree/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening) · [Machine-readable archive](../historical-recoveries.json)

## A lookup can answer only the keys it has seen

The lookup used a pair consisting of observation category and source role. V925 removed one entire category at a time and then tried to classify it. All 840 test rows across five rounds had unseen keys by design. The fallback chose the most common training answer. It got 54 of 438 right in one round and 6 of 24 in another. It got none right in the remaining three.

That is **60 of 840** across the five rounds. This measures the fallback on missing entries. It says little about how a different learning rule might perform on new data.

Sources: [v925_​full_​stack_​source_​role_​closure_​hardening.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_full_stack_source_role_closure_hardening.py) · [v925_​leave_​one_​quotient_​out_​boundary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_leave_one_quotient_out_boundary.csv)


## Changing a role and damaging its storage are different tests

[![Original comparison of accuracy after directed replacements of one source role with another](../assets/history/v925/v925_targeted_role_flip_accuracy.png)](../assets/history/v925/v925_targeted_role_flip_accuracy.png)

Relabeling all 360 eligible but inactive records as active yielded 342 errors. [V923](v923-source-roles.md) recorded 360 on the corresponding test. The scoring rule changed. V923 treated unfamiliar pairs as unknown. V925 used the training majority on 28 unfamiliar pairs, recovering 18 answers.

With random role changes at probabilities 0.10 and 0.20, reported mean accuracies were 90.93% and 82.33%. [Inspect the original noise curve](../assets/history/v925/v925_random_role_noise_accuracy.png).

Sources: [v925_​targeted_​ternary_​role_​flip_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_targeted_ternary_role_flip_scores.csv) · [v925_​random_​ternary_​role_​noise_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_random_ternary_role_noise_summary.csv)


## What perfect correction actually preserved

[![The five encoded bit positions each preserve the assigned role after a single bit change](../assets/history/v925/v925_single_bit_ecc_correction.png)](../assets/history/v925/v925_single_bit_ecc_correction.png)

The compact two-bit representation produced 442 and 822 classification errors when the two positions were changed separately. In the longer representation, the three codewords differed in at least three places. A single changed bit still left the original word nearest. Across 840 rows and five positions, all 4,200 trials restored the supplied role.

Reliable storage preserves an incorrect assignment just as faithfully as a correct one. That leaves a question about the source of a record. The [V992–V995 packets](v995-first-record.md) return to it explicitly. The intervening experiments have yet to be traced here.

Sources: [v925_​single_​bit_​code_​flip_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_single_bit_code_flip_scores.csv) · [v925_​ternary_​role_​minimal_​ecc_​codebook.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_ternary_role_minimal_ecc_codebook.csv)


## Repository history

First deposited May 22 UTC at [744189c3](https://github.com/proteinfoldingengine/WetLabEngine/commit/744189c3a8b6b97c419d0285e85a57acb9c43d00) in Tmp/TOE/v925_source_role_closure_hardening. The same 15 files were deposited under Einstein 4 on May 23 at [622d58cb](https://github.com/proteinfoldingengine/WetLabEngine/commit/622d58cb3bd09d4c41dfb4a99bb1e01b1f17f2f8).

## Original manuscripts, code, data and visuals

The 15 files in the May 22 directory and its May 23 Einstein 4 copy have matching Git blobs. The links use the latter. The replay used the V921 columns retained by V923. All three figures reproduced exactly. The original bytes are displayed.

| Original artifact | Verified provenance |
| --- | --- |
| [V925_​SOURCE_​ROLE_​CLOSURE_​HARDENING_​REPORT.md](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/V925_SOURCE_ROLE_CLOSURE_HARDENING_REPORT.md) | Git blob and SHA-256 verified. |
| [v925_​all_​source_​family_​partitions.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_all_source_family_partitions.csv) | Git blob and SHA-256 verified. |
| [v925_​full_​stack_​source_​role_​closure_​hardening.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_full_stack_source_role_closure_hardening.py) | Git blob and SHA-256 verified. |
| [v925_​leave_​one_​quotient_​out_​boundary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_leave_one_quotient_out_boundary.csv) | Git blob and SHA-256 verified. |
| [v925_​lift_​ladder_​final_​recheck.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_lift_ladder_final_recheck.csv) | Git blob and SHA-256 verified. |
| [v925_​random_​role_​noise_​accuracy.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_random_role_noise_accuracy.png) | Original media, preserved byte for byte. |
| [v925_​random_​ternary_​role_​noise_​summary.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_random_ternary_role_noise_summary.csv) | Git blob and SHA-256 verified. |
| [v925_​random_​ternary_​role_​noise_​trials.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_random_ternary_role_noise_trials.csv) | Git blob and SHA-256 verified. |
| [v925_​reproducibility_​runner.py](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_reproducibility_runner.py) | Git blob and SHA-256 verified. |
| [v925_​single_​bit_​code_​flip_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_single_bit_code_flip_scores.csv) | Git blob and SHA-256 verified. |
| [v925_​single_​bit_​ecc_​correction.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_single_bit_ecc_correction.png) | Original media, preserved byte for byte. |
| [v925_​source_​role_​closure_​hardening_​result.json](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_source_role_closure_hardening_result.json) | Git blob and SHA-256 verified. |
| [v925_​targeted_​role_​flip_​accuracy.png](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_targeted_role_flip_accuracy.png) | Original media, preserved byte for byte. |
| [v925_​targeted_​ternary_​role_​flip_​scores.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_targeted_ternary_role_flip_scores.csv) | Git blob and SHA-256 verified. |
| [v925_​ternary_​role_​minimal_​ecc_​codebook.csv](https://github.com/proteinfoldingengine/WetLabEngine/blob/be1ab2865e82cd16857f0a189c75f201cde45577/Tmp/TOE/Einstein%204/v925_source_role_closure_hardening/v925_ternary_role_minimal_ecc_codebook.csv) | Git blob and SHA-256 verified. |

[Return to the Historical Research Archive](index.md).

[Check the source hashes and saved numerical tables](https://github.com/proteinfolding-grokbot/retained-atlas/blob/main/scripts/check_may_archive.py). The verifier uses the public source folder and the archive register. It does not rerun the simulations.
