(() => {
  const root = document.getElementById('reader41');
  if (!root) return;
  const pick = key => root.querySelector(key);
  const slider = pick('input');
  const buttons = root.querySelectorAll('button[data-angle]');
  function display() {
    const degrees = Number(slider.value);
    const offset = degrees === 45 ? 0 : Math.cos(degrees * Math.PI / 90) / 4;
    const contrast = 2 * offset;
    const percent = x => Number((x * 100).toFixed(2)) + '%';
    for (const [key, value] of [['a', .75 + offset], ['b', .75 - offset]]) {
      const text = percent(value);
      pick('[data-bar="'+key+'"]').style.width = text;
      pick('[data-p="'+key+'"]').textContent = text;
    }
    pick('[data-tv]').textContent = contrast.toFixed(3);
    pick('[data-degree]').textContent = degrees + '°';
    slider.setAttribute('aria-valuetext', degrees+' degrees');
    for (const b of buttons) b.setAttribute('aria-pressed', String(+b.dataset.angle === degrees));
    pick('[data-read]').textContent = degrees === 45
      ? 'Both sources give the same two probabilities. The difference lies entirely outside this reading.'
      : degrees === 0
      ? 'This reader reaches the best distinction available on the qubit. The two global states are still perfectly distinguishable.'
      : 'This reader captures '+percent(2 * contrast)+' of the best contrast available on the qubit. A different measurement could reveal the rest.';
  }
  slider.addEventListener('input', display);
  for (const b of buttons) b.addEventListener('click', () => {
    slider.value = b.dataset.angle;
    display();
  });
  display();
  root.hidden = false;
})();
