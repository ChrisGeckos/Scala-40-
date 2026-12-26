# Segnapunti Scala 40

Web app installabile, funziona anche senza internet. Nessun programma da compilare.

## Pubblicarla con GitHub Pages

1. Crea un repository e carica tutto il contenuto di questa cartella (comprese `icons` e `fonts`), con `index.html` nella cartella principale.
2. Vai in **Settings > Pages**, scegli **Deploy from a branch**, ramo `main`, cartella `/ (root)` e salva.
3. Apri l'indirizzo `https://NOMEUTENTE.github.io/NOMEREPOSITORY/`.

## Installarla sul telefono

- **Android (Chrome):** menu con i tre puntini, poi **Installa app** o **Aggiungi a schermata Home**.
- **iPhone (Safari):** tasto Condividi, poi **Aggiungi alla schermata Home**.

## Dove sono i dati

Partita e punteggi restano nella memoria del browser di quel telefono (`localStorage`, chiave `scala40`). Non vengono inviati a nessuno e non passano su altri dispositivi. Si perdono cancellando i dati del sito.
