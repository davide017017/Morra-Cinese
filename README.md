# Morra Cinese

Gioco di carta, pietra e forbici contro il computer, da usare nel browser su telefono e desktop.

**Demo:** [morra-cinese-davide017017.netlify.app](https://morra-cinese-davide017017.netlify.app/)

![Schermata iniziale con nome, personaggi e numero di vittorie](docs/screenshot.webp)

## Funzioni

- Scelta del nome e di uno tra otto personaggi.
- Partite a 3, 5 o 10 vittorie, oppure senza limite.
- La mossa del computer è casuale.
- Punteggio, pareggi e mosse giocate sempre visibili durante la partita.
- Classifica con le ultime 10 partite, salvata solo nel browser.
- Utilizzabile interamente da tastiera.

Le partite senza limite vengono salvate quando si esce o si ricomincia.

## Stack

- Next.js 15.5 (App Router) e React 19.3
- TypeScript 5.9
- Tailwind CSS 3.4
- Vitest 4 ed ESLint 9

## Avvio in locale

Serve Node.js 22.

```bash
git clone https://github.com/davide017017/Morra-Cinese.git
cd Morra-Cinese
npm ci
npm run dev
```

Il sito è disponibile su <http://localhost:3000>. Non servono variabili d'ambiente.

## Comandi

| Comando | Descrizione |
| --- | --- |
| `npm run dev` | Avvia il server di sviluppo |
| `npm run build` | Crea la versione di produzione |
| `npm start` | Avvia la versione di produzione |
| `npm run lint` | Controlla il codice con ESLint |
| `npm run typecheck` | Controlla i tipi |
| `npm test` | Esegue i test |

## Struttura

```text
src/app/
  components/   componenti dell'interfaccia
  gioca/        pagina di gioco
  score/        classifica
  utils/        regole del gioco, salvataggio e test
```

## Licenza

[MIT](LICENSE)
