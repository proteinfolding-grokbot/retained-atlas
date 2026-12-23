(() => {
  const panel = document.getElementById('records43');
  if (!panel) return;
  const weights = panel.querySelectorAll('button[data-weight]');
  const readers = panel.querySelectorAll('button[data-reader]');
  const fractions = ['0', '1/4', '1/2', '3/4', '1'];
  let quarters = 0;
  let reader = 'sector';

  function meter(key, amount) {
    panel.querySelector('[data-value="' + key + '"]').textContent = fractions[amount];
    panel.querySelector('[data-fill="' + key + '"]').style.width = 25 * amount + '%';
  }

  function display() {
    for (const b of weights) b.setAttribute('aria-pressed', String(Number(b.dataset.weight) === quarters));
    for (const b of readers) b.setAttribute('aria-pressed', String(b.dataset.reader === reader));
    // The states are diagonal in the p,s basis. On selecting p, its
    // probability rises from (4 − quarters)/4 to 1.
    meter('state', quarters);
    meter('readout', reader === 'sector' ? quarters : 0);
    const state = quarters === 0
      ? 'View 1 loses s, but its probability was already zero. The state stays the same.'
      : 'View 1 loses s. The probability of p rises from ' + fractions[4 - quarters] + ' to 1.';
    const outcome = reader === 'constant'
      ? 'The reader gives the same symbol either way.'
      : quarters === 0 ? 'The reader always reports p.' : 'The reader detects the full change.';
    panel.querySelector('[data-explanation]').textContent = state + ' ' + outcome;
  }

  for (const b of weights) b.addEventListener('click', () => {
    quarters = Number(b.dataset.weight);
    display();
  });
  for (const b of readers) b.addEventListener('click', () => {
    reader = b.dataset.reader;
    display();
  });
  display();
  panel.hidden = false;
})();
