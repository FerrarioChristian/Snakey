# Secondo Assignment PSS

Progetto di Processo e Svilluppo del Software per l'anno accademico 2024/2025.

Link alla repository: https://gitlab.com/chri.fer.emi/2024_assignment2_snakey

### Membri del gruppo:

- Ferrario Christian 886230
- Lanza Andrea 887501
- Bonfanti Davide 873293

## App target: Snakey

Il progetto di partenza è un gioco in stile Snake, ma in versione multiplayer online 1v1, in cui ogni giocatore controlla un serpente che deve mangiare il cibo per crescere. Il gioco termina quando un serpente collide con se stesso, con i bordi del campo di gioco, o con il serpente dell'altro giocatore.

Il progetto iniziale è disponibile [a questo link.](https://github.com/FerrarioChristian/Snakey)

### Struttura del progetto

Il progetto è strutturato in due parti principali:

- Il **server**, sviluppato in Node.js, che gestisce la logica del gioco e la comunicazione tra i client, si trova nella cartella _backend_.
- Il **client**, sviluppato in React, che gestisce l'interfaccia grafica del gioco, si trova nella cartella _frontend_.
  Entrambe i package utlizzano yarn come package manager e la comunicazione tra i due avviene tramite la libreria _socket.io_.

### Installare ed avviare il progetto

```bash
# Clonare il repository
git clone git@gitlab.com:chri.fer.emi/2024_assignment2_snakey.git
# Installare yarn per gestire le dipendenze
npm install -g yarn
```

#### Avvio con Docker (Soluzione consigliata per hosting e demo)

Il progetto include un `Dockerfile` multi-stage autonomo e una configurazione `docker-compose.yml` pronta per il deploy:

```bash
# Avviare il container in background (esposto di default su porta 8080)
docker compose up -d --build

# Per fermare il container
docker compose down
```

L'applicazione sarà accessibile all'indirizzo `http://localhost:8080` (o sull'IP/dominio del server).

#### Avvio manuale in locale (Sviluppo)

```bash
# Entrare nella cartella del backend
cd backend
# Installare le dipendenze
yarn install
# Avviare il server
node index.js
```

#### Client

```bash
# Entrare nella cartella del frontend
cd frontend
# Installare le dipendenze
yarn install
# Avviare il client
yarn start
```

## Struttura Pipeline (e spiegazione delle scelte)

La pipeline è composta da 7 stage, il cui scopo è garantire la qualità del software per la produzione, attraverso una serie di controlli automatizzati che includono build, test statici, test dinamici (delle performance), test unitari e test di integrazione (dell'applicazione), e distribuzione controllata.  
Le fasi vengono dettagliate di seguito.

## Stage: Build

In questo stage viene effettuata l'installazione delle dipendenze del progetto frontend e backend, utilizzando `yarn install --frozen-lockfile`, per garantire che il progetto possa essere compilato correttamente.

Il flag `--frozen-lockfile` garantisce che le dipendenze siano installate esattamente come specificato nel file yarn.lock, evitando così che vengano installate versioni diverse delle dipendenze in base all'ambiente di esecuzione.

Le dipendenze vengono cachate, per evitare di scaricarle ad ogni stage e ad ogni esecuzione della pipeline, viene utilizzato il file yarn.lock come chiave della cache, invalidando la cache solo in caso di modifiche alle dipendenze.

## Stage: Verify

Lo stage verify è composto da due tipologie di analisi: analisi statica e analisi dinamica.

Per la parte di analisi statica è stato utilizzato [ESLint](https://eslint.org) per verificare la correttezza del codice sorgente, in particolare per garantire che il codice rispetti le regole di stile e per identificare eventuali errori di sintassi e logica (es. cicli infiniti, variabili non utilizzate, ecc.).

Per la parte di analisi dinamica è stato utilizzato [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview?hl=en) per analizzare le prestazioni dell'applicazione. Lighthouse esegue un'analisi automatizzata del front-end valutando aspetti come la velocità di caricamento delle pagine, l'interattività, la stabilità visiva, l'accessibilità e le migliori pratiche di sviluppo.
L'analisi dinamica (lighthouse) produce come *artifact* il file `lighthouse-report.json`. Per visualizzare il report in formato human readable é possibile utilizzare il tool fornito da Google al [seguente link](https://googlechrome.github.io/lighthouse/viewer/).

## Stage: Test

La pipeline nello stage test esegue i test unitari e di integrazione utilizzando [Vitest](https://vitest.dev) per verificare il corretto funzionamento delle seguenti classi e relative funzioni, e la loro integrazione: gameInterface (initNewGame, nextFrame), movements (moveBody, changeVelocity), food (newFood), e collisions (checkCollision).

Ogni funzione è testata per coprire diversi scenari, come la corretta inizializzazione dello stato di gioco, l'aggiornamento delle posizioni e delle velocità dei giocatori, la generazione di cibo in posizioni valide e l'individuazione delle collisioni tra i giocatori, i bordi o altri oggetti nel gioco.

## Stage: Package

Nello stage package viene effettuata la build del progetto frontend, utilizzando yarn build, per generare i file statici da distribuire. Questo stage genera come *artefatto* la cartella `dist/` contenente i file necessari per il deploy. Questi file vengono poi utilizzati nello stage successivo per creare l'immagine Docker.

## Stage: Docs

In questo stage viene generata la documentazione del backend a partire dal codice sorgente utilizzando [JSDoc](https://jsdoc.app), e successivamente viene pubblicata su GitLab Pages a [questo link](https://2024-assignment2-snakey-56cfba.gitlab.io) .

## Stage: Release

Nello stage release viene creata un immagine Docker contenente il server Node e la cartella `/dist` generata in fase di build, che contiene i file statici HTML e JS serviti tramite NGINX, e viene pubblicata su GitLab Container Registry. Questo permette di distribuire il progetto in un ambiente isolato e portatile, garantendo che il software funzioni correttamente in qualsiasi ambiente Docker compatibile.

## Stage: Deploy

Lo stage deploy effettua il deploy del progetto su un server locale, accedendo tramite SSH e facendo il pull dell'immagine Docker dal GitLab Container Registry. Il progetto è disponibile [a questo link.](http://locale.ferraa.it)

NB: Il progetto è stato deployato su un server locale, quindi potrebbe non essere sempre disponibile. Inoltre, il gioco *non funziona correttamente utilizzando la rete dell'Università*, probabilmente a causa del firewall che blocca le connessioni WebSocket sulla porta 3000.
