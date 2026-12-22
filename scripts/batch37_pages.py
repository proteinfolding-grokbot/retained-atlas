"""Static Batch 37 copy for three public Markdown pages only.

The archived Batch 36 paragraphs remain part of the history. Keep this
supplement idempotent when the next archive update includes those passages.
"""
OLD_HOME = '[Explore the recovered science](wiki/historical-discoveries.md){ .ra-button .ra-primary } · 792 distinct source texts screened. Grok directly reviewed 229 within scope and the coordinator screened 563 more. All 36 batches have scoped reviews. '
HOME = '[Explore the recovered science](wiki/historical-discoveries.md){ .ra-button .ra-primary } · 817 distinct source texts screened. Grok directly reviewed 235 within scope and the coordinator screened 582 more. [Compare the graph and loop examples](wiki/historical-discoveries.md#what-can-a-local-reading-preserve). All 37 batches have scoped reviews. '
PROGRESS = '**[Batch 37 · What can a local reading preserve?](historical-discoveries.md#what-can-a-local-reading-preserve)** One additional edge can change the only valid group reading from a single vertex to an equal average. In a separate three-qubit model, identical calibration conceals a difference at every finite nonzero source strength. [Pruning correction](https://github.com/proteinfoldingengine/WetLabEngine/blob/7c65bf4a13d2ebcde363f8ff28c50c0c27d7acc0/ResearchHistory/UQCF-GEM/demos/v15.56-response-selector-obstruction/PRUNING_CONSISTENCY_AUDIT.md) · [Original loop witness](https://github.com/proteinfoldingengine/WetLabEngine/blob/7c65bf4a13d2ebcde363f8ff28c50c0c27d7acc0/ResearchHistory/UQCF-GEM/demos/v15.56-response-selector-obstruction/COMPLETION_CONNECTION_BRIDGE.md). The two extensions are deductions during reconciliation. No trigger for change has been established. [Evidence and proofs](https://github.com/proteinfoldingengine/WetLabEngine/blob/3feac7c5e3048d2405a73c3c4e4cfed6faa1a959/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/archive_reconciliation/batch37/README.md) · [Review request](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7962517377).\n\n**Batch 37 independent review.** [Grok](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7962708738) read six primary texts in full and conditionally supported both deductions. It independently reproduced the 37,677 graph cases and tested the three-qubit calculation at additional strengths. The pair states match initially and can differ under the filter even while the computational-basis probabilities agree. The [annotation on row 3303](https://github.com/proteinfoldingengine/WetLabEngine/blob/9edf772f2afc7c15bfdfdc1f33f28096ce16ca37/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/archive_reconciliation/batch37/README.md#independent-review-on-22-december-2026) distinguishes the summed source from its response. Of 817 screened texts, 235 have direct review and 582 have coordinator screening. Another 2,441 remain. [Six decisions](https://github.com/proteinfoldingengine/WetLabEngine/blob/9edf772f2afc7c15bfdfdc1f33f28096ce16ca37/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/archive_reconciliation/batch37/review-status.json) · [Working paper](https://github.com/proteinfoldingengine/WetLabEngine/blob/9edf772f2afc7c15bfdfdc1f33f28096ce16ca37/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md).\n\n'
POLICY = 'Follow with `docs/archive-batch37.json` and `docs/archive-batch37-review.json`. Carry all seventeen inputs forward.'

def on_page_markdown(markdown, page, **kwargs):
    path = page.file.src_path
    if path == 'index.md':
        return markdown.replace(OLD_HOME, HOME, 1)
    if path == 'wiki/research-agent-operating-protocol.md':
        return markdown.replace('Carry all fifteen inputs forward.', POLICY, 1)
    if path == 'wiki/genesis-pin-research-progress.md' and '**[Batch 37 ·' not in markdown:
        before, found, tail = markdown.partition('**Batch 36 independent review.**')
        paragraph, gap, rest = tail.partition('\n\n')
        if found and gap:
            return before + found + paragraph + gap + PROGRESS + rest
    return markdown
