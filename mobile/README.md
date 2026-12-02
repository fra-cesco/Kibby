# KIBBY · App per App Store e Google Play

L'app è la stessa di sempre (`../index.html`), avvolta in un'app nativa con [Capacitor](https://capacitorjs.com). Non serve riscrivere nulla: ogni modifica all'app web finisce anche nell'app degli store alla build successiva.

## Cosa c'è già

| File | A cosa serve |
|---|---|
| `capacitor.config.json` | Nome (KIBBY), ID (`it.kibby.app`), colori di avvio |
| `package.json` | Dipendenze Capacitor e comandi |
| `scripts/prepare-www.mjs` | Copia l'app web nella cartella `www` |
| `resources/` | Icona 1024 × 1024, icona Android adattiva (primo piano e sfondo), schermata di avvio chiara e scura |
| `STORE.md` | Nome, descrizioni, parole chiave, etichetta privacy, note per la revisione, elenco screenshot |
| `../privacy.html` | Informativa privacy pubblica, richiesta dagli store |
| `../.github/workflows/mobile.yml` | Build automatica su GitHub (senza bisogno di un Mac) |

## Provare la build

Su GitHub: **Actions → App per gli store → Run workflow**. Al termine:
- **Android**: nella pagina della build, sezione *Artifacts*, scarica `kibby-android-prova` (un APK da installare su un telefono Android per le prove).
- **iOS**: la build verifica che il progetto compili. Per provarla su iPhone serve la firma (vedi sotto).

## Cosa serve per pubblicare (da fare con i tuoi account)

1. **Apple Developer Program** (a pagamento, ogni anno) e **Google Play Console** (quota una tantum). Verifica i prezzi attuali sui siti ufficiali.
2. **Confermare l'ID app** `it.kibby.app`: dopo la prima pubblicazione non si può più cambiare.
3. **Firma**:
   - Android: creare una chiave di caricamento (keystore) e salvarla come *secret* del repository; si aggiunge al workflow un passaggio `bundleRelease` che produce il file `.aab` per Google Play.
   - iOS: certificato di distribuzione e profilo di provisioning, oppure una chiave API di App Store Connect come *secret*; si aggiunge al workflow l'archiviazione e il caricamento su TestFlight.
4. **Schede degli store**: testi pronti in `STORE.md`; servono gli screenshot.
5. **Prova su dispositivi veri** (TestFlight e test interno di Google Play) prima di inviare in revisione.

## Da sistemare prima della pubblicazione

- **Font**: l'app usa i font di sistema (nessuna richiesta a Google). Se si vorranno di nuovo Nunito e Open Sans, vanno inclusi nel pacchetto (licenza libera), mai caricati da Google Fonts.
- **Memoria nativa**: i dati oggi sono nel `localStorage` della WebView. Per la massima sicurezza contro la pulizia della memoria da parte del sistema, passare a `@capacitor/preferences` o a SQLite, con migrazione automatica.
- **Backup su file**: verificare nella WebView il menu di condivisione; se serve, usare i plugin `@capacitor/share` e `@capacitor/filesystem`.
- **Premium**: negli store gli abbonamenti digitali devono passare dagli acquisti in-app (StoreKit e Google Play Billing).
