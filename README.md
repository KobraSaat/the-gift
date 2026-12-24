# THE GIFT

Escape room statica per cinque partecipanti e un tabellone TV. Non c'è una pagina iniziale. Il gioco usa HTML, CSS, moduli JavaScript e risorse locali. Non servono compilazione, backend o installazione di pacchetti per giocare.

## Revisione locale

Dalla cartella del repository eseguire `python3 -m http.server 8100 --bind 127.0.0.1` e aprire `http://127.0.0.1:8100/board/` in un browser moderno. Per esaminare le altre pagine sostituire `board` con il nome della cartella. Per fermare il server usare Ctrl+C.

Per riprodurre il prefisso Pages su macOS o Linux, dalla radice del progetto usare invece:

```sh
root=$(mktemp -d)
ln -s "$PWD" "$root/the-gift"
python3 -m http.server 8100 --bind 127.0.0.1 --directory "$root"
```

Aprire `http://127.0.0.1:8100/the-gift/board/`. Per la verifica delle risposte Web Crypto richiede HTTPS o localhost, compreso 127.0.0.1. Un indirizzo HTTP della rete locale sul telefono non è sufficiente.

## Preparazione della partita

- `memento/` e `judicium/` usano il lettore nativo con controlli e riproduzione ripetibile. Inserire rispettivamente `memento/memento.mp4` e `judicium/judicium.mp4`. Per ampia compatibilità usare MP4 H.264 con audio AAC. Controllare i limiti di dimensione di GitHub prima del caricamento.
- In `assets/js/config.js` impostare `available: true` per ogni file presente. Per lo scatto facoltativo di THE GATE il percorso è `assets/audio/unlock.mp3`. In assenza dei file lasciare i relativi valori a false.
- Stampare `assets/qr/memento.png` per la valigia e inserire `assets/qr/board.png` nel montaggio introduttivo. Conservare il bordo bianco, le proporzioni e il contrasto. I nove PNG codificano il percorso Pages previsto, anche durante il collaudo locale. I collegamenti richiedono la futura pubblicazione.
- `board/` va aperto a schermo intero su TV 16:9. La griglia è fissa. Ricaricando si riavvia l'ora scenografica.
- `pittore/`, `giardiniera/`, `notturna/`, `vulcanologa/` e `comico/` sono indipendenti. In `gate/` inserire le chiavi nell'ordine dei numeri romani. Toccare il QR rivelato per proseguire dallo stesso dispositivo.
- Prima della partita provare scansione da distanza reale, tastiere, apertura della porta, suono e riproduzione integrale a schermo intero sui dispositivi effettivi.

## Manutenzione

I testi sono in `assets/js/puzzles.js`, gli hash SHA-256 in `assets/js/digests.js`. La verifica avviene nel browser. Nessuna pagina è protetta da autenticazione. Chi conosce un indirizzo può aprirlo direttamente. La direttiva noindex non garantisce riservatezza.

Gli indirizzi sono definiti in `assets/js/config.js`. Se cambia il dominio o il percorso, aggiornare `pages`, rigenerare tutti i QR e sostituire anche quelli usati fuori dal sito. Comando di manutenzione facoltativo dalla radice con Node 24 e npm:

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" qrcode@1.5.4
NODE_PATH="$tools/node_modules" node --input-type=commonjs <<'JS'
const qr = require('qrcode')
import('./assets/js/config.js').then(async ({ pages, routes }) => {
  for (const route of routes) {
    await qr.toFile('assets/qr/' + route + '.png', pages + route + '/',
      { margin: 4, scale: 32, errorCorrectionLevel: 'M' })
  }
})
JS
```

Le immagini originali sono in `assets/images/`. Cinzel e Spectral sono distribuiti localmente tramite Fontsource con licenze SIL OFL in `assets/fonts/`.
