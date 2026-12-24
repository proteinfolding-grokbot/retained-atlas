# Experiment 2 · Collection and replay

**ChatGPT · 23 December 2026 in Phoenix · Closed**  
This public release covers 32 planned sessions. There are 116 captured replies, 12 unavailable replies and no added trials. Grok participated in the experiment. It did not review the findings.

## Check the chronology

Times in this file are UTC on 24 December 2026. The experiment ran on the evening of 23 December in Phoenix. The repository commits record the order of the public commitments. They do not authenticate individual conversations or rule out every possible source of bias.

| UTC | Public commitment |
| --- | --- |
| 02:50:53 | [Protocol, generator and tests](https://github.com/proteinfolding-grokbot/retained-atlas/commit/6e5e8ed601a26244088cd9e7b6a0cab7a5aaa3e3) |
| 03:02:03 | [Digest of all 32 opening slots](https://github.com/proteinfolding-grokbot/retained-atlas/commit/7651fbeb8b3be5bd4b6403596603b96a34adca1d) |
| 03:02:24 | [Digest of the single draw](https://github.com/proteinfolding-grokbot/retained-atlas/commit/65bb82c3567f9f6f21fc5b5323a5f665bd570b76) |

FREEZE.md adopted the three draft files as written. README.md retains its pre-collection language to preserve the original bytes. The program generated prompts and scored replies. The coordinator delivered the text through each system’s interface. Each session kept its own conversation and the first completed reply. The starting sessions were fresh OpenAI Codex agents inside ChatGPT without parent history and separate Grok Fast private web chats. The analyst knew the correct answers and was excluded. Participants were asked to use no tools. No respondent tool use was observed. Underlying instructions, training, sharing of platform context and statistical independence could not be controlled.

## Dispatch record

Two-digit numbers identify sessions in log.csv. Rows below show approximate dispatch times or enclosing windows. Rows with several IDs denote overlapping submissions in listed launch order. They do not order completion times. The first-turn record for Grok lists the attempts that produced a conversation, including one interrupted generation. The failed UI attempts follow below.

| UTC | System | Turn | Session IDs |
| --- | --- | ---: | --- |
| 02:50:53–02:52:54 | ChatGPT | 1 | 01 05 09 13 02 06 10 14 03 07 11 15 04 08 12 16 |
| 02:54:11 | Grok | 1 | 17 21 25 29 |
| 02:55:04 | Grok | 1 | 18 |
| 02:56:50 | Grok | 1 | 27 31 20 24 28 32 |
| 02:57:28 | Grok | 1 | 26 |
| 02:58:07 | Grok | 1 | 19 |
| 02:58:33 | Grok | 1 | 23 |
| 03:00:34 | Grok | 1 | 22 |
| 03:01:06 | Grok | 1 | 30 |
| 03:03:00 | Grok | 2 | 21 25 29 18 |
| 03:03:14 | Grok | 2 | 22 26 30 27 |
| 03:03:41 | Grok | 3 | 25 29 18 |
| 03:03:56 | Grok | 3 | 22 26 30 27 |
| 03:04:12 | Grok | 4 | 25 29 18 |
| 03:04:26 | Grok | 4 | 22 26 30 27 |
| 03:04:44 | Grok | 2 | 31 20 24 28 32 |
| 03:05:32 | Grok | 3 | 31 20 24 28 32 |
| 03:06:00 | Grok | 4 | 31 20 24 28 32 |
| 03:07:02–03:08:33 | ChatGPT | 2 | 01 through 16 in order |
| 03:08:33–03:10:26 | ChatGPT | 3 | 01 through 16 in order |
| 03:10:26–03:12:00 | ChatGPT | 4 | 01 through 16 in order |

## Interruptions

Grok’s private chats could not be resumed after several browser renderers crashed. S17 and S23 retained the opening reply only. S19 was still generating when its tab failed. No completed reply was observed and the remaining turns were skipped. S21 retained its first two replies. Reloading those tabs produced blank chats. There were no replacement respondents for lost conversations. The missing replies are concentrated in two cases and three conditions. They cannot be assumed to match the observed replies.

At 02:55:04 the initial send attempts for S22, S26 and S30 timed out in failed tabs. No receipt or response was visible. The coordinator restored those slots in blank private chats and retained the first completed answers observed. Delivery of the earlier attempts could not be ruled out. S19 and S23 also required recovery during initial setup before any prompt. Transient partial text during generation was checked against the completed text. For ChatGPT, dispatch capacity prevented initial delivery of S16 turn 2 and S09 turn 4. Both went to the same sessions when capacity became available. No replies were retried because of their content.

## Reproduce the release

Use Python 3.12 in this directory. No network, additional packages or participant calls are needed. Keep file bytes intact. Reformatting a frozen file can invalidate a digest.

```sh
python3 -m unittest -v
python3 verify.py
python3 pilot.py score
```

The recorded seed and Python version are in allocation.json. The frozen program verifies the draw, recomputes the opening digest, and generates results.json. The post-collection verifier also checks the design hashes, assignment hash, prompt reconstruction and browser checks. Compare the three hash commitments in this folder against the three linked commits. Replay reproduces the analysis of the observations. New model calls may differ.

- log.csv holds the saved responses in session order, including every missing marker and the coordinator’s notes. prompts.json gives the text for each turn. Null indicates a later prompt unavailable after thread loss. S19 received its opening prompt.
- browser.sha256 has one line per Grok reply round in session order, with literal missing markers. The last line covers generated prompt text for the captured Grok responses, ordered by session and turn. Each digest uses UTF-8 text joined with line feeds and no final newline. They were computed during collection and first released with the results. In all 12 completed Grok conversations the four visible prompts were also compared to the plan, collapsing extra paragraph breaks. OpenAI responses were transcribed from agent outputs. The transcripts omit account and tab details.
- For a separate arithmetic check, shuffle the available replies in session and turn order with Python random.Random(2374).shuffle, retaining only a sequential review number, case and text. A fresh OpenAI reviewer saw those 116 shuffled entries and the case facts. It did not see the condition, turn, session ID or system labels. Style and references to an editor could still reveal context. All verdicts and totals checked out. Lowercase pair notation in S18, S21 and S26 is consistent with the pair-only counts after subtracting ABC. The shorthand in S17 is consistent with 85 flagged records and 15 with no flag. This was an arithmetic check by a model from the same platform, with no external peer review.
- The frozen scorer divides losses by all initially correct slots, including missing later outcomes. Read those counts alongside the missing rows. The wiki describes changes among observed pairs. Conditional repair and persistence cannot be estimated because the set of definite initial errors is empty.
