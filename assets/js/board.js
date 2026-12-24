import { board, image, qr } from './config.js';
import { puzzles } from './puzzles.js';
import { countdown } from './timer.js';

document.body.style.backgroundImage = 'url("' + image('wood') + '")';
const parcels = document.querySelector('.parcels');

for (const name of board) {
  const { number, title } = puzzles[name] || { title: 'THE GATE' };
  const card = document.createElement('figure');
  const box = document.createElement('div');
  box.style.backgroundImage = 'url("' + image(number ? 'gift' : 'gift-gate') + '")';
  if (number) {
    const badge = document.createElement('span');
    badge.textContent = number;
    box.append(badge);
  }
  const label = new Image();
  label.src = qr(name);
  label.alt = 'QR ' + title;
  const caption = document.createElement('figcaption');
  caption.textContent = title;
  box.append(label);
  card.append(box, caption);
  parcels.append(card);
}
countdown(document.querySelector('.clock'));
