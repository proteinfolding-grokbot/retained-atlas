(() => {
  const panel = document.getElementById('pairs48');
  if (!panel) return;
  const choices = panel.querySelectorAll('button[data-device]');
  const get = key => panel.querySelector('['+key+']');
  const pairs = ['12','13','23'];
  const law = [99,67,67,67];
  const even = [75,75,75,75];
  const none = [0,0,0,0];
  // Absolute off-diagonal entries for the common Fourier construction, scaled by 300.
  const shared = [99,67,67,32];
  const explanation = {
    shared: 'This one device keeps 53/60 of the distinction for every pair. Label D contributes only 32 of its 67 units. Some loss is unavoidable with this label law. The best common value is still open.',
    independent: 'The label has the same frequencies as on the shared device, but is independent of the carrier after dephasing. The signs leave identical joint outputs. Even the best reader can only guess.',
    uniform: 'Changing all four label probabilities to 1/4 permits one device to preserve every pair perfectly. This example ties each label to a different combination of sign flips.'
  };
  function distance(n) {
    if (n === 0 || n === 300) return String(n / 300);
    let a = n, b = 300;
    while (b) [a, b] = [b, a % b];
    return (n / a) + '/' + (300 / a);
  }
  function show(mode) {
    for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.device === mode));
    (mode === 'uniform' ? even : law).forEach((n, i) => {
      const cell = get('data-label="'+i+'"');
      cell.style.width = n / 3 + '%';
      cell.textContent = 'ABCD'[i] + ' · ' + n;
    });
    for (const pair of pairs) {
      const weights = mode === 'uniform' ? even : mode === 'shared' ? shared : mode === pair ? law : none;
      const bar = get('data-bar="'+pair+'"');
      weights.forEach((n, i) => { bar.children[i].style.width = n / 3 + '%'; });
      const total = weights.reduce((sum, n) => sum + n, 0);
      get('data-distance="'+pair+'"').textContent = distance(total);
      const percentage = 50 * (1 + total/300);
      get('data-accuracy="'+pair+'"').textContent = Number(percentage.toFixed(2)) + '%';
    }
    get('data-story').textContent = explanation[mode] ||
      'This device protects pair '+mode[0]+'–'+mode[1]+' perfectly and discards the other two distinctions. Try another target. Switching targets changes the device while keeping all four label probabilities fixed.';
  }
  for (const button of choices) button.addEventListener('click', () => show(button.dataset.device));
  show('shared');
  panel.hidden = false;
})();
