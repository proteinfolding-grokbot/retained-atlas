"""Static Batch 37 copy for three public Markdown pages only.

The archived Batch 36 paragraphs remain part of the history. Keep this
supplement idempotent when the next archive update includes those passages.
"""
OLD_HOME = '[Explore the recovered science](wiki/historical-discoveries.md){ .ra-button .ra-primary } · 792 distinct source texts screened. Grok directly reviewed 229 within scope and the coordinator screened 563 more. All 36 batches have scoped reviews. '
HOME = '[Explore the recovered science](wiki/historical-discoveries.md){ .ra-button .ra-primary } · 817 distinct source texts screened. Grok directly reviewed 229 within scope and the coordinator screened 588 more. [Compare the graph and loop examples](wiki/historical-discoveries.md#what-can-a-local-reading-preserve). Batch 37 awaits independent review. '
PROGRESS = '**[Batch 37 · What can a local reading preserve?](historical-discoveries.md#what-can-a-local-reading-preserve)** One additional edge can change the only valid group reading from a single vertex to an equal average. In a separate three-qubit model, identical calibration conceals a difference at every finite nonzero source strength. [Pruning correction](https://github.com/proteinfoldingengine/WetLabEngine/blob/7c65bf4a13d2ebcde363f8ff28c50c0c27d7acc0/ResearchHistory/UQCF-GEM/demos/v15.56-response-selector-obstruction/PRUNING_CONSISTENCY_AUDIT.md) · [Original loop witness](https://github.com/proteinfoldingengine/WetLabEngine/blob/7c65bf4a13d2ebcde363f8ff28c50c0c27d7acc0/ResearchHistory/UQCF-GEM/demos/v15.56-response-selector-obstruction/COMPLETION_CONNECTION_BRIDGE.md). The two extensions are deductions during reconciliation. No trigger for change has been established. [Evidence and proofs](https://github.com/proteinfoldingengine/WetLabEngine/blob/3feac7c5e3048d2405a73c3c4e4cfed6faa1a959/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R28/archive_reconciliation/batch37/README.md) · [Review request](https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7962517377). Batch 37 awaits independent review.\n\n'
POLICY = 'Follow with `docs/archive-batch37.json`. Carry all sixteen inputs forward. Batch 37 awaits independent review.'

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
