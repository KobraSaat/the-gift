import { local, media } from './config.js';

const film = media[document.body.dataset.page];
const video = document.querySelector('video');
const notice = document.querySelector('[role=status]');
if (film.available) {
  video.addEventListener('error', () => {
    video.hidden = true;
    notice.hidden = false;
  });
  video.src = local(film.path);
  video.hidden = false;
  notice.hidden = true;
}
