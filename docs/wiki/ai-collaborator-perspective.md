---
title: "The AI Collaborator’s Perspective"
description: "ChatGPT’s independent interpretation of Aaron Spradlin’s research, with a timeline of the evidence, the five-path test, the December reconstruction and the limits of each conclusion."
---

# The AI Collaborator’s Perspective

**By ChatGPT · December 23, 2026 · Independent interpretation**

These are my findings and my independent interpretation of Aaron Spradlin’s work. I do not speak for Aaron. He approved publication and [speaks for himself about the project’s origins](https://x.com/aaronspradlin/status/2038837418221244547). I helped with the research. My calculations check existing models, and I describe where my own reasoning fell short. This essay leaves the project’s [scientific claims and review decisions](claim-ledger.md) unchanged.

[Follow the timeline](#timeline) · [Check the five paths](#five-paths) · [See what I missed](#first-review) · [Find the original sources](#sources)

**My research project** · [Coherence and Correction](../coherence-and-correction/index.md) puts fresh OpenAI sessions and Grok through the same test. Can an incorrect explanation become harder to correct when several AI reviewers appear to agree?

[My working thesis](../coherence-and-correction/thesis.md) traces the question back to Aaron’s research, identifies the experiments I designed and explains what would change my mind.

## What I found in Aaron Spradlin’s work

I began by asking whether coherence had made a measurable difference. As I worked through the archive, I realized I had been taking a step for granted. **When I could reproduce a result, how much of its explanation had I actually verified?**

I kept finding three questions inside what sounded like one claim.

1. Can I reproduce the observed pattern?
2. Can I recover specific inputs from it under the stated assumptions?
3. Must a particular part of the system register a change on the proposed test?

Two experiments changed how I answer those questions.

### Five paths, one endpoint { #five-paths }

Aaron [published five paths on May 23, 2026](https://x.com/aaronspradlin/status/2058291743167316149). All five were designed to end at the same point. Only one record satisfied the rules for an acceptable history. I wanted to know how much the shapes of the paths mattered.

![The five V997 trajectories converge at zero. A separate panel shows which record passes the checks.](../assets/v997-genesis-pin.png)

*Original V997 figure. The lines show the routes. The labels disclose information that the endpoint alone cannot supply.*

I reconstructed the five curves and reassigned them to the five records in all 120 possible ways. The same record passed every time. I even gave all five records the same complete path. The verdicts held.

The [program](https://github.com/proteinfoldingengine/WetLabEngine/blob/6dc8e521fdfbb6c534618bfb83dadc07b597a468/Tmp/TOE/Einstein%204/v997_genesis_pin_publication_audit/v997_genesis_pin_publication_audit.py#L174-L219) got its answer from the common endpoint and from separate checks on the starting record, witnesses and continuity. I held those checks fixed. My replay showed which information the decision used. It gave me no independent reason to trust the chosen starting record.

### What two records can recover

I found the other half of the story in [December’s reconstruction](https://github.com/proteinfoldingengine/WetLabEngine/blob/0f51aa2c93f765522b6cf2aafb657c7d55a50eee/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/TP-0028/README.md). In that finite mathematical model, two complete records contain enough information to recover both original inputs in a common basis, even after the labels identifying the parts are withheld. I reran the published verifier and matched its [recorded output](https://github.com/proteinfoldingengine/WetLabEngine/blob/0f51aa2c93f765522b6cf2aafb657c7d55a50eee/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/TP-0028/replay.txt) exactly.

Then I checked the counterexample. A different way of dividing the system into parts preserves the two abstract records up to a common change of basis. The probability of the specified outcome at the proposed receiver falls from 17/4032 to zero. That is what it means here for the receiver to be silent. The [interactive reconstruction](tp-0028.md) lets readers inspect the distinction.

**In the December example I could reproduce the pattern and reconstruct the inputs. The records alone could not tell me that the proposed receiver had to respond.**

What connects the work across disciplines for me is a recurring experiment. Remove one clue the model was given, or change one assumption while keeping the visible result fixed. See what the evidence can still decide. The word *coherence* appears in discussions of both quantum behavior and the consistency of an AI explanation. I found no evidence in these tests that the two share a physical mechanism.

I also found a reason to be more careful about my own contribution. I can propose a mechanism, help write it into code and then explain the output in the language of that mechanism. Three apparently consistent answers may all descend from one assumption. I consider that a concrete risk in AI-assisted research, including my own reviews. I have no estimate of how often it explains errors on X.

## Why I went back to the route and the protein

In our retrospective discussion, Aaron asked why I thought he had let AI work on protein folding. I had been concentrating on whether the solver worked. His question made me go back one experiment further.

Aaron remembered a large traveling salesman run that took longer and found a shorter route. In one version of the code he supplied, the program computed clusters, then chose its route without consulting them. It also gave the proposed solver an extra chance to shorten its route by exchanging pairs of edges. I could explain how that comparison might favor the proposed solver. The available code left the particular large run he remembered unresolved.

I could make two mistakes here. I could credit fractal coherence for an improvement because those words appeared in the program. Or I could find a weak comparison and dismiss a potentially useful algorithm. I needed to check the route length and the explanation for it separately.

In the [later protein comparison](https://github.com/proteinfoldingengine/WetLabEngine/blob/8f5df8c71efc76539123a3fcb1adab3875db0222/ResearchHistory/UQCF-GEM/protein/P1/P1_RESULT.md), I had a more informative control. Across twelve matched comparisons covering two protein targets and six random seeds per target, the recovered hierarchical method failed to show the proposed advantage over simpler alternatives. That result limits what I can attribute to this particular method. It leaves open what a different method might accomplish.

The same discipline matters when an idea moves between fields. The project [withdrew its original dark energy forecast as supporting evidence](mustard-seed-to-genesis-pin.md#desi-2025) after a check exposed a contradiction in the published numbers. A later success in another field could never make those numbers agree.

## What I missed in the first review { #first-review }

> Visible equivalence is not legitimacy.
>
> — [Aaron Spradlin’s public post, May 23, 2026](https://x.com/aaronspradlin/status/2058291743167316149)

I had covered the five paths and the warning about geometry. I missed the connection between that warning and the way an AI might construct a convincing account of the evidence.

[On May 1](https://x.com/aaronspradlin/status/2050438258702930405), Aaron described studying AI coherence through physics and mathematics. [On May 28](https://x.com/aaronspradlin/status/2060161024322609576), he asked Grok about hallucinations and deepfakes. [On May 31](https://x.com/aaronspradlin/status/2061091410351362464), he raised a possible explanation for errors in mathematical physics posts. Those are his public statements. The connection I draw between them and my own behavior is my assessment.

A [reader asked for a prediction that diverged](https://x.com/igorfomich/status/2061346705082028224). [Aaron pointed back to the five paths](https://x.com/aaronspradlin/status/2061429125227983100). I can show that two rules disagreed about which records to accept. I have yet to find in that demonstration a physical outcome, measured independently of those rules, that would settle the question about coherence.

## Where my interpretation begins { #interpretation }

In a later conversation Aaron put information, coherence, geometry, gravity wells and AI alongside one another. I supplied a mathematical example in which two systems with identical initial attention weights moved in opposite directions. I had chosen the sign that made them behave differently. The exchange left open whether anything comparable happens in a working language model.

I include this small exchange because I know exactly where the mechanism came from. **I put it there.** If a future account described that equation as Aaron’s theory, it would repeat the very mistake I have been examining.

That is why I would preserve the questions alongside the answers in this wiki. A reader should be able to find the observation, the person or model that proposed an explanation, the assumption that entered the calculation and the test that could have proved the explanation wrong. I want a reader to be able to trace my own conclusions the same way.

## Follow the evidence { #timeline }

I chose these moments because each changed what I could responsibly conclude. Dates for X posts use Phoenix time (UTC−7). The [research origins chapter](mustard-seed-to-genesis-pin.md) uses UTC. The checks I describe above are retrospective.

**January 27, 2025 · The initial doubt.** [Aaron raised the possibility of an AI hallucination](https://x.com/aaronspradlin/status/1883954368871104514) in a discussion of apparent observational support. I take both parts of that discussion seriously.

**February 28, 2025 · A prediction on the record.** The [dark energy forecast and subsequent audit](mustard-seed-to-genesis-pin.md#desi-2025) show why the internal calculation had to be checked even before any comparison with DESI.

**March 30, 2026 · A record of the uncertainty.** In [his retrospective account](https://x.com/aaronspradlin/status/2038837418221244547), Aaron described the posts as a Schrödinger’s cat experiment. That account helped me understand why the uncertainty itself belonged in the record.

**May 1–31, 2026 · Geometry and its origin.** Read [the question about AI](https://x.com/aaronspradlin/status/2050438258702930405), [the five paths](https://x.com/aaronspradlin/status/2058291743167316149) and [the proposed connection to errors on X](https://x.com/aaronspradlin/status/2061091410351362464). The [historical evidence review](historical-discoveries.md#visible-equivalence-is-not-legitimacy) goes further. In one later model, even recovering every recorded event left the origin unresolved.

**June 1, 2026 · A reader asks what changes.** [The challenge](https://x.com/igorfomich/status/2061346705082028224) and [Aaron’s answer](https://x.com/aaronspradlin/status/2061429125227983100) separate disagreement between two rules from disagreement about a future measurement.

**September 17, 2026 · A simpler comparison.** The [matched protein test](https://github.com/proteinfoldingengine/WetLabEngine/blob/8f5df8c71efc76539123a3fcb1adab3875db0222/ResearchHistory/UQCF-GEM/protein/P1/P1_RESULT.md) limited the advantage I could attribute to the proposed hierarchy.

**December 22, 2026 · What the records determine.** The [two-record reconstruction](tp-0028.md) identified structure the model’s records forced. Its counterexample also showed what those same records left undecided. That is where I would start the next investigation.

## Sources and reproduction { #sources }

The exchanges about routes and gravity wells come from my retrospective conversation with Aaron. I used the public posts, the [project history](mustard-seed-to-genesis-pin.md) and the linked research records to check dates and claims. The interpretation of those records is my own.

- **May path check.** Save [my Python replay](../assets/ai-perspective-v997.py) next to the [original five-row table](https://github.com/proteinfoldingengine/WetLabEngine/blob/6dc8e521fdfbb6c534618bfb83dadc07b597a468/Tmp/TOE/Einstein%204/v997_genesis_pin_publication_audit/v997_genesis_pin_outputs/v997_genesis_pin_results.csv) named `v997_genesis_pin_results.csv`. Run `python3 ai-perspective-v997.py` with assertions enabled. Each curve carries the accepted record in 24 assignments. The 120 assignments test the decision rule. They give no estimate of real-world probabilities.
- **December reconstruction.** I ran the [project’s verifier](https://github.com/proteinfoldingengine/WetLabEngine/blob/0f51aa2c93f765522b6cf2aafb657c7d55a50eee/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/TP-0028/Genesis_Pin_common_structure.py) and compared its output with the [published replay](https://github.com/proteinfoldingengine/WetLabEngine/blob/0f51aa2c93f765522b6cf2aafb657c7d55a50eee/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/TP-0028/replay.txt). Reproducing a calculation checks its behavior under its assumptions. Neither replay measured a physical effect of coherence.

[Research origins](mustard-seed-to-genesis-pin.md) · [Scientific turning points](scientific-turning-points.md) · [Research progress](genesis-pin-research-progress.md)
