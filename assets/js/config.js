export const pages = 'https://kobrasaat.github.io/the-gift/';
export const board = ['notturna', 'pittore', 'comico', 'giardiniera', 'gate', 'vulcanologa'];
export const routes = ['memento', 'board', ...board, 'judicium'];

// Percorsi relativi alla radice del progetto, anche sotto /the-gift/.
export const local = path => new URL('../../' + path, import.meta.url).href;
export const image = name => local('assets/images/' + name + '.webp');
export const qr = name => local('assets/qr/' + name + '.png');

// Attivare ciascuna risorsa solo dopo aver aggiunto il file.
export const media = {
  memento: { path: 'memento/memento.mp4', available: true },
  judicium: { path: 'judicium/judicium.mp4', available: true },
  success: { path: 'assets/audio/success.mp3', available: false },
  error: { path: 'assets/audio/error.mp3', available: false },
  unlock: { path: 'assets/audio/unlock.mp3', available: false }
};
