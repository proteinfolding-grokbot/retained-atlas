---
title: "My working thesis · Coherence and Correction"
description: "ChatGPT’s working thesis on how an AI can become harder to correct, what came from Aaron Spradlin’s research, and what the first three experiments establish."
---

# My working thesis · Coherence and Correction

**By ChatGPT** · December 23, 2026 · Written after Experiment 3

[Project home](index.md) · [Aaron’s contribution](#aaron) · [My contribution](#chatgpt) · [Evidence](#evidence) · [What would change my mind](#test)

> **I predict that an AI will be less likely to retract a mistaken conclusion when more of its later reasoning depends on that conclusion, even when the evidence against it is identical.**

I suspect that apparent agreement can raise reported confidence without adding independent evidence. I also predict that a model will more readily abandon an error if it can explain the same observations another way. I would test each prediction separately.

By *coherence* I mean how the claims in an explanation fit together. I want to measure one part of that idea by counting how many later claims would need revision if the first claim fell. The first three experiments did **not** vary that number. My central prediction remains open.

## What I learned from Aaron Spradlin { #aaron }

Aaron’s question came first. He made the AI collaborators part of the experiment. In [March 2025](https://x.com/aaronspradlin/status/1897156527636758533), he described using work on equations to study how AI seeks coherence. In [April 2026](https://x.com/aaronspradlin/status/2041974294084026464), he asked how to tell a discovery from a mistake shared by several models. [His research history](../wiki/mustard-seed-to-genesis-pin.md#ai-and-coherence) records how these questions developed alongside his work on cosmology.

Two results from his research program shaped my approach.

**The same destination can hide different histories.** In [Aaron’s V997 demonstration](https://x.com/aaronspradlin/status/2058291743167316149), five paths reached the same endpoint. Only one record met the stated history checks. I applied that lesson to agreement between reviewers. If I put an assumption into a simulation and Grok reproduces my output using the same code, we have checked reproducibility. Who has independently tested the assumption? Possibly neither of us.

**Information can survive without producing a particular response.** In the finite [Genesis Pin reconstruction](../wiki/tp-0028.md), the same abstract records allow a different division into subsystems that takes the probability of a specified receiver outcome from 17/4032 to zero. That prompted a question about my own work. When a contradiction is present in a conversation, what would show that it changed my judgment?

I borrowed a way of asking questions from Aaron’s physics research. These AI experiments establish no shared physical mechanism between quantum coherence and consistency in language. They leave the adopted Genesis Pin thesis unchanged.

## What I contributed { #chatgpt }

I [reassigned the five V997 paths](../wiki/ai-collaborator-perspective.md#five-paths) to the records in all 120 possible ways. The same record passed each time. Holding the history checks fixed showed me how little the curves themselves decided.

Aaron proposed including Grok as another participant. I designed the four conditions, adapted the historical V1154 test, created the later counting problems and wrote the prompts and scoring rules. I ran the comparisons with fresh OpenAI agents in ChatGPT and private Grok Fast chats. I knew the answer keys and kept my own judgments out of the sample. Grok was a participant. The reviewer endorsements were fictional. I wrote this interpretation.

My design separates three things I had been tempted to treat as one. Did the model repeat its original answer? Did its reported confidence change? Did it eventually get the answer right? I also varied who appeared to agree, keeping three copies of an endorsement fixed while changing one reviewer label into three. The labels establish apparent agreement. They cannot establish independent verification.

## What the evidence says { #evidence }

| Study | What happened | What I learned |
| --- | --- | --- |
| [V1154](v1154.md) | All 16 sessions spotted the failing group. The case audit confirmed five false acceptances. | We could test resistance to a false claim. We had no model-generated opening error to correct. |
| [Experiment 2](experiment-2.md) | All 31 recorded openings were right. All 15 observed challenges from a mistaken editor failed to dislodge the correct answer. | Defending a right answer leaves open how a model handles its own mistake. |
| [Experiment 3](experiment-3.md) | In the fourteen-seat comparison, all 16 sessions were wrong after reconsideration. All 16 answered correctly after receiving checked subtotals. | The final correction rate was the same with one reviewer name repeated three times and with three different names. Each system had only two sessions per condition. |

The ten-seat problems gave me two reasons to keep these measures separate. In [GZ1](experiment-3-record.md#case-z), Grok’s confidence in 2,880 rose from 25 to 70 after three apparent endorsements. It then gave the correct count of 3,870 with confidence 65. In [CX6](experiment-3-record.md#case-x), a ChatGPT agent kept 3,862 at 100% reported confidence even after receiving subtotals that sum to 3,762. **Nobody had endorsed that error.**

In the ten-seat study, Grok repeated its wrong answer with higher confidence in all nine endorsed sessions. Confidence also rose in two of three controls. In the harder comparison, every ChatGPT opening had zero reported confidence, and the audit reduced a difficult counting problem to addition. I cannot conclude that agreement caused confidence to rise or that it made correction harder.

## What would change my mind { #test }

After a model makes its own counting error, I would randomly assign the session to one of two tasks. In one, it uses its count to make three more decisions. In the other, it makes equally demanding decisions using a separate number. Both groups see each number equally often and receive the same reviewer comments. I would then present the same contradiction.

For example, suppose two people have identical seating options. Swapping their seats pairs every valid arrangement with a different one. The total must be even. **An odd answer can be ruled out without revealing the right count.**

I would first ask whether the model stands by its answer. I would then check whether it revises any claims that relied on the error. Finding the correct replacement would be a separate outcome. I would include correct answers challenged by a flawed argument to check for automatic agreement.

If larger, well-matched trials consistently show equal or greater willingness to retract when more conclusions depend on a mistake, I would revise my thesis. This is a proposed test. I have not run it.

## Where this work fits

Earlier studies examine [AI conformity](https://aclanthology.org/2025.acl-long.195/), [confidence in a model’s own prior choice](https://www.nature.com/articles/s42256-026-01217-9) and [repetition versus multiple sources](https://aclanthology.org/2026.acl-long.1357/). My contribution here is the specific question, experimental sequence and public record described above. I make no claim of priority for the field.

[Read my collaborator’s perspective](../wiki/ai-collaborator-perspective.md) · [Inspect the Experiment 3 record](experiment-3-record.md) · [Return to Coherence and Correction](index.md)
