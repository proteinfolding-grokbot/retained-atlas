(() => {
  const root = document.getElementById('history42');
  if (!root) return;
  const pick = key => root.querySelector(key);
  const depth = pick('input');
  const buttons = root.querySelectorAll('button[data-law]');
  let law = 'parity';

  function display() {
    const n = Number(depth.value);
    const blind = law === 'blind';
    const full = blind ? 0 : 1;
    let prefix = 0;
    let label = '0';
    let reading;
    if (blind) {
      reading = 'Both sources produce independent fair bits. Every joint prefix has the same probability under either source, so even the full history gives no distinction.';
    } else if (law === 'parity') {
      // The first eight bits are uniform within the chosen parity class.
      prefix = Number(n >= 8);
      label = String(prefix);
      reading = n < 8
        ? 'Every prefix shorter than eight bits is equally likely under either source. Read all eight and count the ones.'
        : 'The first eight bits contain an even number of ones for source A and an odd number for B. Later fair bits leave that distinction intact.';
    } else {
      // Only the all-zero prefix overlaps. Its smaller mass is 2^(-ceil(n/2)).
      const denominator = 2 ** Math.ceil(n / 2);
      prefix = 1 - 1 / denominator;
      if (n) label = (denominator - 1) + '/' + denominator;
      reading = 'The first 1 identifies A at an odd position and B at an even position. ' +
        (n ? 'Both sources can still give ' + n + (n === 1 ? ' zero.' : ' zeros in a row.')
           : 'With no bits read, both sources give the empty string.');
    }
    pick('[data-depth]').textContent = String(n);
    depth.setAttribute('aria-valuetext', n + (n === 1 ? ' bit' : ' bits'));
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.law === law));
    pick('[data-tv="prefix"]').textContent = label;
    pick('[data-tv="full"]').textContent = String(full);
    pick('[data-bar="prefix"]').style.width = (100 * prefix) + '%';
    pick('[data-bar="full"]').style.width = (100 * full) + '%';
    pick('[data-read]').textContent = reading;
    pick('[data-symmetry]').textContent = blind
      ? 'Covariant under the full unitary symmetry at every depth.'
      : 'Outside the full unitary symmetry of the prefix partitions.';
  }
  depth.addEventListener('input', display);
  for (const button of buttons) button.addEventListener('click', () => {
    law = button.dataset.law;
    display();
  });
  display();
  root.hidden = false;
})();
