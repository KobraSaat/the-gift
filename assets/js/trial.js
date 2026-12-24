import { image, local, media } from './config.js';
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

function createSound(asset) {
  try {
    if (!asset.available || typeof Audio !== 'function') return null;
    return new Audio(local(asset.path));
  } catch {
    return null;
  }
}

const successSound = createSound(media.success);
const errorSound = createSound(media.error);
let previousSound;

async function playFeedback(sound) {
  try {
    if (previousSound) {
      await previousSound.pause();
      previousSound.currentTime = 0;
    }
    previousSound = sound;
    if (sound) await sound.play();
  } catch {
    // Il feedback visivo resta disponibile anche se il browser blocca l'audio.
  }
}

checkAnswer(status => {
  playFeedback(successSound);
  const form = document.querySelector('form');
  form.reset();
  form.hidden = true;
  status.classList.add('solved');
  status.append(line('h2', 'PROVA SUPERATA'),
    line('p', 'Custodisci la tua chiave.'));
  status.focus();
}, status => {
  playFeedback(errorSound);
  status.append(line('h2', 'RISPOSTA ERRATA'), line('p', 'Non è ciò che stai cercando.'));
});
