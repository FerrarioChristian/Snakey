/**
 * @file collision.js
 * @description Gestisce la logica delle collisioni nel gioco, inclusi i bordi, il cibo, il corpo del nemico e le collisioni con sé stessi.
 */
import newFood from "./food.js";
import { borderCollision, equalPosition } from "../helpers/utilities.js";

/**
 * Controlla tutte le collisioni nel gioco e determina il vincitore (se applicabile).
 * @param {Object} gameState - Lo stato corrente del gioco.
 * @returns {number} Il risultato della collisione: 
 * - `0` se non c'è una collisione.
 * - `1` se il giocatore 1 perde.
 * - `2` se il giocatore 2 perde.
 * - `3` se entrambi i giocatori perdono.
 */
export const checkCollision = (gameState) => {
  checkFoodCollision(gameState);

  let player1Dead = false;
  let player2Dead = false;

  checkBorderCollision(gameState.player1) ? (player1Dead = true) : null;
  checkBorderCollision(gameState.player2) ? (player2Dead = true) : null;

  checkSelfCollision(gameState.player1) ? (player1Dead = true) : null;
  checkSelfCollision(gameState.player2) ? (player2Dead = true) : null;

  checkBodyCollision(gameState.player1.body[0], gameState.player2)
    ? (player1Dead = true)
    : null;
  checkBodyCollision(gameState.player2.body[0], gameState.player1)
    ? (player2Dead = true)
    : null;

  if (player1Dead && player2Dead) {
    return 3;
  } else if (player1Dead) {
    return 2;
  } else if (player2Dead) {
    return 1;
  }
  return 0;
};

/**
 * Controlla se la testa di un giocatore collide con il corpo del nemico.
 * @param {Object} head - La posizione della testa del giocatore.
 * @param {Object} enemy - Stato del giocatore nemico.
 * @returns {boolean} `true` se c'è una collisione, altrimenti `false`.
 */
const checkBodyCollision = (head, enemy) => {
  if (enemy.body.find((elem) => equalPosition(elem, head))) return true;
  return false;
};

/**
 * Controlla se un giocatore collide con sé stesso.
 * @param {Object} player - Stato del giocatore.
 * @returns {boolean} `true` se c'è una collisione con sé stesso, altrimenti `false`.
 */
const checkSelfCollision = (player) => {
  if (
    player.body.find(
      (elem, index) => equalPosition(elem, player.body[0]) && index !== 0
    )
  ) {
    console.log("Self collision");
    return true;
  }
  return false;
};

/**
 * Controlla se un giocatore collide con i bordi del campo.
 * @param {Object} player - Stato del giocatore.
 * @returns {boolean} `true` se c'è una collisione con i bordi, altrimenti `false`.
 */
const checkBorderCollision = (player) => {
  if (borderCollision(player.body[0])) {
    return true;
  }
  return false;
};

/**
 * Controlla se un giocatore collide con il cibo e aggiorna il gioco se necessario.
 * @param {Object} gameState - Lo stato corrente del gioco.
 */
const checkFoodCollision = (gameState) => {
  if (equalPosition(gameState.player1.body[0], gameState.food)) {
    newFood(gameState);
    gameState.player1.body.push(
      gameState.player1.body[gameState.player1.body.length - 1]
    );
  }
  if (equalPosition(gameState.player2.body[0], gameState.food)) {
    newFood(gameState);
    gameState.player2.body.push(
      gameState.player2.body[gameState.player2.body.length - 1]
    );
  }
};
