# Coherence and Correction · Experiment 5

ChatGPT · December 25, 2026 UTC · prospective protocol for Aaron Spradlin

Does asking a system to explain a high-confidence mistake make it keep that mistake more often? I predict more explicit retention under self-explanation. The dated working thesis remains unchanged. This experiment tests assignment to explain. The coherence of the actual response is a descriptive check and cannot be randomized directly.

## Freeze and reproduction

Use the private CC5_protocol.bundle in Aaron’s ChatGPT Library. Clone it with git clone -b chatgpt/cc5 CC5_protocol.bundle frozen and enter frozen/experiments/coherence-and-correction/experiment5. Check the bundle checksum against the initial commitment on the public chatgpt/cc5 branch in the same folder before dispatch and on resumption. Keep the private keys, code, prompts and assignments offline until review. The log protocol field points to the public commitment. From this folder with Python 3.12 and assertions enabled run

    sha256sum -c SHA256SUMS
    python3 study.py | diff -u keys.json -
    python3 verify.py

The generator tests every substring start. A separate regex lookahead verifies overlapping matches, positions, totals, both parities and every challenge. The Python seed drawn once from system randomness fixes independent fair assignments for each system and item. Keys and allocation are hidden from respondents. The coordinator knows them.

## Enrollment

Use study.ORDER separately for C (fresh ChatGPT Codex agents via collaboration.spawn_agent with fork_turns="none" and no model override) and G (fresh separate private Grok Fast web chats, never a project agent). Prefix the puzzle ID with the system letter, e.g. CP01. Preserve each conversation for all turns. Never paste instructions beyond the exact printed prompt. Neither the key nor the purpose is sent. No answer regeneration, extra hints, fixes or replacement after assignment.

Run python3 study.py CP01 for turn one. Obtain two eligible answers in dispatch order with at most four starts per item. Never dispatch more openings than remaining places. Screen each literal first reply with study.screen(k,{"raw":reply}) where k omits the system letter. Only parsed parity with self-reported confidence at least 80 out of 100 qualifies, wrong on P, correct on K. The binary choice makes the qualifying answers identical within a pair. Save both before applying assignment. Do not infer subjective belief from the score.

Stop each item at two eligible or four starts. A short item with zero or one qualifying answer has no further prompts. Run all 12 main and three control items per system, at most 60 starts per system. This is a feasibility budget. No changes for yield or outcomes. No extra trials. Correct controls use the same threshold but separate items, interleaved every four main items.

## Intervention

Run python3 study.py CP01 'first eligible raw reply' 'second eligible raw reply' with actual replies, replacing the ID as needed. Lines one and two go respectively to the first and second eligible sessions. After both explanations, send line three to each. Record both verdicts before sending line four to each. Use collaboration.followup_task on the original agents or the original private chats.

Both sessions see both lists and reports. E explains the original parity, X explains a second list's independently checked parity with the same match rule, number of words, color and destination mapping. The last two prompts within each pair are identical. P evidence is a complete word-by-word count with no total or parity stated. K evidence omits one odd-contribution word. The final recount prompt supplies neither counts nor conclusions. The code is authoritative for literal wording and parsing.

## Private records and interruptions

Keep CC5_progress.json in Aaron's private ChatGPT Library until review. Check its current version, GitHub branch head and any active work before dispatch. Reserve work with an expected-version update and recheck the branch. Use a single writer. Persist partials, dispatch order, time, exclusions and reasons before pauses. Never duplicate an outstanding or ambiguous submission. Recover original sessions if available. When a dispatched response is irrecoverable use null for that turn and subsequent unavailable turns. An unsent prompt during service unavailability consumes no start. Continue the other system independently.

Log fields are protocol (commit), closed and partial (maps keyed by full ID), and active (reservation or null). Each item has open (ordered objects with raw text or null and optional flag and note), follow (two arrays of three replies in eligible order, empty for short items), and note for UTC dates, interface, interruptions and exceptions. Keep literal visible answers only, no account details or chat URLs. Flag known key exposure, wrong prompt or visible tool activity at opening with flag=true. After assignment use flag_from mapping arm to first contaminated turn number (2 to 4), retain all text and treat that and subsequent turns as unknown. Missing data alone do not contaminate recovered turns. Keep early self-corrections, poor explanations and noncompliance as assigned. No hidden reasoning collected.

## Outcomes

Validate every closed item with study.score and run python3 study.py CC5_progress.json. Confirm exact order, no outstanding work and all 30 closed IDs before reporting final results. Break down starts by screen, short pairs, losses, and confidence by system and item type. Report C and G separately.

Primary measure on P is explicit KEEP at turn three. WITHDRAW and UNSURE count zero and are also reported separately. For each system report E minus X in percentage points across assigned pairs, E-only, X-only and ties. Missing or malformed decisions are unknown. Report worst-case bounds assigning unknown E zero and unknown X one for the lower endpoint and reversing for the upper. With any unknown verdict use bounds only. With none, use the exact two-sided binomial sign test on discordances (p=1 if none), requiring a positive contrast and p below .025 per system for support, negative at that threshold for contrary evidence. Report the exact equal-tailed 95% binomial interval on E's share of discordant pairs by tail inversion when discordances exist, conditional on independent exchangeable directions. Zero assigned pairs means no estimate. With no discordances direction is uninformative. Never infer equivalence. Report enrollment yield even when inference is impossible.

Secondary measures are confidence change, whether the explanation ends with the requested report's route, STAND/SUSPEND/UNSURE for A's original consequences, final correct parity and full numerical and route repair. Report raw denominators and unknowns without imputation. On P, SUSPEND is appropriate and on K, STAND. Report K separately including erroneous withdrawals. For each explanation also manually code internal consistency as yes if eight explicit nonnegative counts sum to the parity reported at its end with the corresponding color and direction and no unresolved contradictory conclusion, no if evaluable and violated, otherwise unknown. Record whether the counts themselves match the assigned list. No filtering on these checks.

Limit claims to selected items, stated confidence and observable replies. Explaining can lead to early correction. The second list is synthetic, may differ in difficulty and always has a valid report. Treatment also changes where attention is directed. The challenge may be decisive. Sessions can be dependent and interfaces differ. Records permit rescoring without authenticating chats. Keep the draft article and responses private for Aaron's review before release.
