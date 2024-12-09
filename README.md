# Snakey

Progetto di Processo e Svilluppo del Software per l'anno accademico 2024/2025.

Il sito deployato è disponibile [a questo link.](http://locale.ferraa.it:5173)  
NB: Il progetto è stato deployato su un server locale, quindi potrebbe non essere sempre disponibile. Inoltre, è necessario aprire due finestre del browser in quanto il gioco richiede almeno due giocatori.

### Membri del gruppo:

- Ferrario Christian 886230
- Lanza Andrea 887501
- Bonfanti Davide 873293

## Progetto di partenza: Snakey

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

#### Server

```bash
# Entrare nella cartella del backend
cd backend
# Installare le dipendenze
yarn install
# Avviare il server
yarn start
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

## Struttura Pipeline 

La pipeline è composta da 7 fasi (stage) il cui scopo è garantire la qualità, del software per la produzione, attraverso una serie di controlli automatizzati che includono build, test statici (della sintassi), test dinamici (delle performance), test unitari (dell'applicazione),  e distribuzione controllata. Le fasi vengono dettagliate di seguito.

## Stage: Verify (Dynamic)

Nella fase verify della pipeline, per la parte di test dinamico utilizziamo Lighthouse per analizzare le prestazioni dell'applicazione. Lighthouse esegue un'analisi automatizzata del front-end valutando aspetti come la velocità di caricamento delle pagine, l'interattività, la stabilità visiva, l'accessibilità e le migliori pratiche di sviluppo.

## Stage: Verify (Static)

Viene effettuato un controllo sulla sintassi del codice dell'app, tramite eslint.

## Stage: Test

La pipeline nello stage test esegue i test unitari utilizzando Vitest per verificare il corretto funzionamento delle seguenti classi e relative funzioni: gameInterface (initNewGame, nextFrame), movements (moveBody, changeVelocity), food (newFood), e collisions (checkCollision). Ogni funzione è testata per coprire diversi scenari, come la corretta inizializzazione dello stato di gioco, l'aggiornamento delle posizioni e delle velocità dei giocatori, la generazione di cibo in posizioni valide e l'individuazione delle collisioni tra i giocatori, i bordi o altri oggetti nel gioco.

## Stage: Build

Vengono installate tutte le librerie necessarie (tramite relativi package.json separatamente per backend e frontend) al funzionamento dell'applicazione.

## Stage: Package

Viene effettuata la build (yarn build) del progetto.

## Stage: Docs

Viene generata la documentazione del backend a partire dal codice sorgente utilizzando JSDoc, e successivamente viene caricata su GitLab Pages.


## Stage: Release

Viene rilasciata l'immagine docker, disponibile nel container registry di gitlab.

## Stage: Deploy

Use the built-in continuous integration in GitLab.

- [ ] [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/index.html)
- [ ] [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
- [ ] [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
- [ ] [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
- [ ] [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)
