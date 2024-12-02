/**
 * @file food.js
 * @description Gestisce la generazione di un nuovo cibo in posizioni casuali nel gioco, evitando che si generi sopra i giocatori.
 */

/**
 * Genera una nuova posizione per il cibo e lo assegna allo stato del gioco.
 * La posizione del cibo è scelta in modo casuale, evitando di sovrapporsi ai corpi dei giocatori.
 * @param {Object} gameState - Lo stato corrente del gioco.
 */
const newFood = (gameState) => {
  const food = {
    x: Math.floor(Math.random() * 18) + 1,
    y: Math.floor(Math.random() * 18) + 1,
  };

  // Se il cibo si sovrappone con la posizione di uno dei giocatori, viene rigenerato
  if (
    gameState.player1.body.find((elem) => elem === food) ||
    gameState.player2.body.find((elem) => elem === food)
  ) {
    return newFood(); // Chiamata ricorsiva per evitare collisioni
  }

  gameState.food = food;
};

export default newFood;
