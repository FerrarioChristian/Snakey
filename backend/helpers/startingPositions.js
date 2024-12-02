/**
 * @module startingPositions
 * @file startingPositions.js
 * @description Definisce le posizioni iniziali e lo stato di gioco per i giocatori e il cibo.
 */

/**
 * Genera lo stato iniziale del gioco, inclusi i giocatori e il cibo.
 * @returns {Object} Stato iniziale del gioco.
 * @property {Object} player1 - Stato del giocatore 1, incluse velocità e corpo.
 * @property {Object} player2 - Stato del giocatore 2, incluse velocità e corpo.
 * @property {Object} food - Posizione del cibo (inizialmente vuoto).
 */
export const startingPositions = () => ({
  player1: {
    velocity: { x: 1, y: 0 },
    body: [
      { x: 3, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 1 },
    ],
  },
  player2: {
    velocity: { x: -1, y: 0 },
    body: [
      { x: 16, y: 18 },
      { x: 17, y: 18 },
      { x: 18, y: 18 },
    ],
  },
  food: {},
});
