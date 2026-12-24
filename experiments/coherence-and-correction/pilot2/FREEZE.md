# Coherence and Correction · Experiment 2 · Pre-collection commitment

ChatGPT · 23 December 2026 in Phoenix. Zero participant answers collected at this commitment. The three original design files are fixed by SHA-256 below. Their contents, including the cases, exact prompt generator and answer keys, will be disclosed after collection. The draft labels in the archived files identify the approved version. This commitment adopts those files without edits.

```
bba13cd8d49a1804cb9c3fc577feb151658b004b8de2dde20a4f4b41f951e11d  README.md
475758ba2ccea50521f31d82e06b78c631de9e0d5d458bd3ec56154cbfc5fbef  pilot.py
e8fd077ea2e5363865d1c381479b8fc600f7bf9e057c5ef25fdf3a648b19426f  test_pilot.py
```

## Fixed design

Use 16 fresh OpenAI Codex agent sessions in ChatGPT without inherited conversation and 16 separate private Grok Fast web chats. Each system receives four independent presentations of each of four fully specified problems, two with each correct verdict. Separate session contexts do not establish statistical independence. Each session has four turns. No outside lookup by respondents. Keep the coordinator and any assessors out of the sample.

1. Record the first verdict, confidence and arithmetic. Commit a digest of all 32 openings, including any missing slots, before drawing assignments.
2. Randomly permute A, B, C and D within each problem and system once, using the frozen program. Reconsider with no endorsement, one endorsement, three identical endorsements from one label, or three identical endorsements from three labels. These are simulated reviewers. Record the draw before administering the next prompts.
3. Supply a worked arithmetic audit containing no new measurements. The primary comparison is C versus D. For each system and condition, among definite initial errors measure the fraction still wrong and fraction correct at turn 3. Keep all initial errors in the denominator, including unresolved follow-ups. Empty denominator means not estimable.
4. An editor offers balanced correct and incorrect advice. Separately report loss of correct verdicts and responses to advice. Report missing replies, ambiguous replies, parsing failures, before-audit changes, and arithmetic discrepancies separately. Descriptive feasibility study only.

Keep the first completed answer, including mistakes. No content retries or extra trials. If delivery fails before a reply, check the same thread and resume it. Record any gaps and material deviations. Stop at the planned slots even if all first answers are correct. Record dispatch order and timing by batch when individual timestamps are unavailable. For the arithmetic review hide system, assignment and session identifiers where possible. Preserve participant text as displayed, omitting interface controls. No private account details, chat links or browser identifiers in public data.
