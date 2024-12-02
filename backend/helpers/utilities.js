/**
 * @namespace utilities
 * @file utilities.js
 * @description Contiene funzioni utili per verificare condizioni specifiche di gioco.
 */

/**
 * Verifica se una posizione si trova fuori dai limiti della griglia di gioco.
 * @param {Object} playerPos - Posizione del giocatore.
 * @returns {boolean} `true` se la posizione è fuori dai limiti, altrimenti `false`.
 */
export const borderCollision = (playerPos) =>
  playerPos.x > 19 || playerPos.x < 0 || playerPos.y > 19 || playerPos.y < 0;


/**
 * Verifica se due posizioni sono identiche.
 * @param {Object} pos1 - Prima posizione.
 * @param {Object} pos2 - Seconda posizione.
 * @returns {boolean} `true` se le posizioni sono identiche, altrimenti `false`.
 */
export const equalPosition = (pos1, pos2) =>
  pos1.x === pos2.x && pos1.y === pos2.y;
