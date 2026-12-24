import { digests } from './digests.js';

export function checkAnswer(success, error) {
  const page = document.body.dataset.page;
  const form = document.querySelector('form');
  const input = form.querySelector('input');
  const status = document.querySelector('[role=status]');
  input.addEventListener('input', () => status.replaceChildren());

  form.addEventListener('submit', async event => {
    event.preventDefault();
    let value = input.value.trim().toUpperCase();
    if (page === 'gate') value = value.replace(/\s+/g, ' ');
    if (!window.crypto?.subtle) {
      status.textContent = 'Per la verifica apri la pagina su HTTPS o localhost.';
      return;
    }
    const data = new TextEncoder().encode(value);
    const bytes = await crypto.subtle.digest('SHA-256', data);
    const hash = Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('');
    status.replaceChildren();
    if (hash === digests[page]) {
      input.blur();
      success(status, value);
    } else {
      input.select();
      error(status);
      status.scrollIntoView({ block: 'nearest' });
    }
  });
}
