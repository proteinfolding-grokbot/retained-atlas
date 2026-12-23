(() => {
  const panel = document.getElementById('phase44');
  if (!panel) return;
  const turns = panel.querySelectorAll('button[data-turn]');
  const readers = panel.querySelectorAll('button[data-reader]');
  let turn = 'original';
  let reader = 'fixed';

  function meter(key, divisor) {
    const value = divisor === 0 ? '0' : divisor === 1 ? '1' : '1/√' + divisor;
    const width = divisor === 0 ? 0 : 100 / Math.sqrt(divisor);
    panel.querySelector('[data-value="' + key + '"]').textContent = value;
    panel.querySelector('[data-fill="' + key + '"]').style.width = width + '%';
  }

  function display() {
    for (const b of turns) b.setAttribute('aria-pressed', String(b.dataset.turn === turn));
    for (const b of readers) b.setAttribute('aria-pressed', String(b.dataset.reader === reader));
    // With the fixed effect on (|0> + (d + f + i a)/√3)/√2,
    // the gap for the last direction exp(i θ) a is sin(θ)/√3.
    const corrected = reader === 'fixed' ? 3 : reader === 'best' ? 1 : 0;
    meter('stop', reader === 'best' ? 2 : 0);
    meter('1', corrected);
    meter('2', corrected);
    meter('3', reader === 'fixed' && turn === 'original' ? 0 : corrected);
    const text = {
      labels: 'Both inputs give the same chance for every outcome label. The sign is hidden from this reader.',
      best: 'A reader chosen separately at each step sees a difference even before correction and distinguishes the inputs perfectly after each use.',
      fixed: turn === 'original'
        ? 'The fixed reader detects the sign on uses 1 and 2. Its signal vanishes on use 3.'
        : 'The fixed reader starts at zero and detects the sign equally well on all three uses. Only the correction has changed.'
    };
    panel.querySelector('[data-explanation]').textContent = text[reader];
  }

  for (const b of turns) b.addEventListener('click', () => {
    turn = b.dataset.turn;
    display();
  });
  for (const b of readers) b.addEventListener('click', () => {
    reader = b.dataset.reader;
    display();
  });
  display();
  panel.hidden = false;
})();
