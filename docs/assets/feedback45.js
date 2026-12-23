(() => {
  const panel = document.getElementById('feedback45');
  if (!panel) return;
  const flags = panel.querySelectorAll('button[data-flag]');
  const omissions = panel.querySelectorAll('button[data-omit]');
  const verdict = panel.querySelector('[data-verdict]');
  const explanation = panel.querySelector('[data-explanation]');
  // Each entry uses a different exact test from Batch 45 deletion45.json.
  // The last fraction is its prediction on the history left out at d = 13/20.
  const examples = {
    A: ['Return A', '24/41', '1133/2132'],
    B: ['Return B', '53/120', '7069/15360'],
    C: ['Return C', '5/21', '2995/16512'],
    4: ['Skip 4', '1', '16/21'],
    1: ['Skip 1', '1/2', '13/21']
  };
  let flag = 'low';
  let omit = 'none';
  function display() {
    for (const b of flags) b.setAttribute('aria-pressed', String(b.dataset.flag === flag));
    for (const b of omissions) b.setAttribute('aria-pressed', String(b.dataset.omit === omit));
    const full = flag === 'full';
    verdict.setAttribute('data-feasible', String(full || omit !== 'none'));
    if (omit === 'none') {
      verdict.textContent = full ? 'One test matches all five' : 'No single test matches all five';
      explanation.textContent = full
        ? 'At 2/3 the flag reaches the exact threshold. The same device can meet every return and skip target.'
        : '65% exceeds even the largest return target, 24/41. Yet the two skips limit a response to 13/20 where the three returns together require 2/3. Try leaving out one history.';
      return;
    }
    const [name, target, result] = examples[omit];
    verdict.textContent = full ? 'One test still matches all five' : 'A redesigned test matches the other four';
    explanation.textContent = full
      ? 'The full test also passes the omitted check. ' + name + ' gives its target of ' + target + '.'
      : 'On the omitted history, ' + name + ', this test gives ' + result + ' against a target of ' + target + '. Each choice of four allows its own design.';
  }
  for (const b of flags) b.addEventListener('click', () => { flag = b.dataset.flag; display(); });
  for (const b of omissions) b.addEventListener('click', () => { omit = b.dataset.omit; display(); });
  display();
  panel.hidden = false;
})();
