(() => {
  const panel = document.getElementById('phase46');
  if (!panel) return;
  const controls = panel.querySelectorAll('button[data-test]');
  const select = key => panel.querySelector(key);
  // Numerators for the two operations and their shared denominator.
  // Each experiment starts from the same reached tag-3 branch.
  const tests = {
    gate: [1, 1, 2, 'Chance of passing the usual gate',
      'Both states pass half the time. All five resolved outcomes agree in probability and in the state each leaves behind. Try mixing first.'],
    mix: [1, 0, 1, 'Chance of passing after an extra mixing step',
      'Applying the calibrated operation once more before the gate separates the two states perfectly. This experiment adds that step to test the order of operations.'],
    pool: [1, 1, 2, 'Chance of passing after resolving, pooling and mixing',
      'The gate first separates pass and fail. Discarding that result leaves the same mixture in both cases. The extra mixing step now gives equal chances.'],
    coherent: [9, 1, 16, 'Chance of detecting the equal sum of labels 0 and 3',
      'The two amplitudes in the fresh record reinforce each other for the calibrated operation and partly cancel for the reversed sign. This test requires access to their relative phase.'],
    dephased: [5, 5, 16, 'Chance of detecting the same sum after dephasing',
      'Dephasing removes interference between the labels and preserves their individual probabilities. The same test gives 5/16 in both cases.']
  };
  function fraction(n, d) {
    while (d > 1 && n % 2 === 0 && d % 2 === 0) { n /= 2; d /= 2; }
    return d === 1 ? String(n) : n + '/' + d;
  }
  function display(name) {
    const [a, b, d, question, detail] = tests[name];
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button.dataset.test === name));
    }
    select('[data-question]').textContent = question;
    for (const [key, n] of [['calibrated', a], ['reversed', b]]) {
      select('[data-value="' + key + '"]').textContent = fraction(n, d);
      select('[data-fill="' + key + '"]').style.width = (100 * n / d) + '%';
    }
    select('[data-gap]').textContent = fraction(Math.abs(a - b), d);
    select('[data-explanation]').textContent = detail;
  }
  for (const button of controls) button.addEventListener('click', () => display(button.dataset.test));
  display('gate');
  panel.hidden = false;
})();
