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

const FPS = 6;
const LOOP_INTERVAL = 1000 / FPS;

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
  } else if (playerNumber === 1) {
    gameState.player2["id"] = socket.id;
    playerNumber++;
    if (interval !== null) {
      clearInterval(interval);
      interval = null;
    }
    interval = setInterval(loop, LOOP_INTERVAL);
    console.log("Player 2 connected: " + socket.id);
  } else {
    socket.disconnect();
    console.log("Too many players, new connection refused");
  }

  /**
   * Gestisce la disconnessione di un giocatore.
   */
  socket.on("disconnect", () => {
    playerNumber--;
    console.log("User " + socket.id + " disconnected, number of players: " + playerNumber);
  });

  /**
   * Gestisce il movimento del giocatore.
   * @param {Object} data - Dati relativi al movimento del giocatore.
   */
  socket.on("playerMoved", (data) => {
    changeVelocity(gameState, socket.id, data);
  });

  /**
   * Avvia una nuova partita quando entrambi i giocatori sono pronti.
   */
  socket.on("newGame", () => {
    readyPlayers++;
    console.log(`Player ${socket.id} is ready. (${readyPlayers}/2)`);
    if (readyPlayers === 2) {
      readyPlayers = 0;
      if (interval !== null) {
        clearInterval(interval);
      }
      gameState = initNewGame(gameState);
      console.log("\nNew game started");
      interval = setInterval(loop, LOOP_INTERVAL);
      io.emit("newGame");
    }
  });
};

/**
 * Gestisce il game loop
 * Verifica le condizioni di vittoria e aggiorna lo stato del gioco.
 */
const loop = () => {
  if (playerNumber < 2) {
    clearInterval(interval);
    interval = null;
    return;
  }

  const winner = nextFrame(gameState);
  if (winner) {
    clearInterval(interval);
    if (winner === 3) {
      io.emit("gameOver", "draw");
      console.log("Game over, draw");
    } else if (winner === 1) {
      io.emit("gameOver", gameState.player1.id);
      console.log("Player 1 wins - ", gameState.player1.id);
    } else {
      io.emit("gameOver", gameState.player2.id);
      console.log("Player 2 wins - ", gameState.player2.id);
    }
  } else {
    io.emit("stateUpdate", gameState);
  }
};

// Assegna il gestore dell'evento "connection" al socket server
io.on("connection", connected);
