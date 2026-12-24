import { image } from './config.js';
import { puzzles } from './puzzles.js';
import { checkAnswer } from './check.js';

const page = document.body.dataset.page;
const puzzle = puzzles[page];
document.body.style.setProperty('--scene', 'url("' + image(page) + '")');
document.querySelector('.numeral').textContent = puzzle.number;
document.querySelector('h1').textContent = puzzle.title;

function line(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

document.querySelector('.riddle').append(...puzzle.paragraphs.map(p => line('p', p)));

checkAnswer((status, answer) => {
  document.querySelector('form').hidden = true;
  status.classList.add('solved');
  status.append(line('h2', 'PROVA SUPERATA'),
    line('strong', puzzle.number + ' — ' + answer),
    line('p', 'Custodisci la tua chiave.'));
  status.focus();
}, status => {
  status.append(line('h2', 'RISPOSTA ERRATA'), line('p', 'Non è ciò che stai cercando.'));
});
