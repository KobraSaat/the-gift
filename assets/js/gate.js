import { image, qr, local, media } from './config.js';
import { checkAnswer } from './check.js';

const gate = document.querySelector('main');
const reward = gate.querySelector('section');
const link = reward.querySelector('a');
gate.style.setProperty('--closed', 'url("' + image('gate-closed') + '")');
gate.style.setProperty('--open', 'url("' + image('gate-open') + '")');

function createUnlockSound() {
  try {
    if (!media.unlock.available || typeof Audio !== 'function') return null;
    return new Audio(local(media.unlock.path));
  } catch {
    return null;
  }
}

async function tryAudio(action) {
  try {
    await action();
  } catch {
    // L'apertura prosegue indipendentemente dallo stato del lettore.
  }
}

const sound = createUnlockSound();
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function openGate() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = gate.getBoundingClientRect().top;
  gate.querySelector('.lock').hidden = true;
  gate.querySelector('.invitation').hidden = false;
  gate.classList.add('opening');
  if (sound && !reduced) tryAudio(() => sound.play());
  link.href = local('judicium/');
  link.querySelector('img').src = qr('judicium');
  // Compensa il cambio di altezza del pannello prima di separare i battenti.
  if (!reduced && gate.animate) {
    const shift = top - gate.getBoundingClientRect().top;
    gate.animate([{ transform: 'translateY(' + shift + 'px)' }, { transform: 'none' }],
      { duration: 1800, easing: 'ease-in-out' });
  }
  await delay(reduced ? 0 : 4200);
  // Un caricamento lento non deve prolungare il suono oltre l'apertura.
  if (sound && !reduced) tryAudio(() => sound.pause());
  reward.hidden = false;
  reward.querySelector('h2').focus({ preventScroll: true });
  await delay(reduced ? 0 : 850);
  gate.classList.add('granted');
}

checkAnswer(openGate, status => {
  status.textContent = 'Avere le chiavi non significa saperle usare.';
});
