/**
 * @module index
 * @file index.js
 * @description Gestisce la logica principale del server per un gioco multiplayer, inclusa la gestione delle connessioni dei giocatori e del ciclo di gioco.
 */

import io from "./helpers/connection.js";
import { initNewGame, nextFrame } from "./game/gameInterface.js";
import { changeVelocity } from "./game/movements.js";

let gameState;
let playerNumber = 0;
let interval = null;
let readyPlayers = 0;

let countdownInterval = null;
let isCountingDown = false;

const FPS = 6;
const LOOP_INTERVAL = 1000 / FPS;

/**
 * Avvia il countdown prima dell'inizio del round (3... 2... 1... VIA!).
 */
const startCountdownAndGame = () => {
  if (interval !== null) {
    clearInterval(interval);
    interval = null;
  }
  if (countdownInterval !== null) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }

  isCountingDown = true;
  let currentCount = 3;

  // Invia subito lo stato iniziale ai giocatori per mostrare l'arena pronta
  io.emit("stateUpdate", gameState);
  io.emit("countdown", currentCount);
  io.emit("statusMessage", `Pronti... ${currentCount}`);

  countdownInterval = setInterval(() => {
    currentCount--;
    if (currentCount > 0) {
      io.emit("countdown", currentCount);
      io.emit("statusMessage", `Pronti... ${currentCount}`);
    } else if (currentCount === 0) {
      // 0 segnala "VIA!" a schermo
      io.emit("countdown", 0);
      io.emit("statusMessage", "VIA!");
    } else {
      // Termina il countdown e avvia il loop di gioco
      clearInterval(countdownInterval);
      countdownInterval = null;
      isCountingDown = false;
      io.emit("countdown", null);
      io.emit("gameStart");
      io.emit("statusMessage", "Partita in corso! Usa i tasti freccia o WASD.");
      interval = setInterval(loop, LOOP_INTERVAL);
    }
  }, 1000);
};

/**
 * Gestisce la connessione di un nuovo giocatore.
 * @param {Object} socket - Oggetto socket della connessione del giocatore.
 */
const connected = (socket) => {
  if (playerNumber === 0) {
    gameState = initNewGame();
    gameState.player1["id"] = socket.id;
    playerNumber++;
    console.log("Player 1 connected: " + socket.id);
    socket.emit("statusMessage", "In attesa del Giocatore 2... (apri un'altra finestra per giocare)");
    socket.emit("stateUpdate", gameState);
  } else if (playerNumber === 1) {
    gameState.player2["id"] = socket.id;
    playerNumber++;
    console.log("Player 2 connected: " + socket.id);
    startCountdownAndGame();
  } else {
    socket.emit("statusMessage", "Partita già in corso tra 2 giocatori. Riprova tra poco!");
    socket.disconnect();
    console.log("Too many players, new connection refused");
    return;
  }

  /**
   * Gestisce la disconnessione di un giocatore.
   */
  socket.on("disconnect", () => {
    playerNumber = Math.max(0, playerNumber - 1);
    console.log("User " + socket.id + " disconnected, number of players: " + playerNumber);

    if (interval !== null) {
      clearInterval(interval);
      interval = null;
    }
    if (countdownInterval !== null) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
    isCountingDown = false;
    io.emit("countdown", null);

    if (playerNumber === 1) {
      // Se era rimasto un giocatore, reimpostiamolo come Player 1 e aspettiamo un nuovo avversario
      const remainingId = gameState?.player1?.id === socket.id ? gameState?.player2?.id : gameState?.player1?.id;
      gameState = initNewGame();
      if (remainingId) {
        gameState.player1.id = remainingId;
      }
      readyPlayers = 0;
      io.emit("statusMessage", "L'avversario si è disconnesso. In attesa di un nuovo giocatore...");
      io.emit("stateUpdate", gameState);
    } else if (playerNumber === 0) {
      readyPlayers = 0;
      gameState = null;
    }
  });

  /**
   * Gestisce il movimento del giocatore.
   * Viene ignorato se il countdown è ancora in corso o se la partita è ferma.
   * @param {Object} data - Dati relativi al movimento del giocatore.
   */
  socket.on("playerMoved", (data) => {
    if (gameState && !isCountingDown && interval !== null) {
      changeVelocity(gameState, socket.id, data);
    }
  });

  /**
   * Avvia una nuova partita quando entrambi i giocatori sono pronti.
   */
  socket.on("newGame", () => {
    readyPlayers++;
    console.log(`Player ${socket.id} is ready. (${readyPlayers}/2)`);
    if (readyPlayers === 2) {
      readyPlayers = 0;
      gameState = initNewGame(gameState);
      console.log("\nNew game started with countdown");
      io.emit("newGame");
      startCountdownAndGame();
    }
  });
};

/**
 * Gestisce il game loop
 * Verifica le condizioni di vittoria e aggiorna lo stato del gioco.
 */
const loop = () => {
  if (playerNumber < 2 || !gameState) {
    if (interval !== null) {
      clearInterval(interval);
      interval = null;
    }
    return;
  }

  const winner = nextFrame(gameState);
  if (winner) {
    clearInterval(interval);
    interval = null;
    if (winner === 3) {
      io.emit("gameOver", "draw");
      io.emit("statusMessage", "Pareggio!");
      console.log("Game over, draw");
    } else if (winner === 1) {
      io.emit("gameOver", gameState.player1.id);
      io.emit("statusMessage", "Partita conclusa!");
      console.log("Player 1 wins - ", gameState.player1.id);
    } else {
      io.emit("gameOver", gameState.player2.id);
      io.emit("statusMessage", "Partita conclusa!");
      console.log("Player 2 wins - ", gameState.player2.id);
    }
  } else {
    io.emit("stateUpdate", gameState);
  }
};

// Assegna il gestore dell'evento "connection" al socket server
io.on("connection", connected);
