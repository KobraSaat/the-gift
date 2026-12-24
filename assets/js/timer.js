// Segmenti dall'alto in senso orario, con la barra centrale per ultima.
const patterns = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg',
  'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
const bar = 'M 1 0 L 4 -3 H 22 L 25 0 L 22 3 H 4 Z';

function digit(x) {
  const positions = ['0 0', '26 0', '26 26', '0 52', '0 26', '0 0', '0 26'];
  return '<g transform="translate(' + x + ' 4)">' + positions.map((point, index) =>
    '<path d="' + bar + '" transform="translate(' + point + ') rotate(' +
    ([0, 3, 6].includes(index) ? 0 : 90) + ')"/>'
  ).join('') + '</g>';
}

export function countdown(clock) {
  clock.innerHTML = `<svg viewBox="0 0 170 60" aria-hidden="true">
    ${digit(5)}${digit(44)}
    <circle cx="85" cy="18" r="3.5"/><circle cx="85" cy="42" r="3.5"/>
    ${digit(100)}${digit(139)}
  </svg>`;
  const digits = [...clock.querySelectorAll('g')];
  const start = Date.now();
  function tick() {
    // Un secondo anche per 00:00. Ricalcola dopo eventuali sospensioni del browser.
    const elapsed = Math.max(0, Date.now() - start);
    const left = 3600 - Math.floor(elapsed / 1000) % 3601;
    const two = n => String(n).padStart(2, '0');
    const time = two(Math.floor(left / 60)) + ':' + two(left % 60);
    clock.setAttribute('aria-label', time);
    const numbers = time.replace(':', '');
    digits.forEach((group, i) => {
      [...group.children].forEach((path, j) => {
        path.classList.toggle('on', patterns[numbers[i]].includes('abcdefg'[j]));
      });
    });
    setTimeout(tick, 1000 - elapsed % 1000);
  }
  tick();
}
