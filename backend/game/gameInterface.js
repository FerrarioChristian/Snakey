/**
 * @file gameInterface.js
 * @description Contiene le funzioni principali per l'inizializzazione del gioco e la gestione dei frame successivi.
 */
import { checkCollision } from "./collisions.js";
import newFood from "./food.js";
import { moveBody } from "./movements.js";
import { startingPositions } from "../helpers/startingPositions.js";


/**
 * Inizializza un nuovo stato di gioco.
 * @param {Object} [gameState] - Lo stato attuale del gioco, opzionale. Se fornito, gli ID dei giocatori verranno mantenuti.
 * @returns {Object} Il nuovo stato del gioco, con le posizioni iniziali dei giocatori e del cibo.
 */
export const initNewGame = (gameState) => {
  const newGameState = startingPositions();
  if (gameState) {
    newGameState.player1.id = gameState.player1.id;
    newGameState.player2.id = gameState.player2.id;
  }
  newFood(newGameState);
  return newGameState;
};

/**
 * Aggiorna lo stato del gioco al prossimo frame.
 * Muove i corpi dei giocatori e controlla le collisioni.
 * @param {Object} gameState - Lo stato corrente del gioco.
 * @returns {number} Il risultato della collisione:
 * - `0` se non ci sono collisioni.
 * - `1` se il giocatore 1 perde.
 * - `2` se il giocatore 2 perde.
 * - `3` se entrambi i giocatori perdono.
 */
export const nextFrame = (gameState) => {
  moveBody(gameState);
  return checkCollision(gameState);
};
