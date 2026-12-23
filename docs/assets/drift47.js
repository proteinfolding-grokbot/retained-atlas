(() => {
  const panel = document.getElementById('drift47');
  if (!panel) return;
  const select = key => panel.querySelector(key);
  const input = select('#d47-limit');
  const presets = panel.querySelectorAll('button[data-angle]');
  const marker = select('[data-marker]');
  // Guaranteed advantage in percentage points. The two steady optima use other tests.
  function gain(degrees) {
    if (degrees >= 120) return 0;
    const a = Math.sqrt(3) / 2;
    const e = Math.sin(degrees * Math.PI / 360);
    return 25 * a * (a - e) ** 2 / (7 * a - e);
  }
  const curve = Array.from({length: 181}, (_, angle) =>
    (angle ? 'L' : 'M') + 2 * angle + ' ' + (90 - 30 * gain(angle)).toFixed(4)
  ).join(' ');
  select('[data-curve]').setAttribute('d', curve);
  select('[data-fill]').setAttribute('d', curve + ' L360 90 L0 90 Z');
  function update() {
    const degrees = Number(input.value);
    const advantage = gain(degrees);
    const active = degrees < 120;
    input.setAttribute('aria-valuetext', degrees + '°');
    select('[data-degrees]').textContent = degrees + '°';
    for (const b of presets) b.setAttribute('aria-pressed', String(Number(b.dataset.angle) === degrees));
    marker.style.left = degrees / 180 * 100 + '%';
    marker.style.top = (1 - advantage / 3) * 100 + '%';
    select('[data-kind]').textContent = active ? 'Proven lower bound' : 'Exact optimum';
    select('[data-rate]').textContent = active
      ? (50 + advantage).toFixed(advantage < .001 ? 5 : 4) + '%'
      : '50%';
    select('[data-message]').textContent = !active
      ? 'A final change of 120° can hide the difference for any finite number of records. Guessing achieves the best guarantee.'
      : degrees === 0
        ? 'This test guarantees 59/112 accuracy. A test designed for steady increments does slightly better.'
        : 'With this limit, a joint test of the last three records beats guessing in the worst case. The bound is rounded. A better test may exist.';
  }
  for (const b of presets) b.addEventListener('click', () => {
    input.value = b.dataset.angle;
    update();
  });
  input.addEventListener('input', update);
  update();
  panel.hidden = false;
})();
