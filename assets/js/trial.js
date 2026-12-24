import { image } from './config.js';
import { puzzles } from './puzzles.js';
import { checkAnswer } from './check.js';

const page = document.body.dataset.page;
const puzzle = puzzles[page];
document.body.style.setProperty('--scene', 'url("' + image(page) + '")');
const decoration = document.querySelector('.numeral');
decoration.textContent = '';
decoration.style.minHeight = '1.25em';
decoration.setAttribute('aria-hidden', 'true');
document.querySelector('h1').textContent = puzzle.title;

function line(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

document.querySelector('.riddle').append(...puzzle.paragraphs.map(p => line('p', p)));

checkAnswer(status => {
  const form = document.querySelector('form');
  form.reset();
  form.hidden = true;
  status.classList.add('solved');
  status.append(line('h2', 'PROVA SUPERATA'),
    line('p', 'Custodisci la tua chiave.'));
  status.focus();
}, status => {
  status.append(line('h2', 'RISPOSTA ERRATA'), line('p', 'Non è ciò che stai cercando.'));
});
