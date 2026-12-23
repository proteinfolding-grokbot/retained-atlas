(() => {
  const panel = document.getElementById('retain49');
  if (!panel) return;
  const item = name => panel.querySelector('[data-' + name + ']');
  const choices = panel.querySelectorAll('button[data-limit]');
  const cut = (1 - Math.SQRT1_2) / 2;
  const number = x => String(Number(x.toFixed(4)));
  function choose(mode) {
    const epsilon = mode === 'cut' ? cut : Number(mode) / 100;
    // The two outer environment vectors tilt equally in opposite directions.
    // Stop at a right angle, where the opposite distinction is fully erased.
    const edge = Math.max(Math.SQRT1_2, 1 - 2 * epsilon);
    const diagonal = epsilon >= cut ? 0 : 2 * edge * edge - 1;
    for (const button of choices) button.setAttribute('aria-pressed', String(mode === button.dataset.limit));
    item('heading').textContent = (mode === 'cut' ? 'At the exact threshold (ε ≈ 14.64%)' : 'With ε = ' + mode + '%') +
      ', compare the two signs before the next event.';
    item('adjacent').textContent = number(edge);
    item('opposite').textContent = number(diagonal);
    item('edge').style.width = 100 * edge + '%';
    item('diagonal').style.width = 100 * diagonal + '%';
    item('story').textContent = epsilon === 0
      ? 'Preserving either possible complete output exactly forces the device to retain both distinctions perfectly.'
      : epsilon >= cut
        ? 'The opposite signs can now become identical. The device changes each possible event’s output by at most (1 − 1/√2)/2, about 14.64%, even if the limit is higher.'
        : 'The device can reduce the opposite pair’s distance from 1 to ' + number(diagonal) + '. Any further loss would exceed the ' + mode + '% limit for at least one next event.';
  }
  for (const button of choices) button.addEventListener('click', () => choose(button.dataset.limit));
  choose('5');
  item('chooser').hidden = false;
})();
