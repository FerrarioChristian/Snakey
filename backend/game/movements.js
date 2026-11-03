/**
 * @file movements.js
 * @description Contiene le funzioni che gestiscono i movimenti dei giocatori nel gioco,
 * inclusa la prevenzione dell'inversione a 180 gradi (anti-suicidio).
 */

const DIRECTION_VELOCITIES = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

/**
 * Verifica se la direzione richiesta è valida, prevenendo inversioni a 180 gradi (anti-suicidio).
 * @param {Object} player - Lo stato del giocatore con body e velocity.
 * @param {Object} newVel - Il nuovo vettore di velocità richiesto.
 * @returns {boolean} True se il movimento è consentito, false se è un'inversione a 180°.
 */
export const isValidDirection = (player, newVel) => {
  if (!player || !newVel) return false;

  // Se il corpo ha almeno 2 elementi, impedisci di invertire verso il segmento del collo
  if (player.body && player.body.length > 1) {
    const head = player.body[0];
    const neck = player.body[1];
    if (head.x + newVel.x === neck.x && head.y + newVel.y === neck.y) {
      return false;
    }

    // Impedisci l'inversione diretta rispetto alla velocità attuale
    if (player.velocity) {
      if (newVel.x !== 0 && newVel.x === -player.velocity.x) {
        return false;
      }
      if (newVel.y !== 0 && newVel.y === -player.velocity.y) {
        return false;
      }
    }
  }

  return true;
};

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
 * La funzione aggiorna la velocità del giocatore solo se non comporta un'inversione a 180 gradi.
 * @param {Object} gameState - Lo stato corrente del gioco.
 * @param {string} id - L'ID del giocatore che sta effettuando il movimento.
 * @param {string} data - La direzione in cui il giocatore vuole muoversi (ArrowUp, ArrowDown, ArrowLeft, ArrowRight).
 */
export const changeVelocity = (gameState, id, data) => {
  const newVel = DIRECTION_VELOCITIES[data];
  if (!newVel) return;

  if (id === gameState.player1.id) {
    if (isValidDirection(gameState.player1, newVel)) {
      gameState.player1.velocity = newVel;
    }
  } else if (id === gameState.player2.id) {
    if (isValidDirection(gameState.player2, newVel)) {
      gameState.player2.velocity = newVel;
    }
  }
};
