# KIBBY · app per iPhone

KIBBY è un'app web per le finanze di famiglia. Questa cartella contiene la versione **installabile** (PWA): la pubblichi gratis con GitHub Pages e su iPhone la aggiungi alla schermata Home. Si apre a tutto schermo, con la sua icona, e funziona anche offline.

## Contenuto

| File | A cosa serve |
|---|---|
| `index.html` | L'app completa (HTML, CSS e JavaScript in un solo file) |
| `manifest.json` | Nome, colori e icone dell'app installata |
| `sw.js` | Service worker: salva l'app in cache per l'uso offline |
| `icon-180.png` | Icona per iPhone (schermata Home) |
| `icon-192.png`, `icon-512.png` | Icone per Android e browser |
| `.nojekyll` | Dice a GitHub Pages di pubblicare i file così come sono |

## 1. Pubblicare su GitHub (dal browser, senza installare nulla)

1. Accedi a [github.com](https://github.com) e crea un nuovo repository: **New** → nome `kibby` → **Public** → **Create repository**.
   GitHub Pages gratuito richiede un repository pubblico: il codice sarà visibile, ma **i tuoi dati no**, perché restano solo sul telefono.
2. Nella pagina del repository vuoto clicca **uploading an existing file**.
3. Trascina **tutti i file di questa cartella** (`index.html`, `manifest.json`, `sw.js`, le tre icone e `.nojekyll`). Il file `.nojekyll` è nascosto: in Esplora file attiva *Visualizza → Elementi nascosti* (se manca, l'app funziona lo stesso).
4. Clicca **Commit changes**.
5. Vai su **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
6. Dopo 1–2 minuti l'app è online su `https://TUO-NOME-UTENTE.github.io/kibby/`.

## 2. Installare su iPhone

1. Apri l'indirizzo con **Safari** (su iOS 16.4 e successivi va bene anche Chrome).
2. Tocca il pulsante **Condividi** (quadrato con la freccia in su).
3. Scegli **Aggiungi alla schermata Home** → **Aggiungi**.
4. Apri KIBBY dall'icona: si avvia a tutto schermo come un'app.

## Dove sono i dati

- I dati restano **solo su quel telefono**, nell'app installata. L'app sulla Home ha una memoria separata da Safari: se l'hai provata prima in Safari, quei dati non si vedono nell'app installata (usa il backup per spostarli).
- Fuori da claude.ai non c'è sincronizzazione tra dispositivi.
- Se elimini l'icona dalla Home, iOS cancella anche i dati.
- **Fai backup regolari**: *Backup* → **Salva backup su file** apre il menu di condivisione di iOS, dove puoi scegliere *Salva su File*, iCloud Drive o inviarlo a te stesso. Per ripristinare: **Apri backup da file**.

### Portare i dati da claude.ai

1. Apri KIBBY su claude.ai → *Backup* → **Backup completo** e copia tutto il testo.
2. Nell'app installata: *Backup* → incolla il testo → **Ripristina da testo**.

## Aggiornare l'app

1. Su GitHub apri il repository → **Add file → Upload files** → carica il nuovo `index.html` → **Commit changes**.
2. In `sw.js` cambia la riga `var VERSION = "kibby-..."` (per esempio con la data di oggi) e caricalo insieme a `index.html`.
3. Sul telefono chiudi l'app e riaprila (a volte serve farlo due volte). I dati restano.

## Perché non un'app dell'App Store

Un'app iOS nativa (file `.ipa`) si compila solo con un Mac e Xcode, e per installarla serve un account Apple Developer (99 €/anno) oppure la si deve reinstallare ogni 7 giorni. Per un'app come KIBBY, che è già una pagina web, la PWA è la strada più semplice e gratuita.
