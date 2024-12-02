/**
 * @file movements.js
 * @description Contiene le funzioni che gestiscono i movimenti dei giocatori nel gioco.
 */

/**
 * Muove i corpi dei giocatori in base alla loro velocità. 
 * La testa del corpo si muove nella direzione definita dalla velocità, mentre la coda del corpo viene rimossa.
 * @param {Object} gameState - Lo stato corrente del gioco.
 */
export const moveBody = (gameState) => {
  gameState.player1.body.pop();
  gameState.player1.body.unshift({
    x: gameState.player1.body[0].x + gameState.player1.velocity.x,
    y: gameState.player1.body[0].y + gameState.player1.velocity.y,
  });

  gameState.player2.body.pop();
  gameState.player2.body.unshift({
    x: gameState.player2.body[0].x + gameState.player2.velocity.x,
    y: gameState.player2.body[0].y + gameState.player2.velocity.y,
  });
};

/**
 * Cambia la velocità di un giocatore in base alla direzione inviata dal client.
 * La funzione aggiorna la velocità del giocatore in base ai tasti freccia premuti.
 * @param {Object} gameState - Lo stato corrente del gioco.
 * @param {string} id - L'ID del giocatore che sta effettuando il movimento.
 * @param {string} data - La direzione in cui il giocatore vuole muoversi (ArrowUp, ArrowDown, ArrowLeft, ArrowRight).
 */
export const changeVelocity = (gameState, id, data) => {
  if (id === gameState.player1.id) {
    if (data === "ArrowUp") {
      gameState.player1.velocity = { x: 0, y: -1 };
    } else if (data === "ArrowDown") {
      gameState.player1.velocity = { x: 0, y: 1 };
    } else if (data === "ArrowLeft") {
      gameState.player1.velocity = { x: -1, y: 0 };
    } else if (data === "ArrowRight") {
      gameState.player1.velocity = { x: 1, y: 0 };
    }
  } else if (id === gameState.player2.id) {
    if (data === "ArrowUp") {
      gameState.player2.velocity = { x: 0, y: -1 };
    } else if (data === "ArrowDown") {
      gameState.player2.velocity = { x: 0, y: 1 };
    } else if (data === "ArrowLeft") {
      gameState.player2.velocity = { x: -1, y: 0 };
    } else if (data === "ArrowRight") {
      gameState.player2.velocity = { x: 1, y: 0 };
    }
  }
};
