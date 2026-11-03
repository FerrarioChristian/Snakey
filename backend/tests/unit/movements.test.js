import { describe, it, expect } from 'vitest';
import { moveBody, changeVelocity } from '../../game/movements.js';

describe('movements', () => {
  // Test per la funzione `moveBody`
  describe('moveBody', () => {
    it('aggiorna correttamente la posizione della testa e della coda per player1', () => {
      // Stato iniziale del gioco con le posizioni dei giocatori e le loro velocità
      const gameState = {
        player1: {
          body: [{ x: 5, y: 5 }, { x: 4, y: 5 }],
          velocity: { x: 1, y: 0 }, // Movimento verso destra
        },
        player2: {
          body: [{ x: 10, y: 10 }, { x: 9, y: 10 }],
          velocity: { x: 0, y: 1 }, // Movimento verso il basso
        },
      };

      // Esegue la funzione da testare
      moveBody(gameState);

      // Verifica che il corpo di `player1` si sia mosso correttamente
      expect(gameState.player1.body).toEqual([{ x: 6, y: 5 }, { x: 5, y: 5 }]);

      // Verifica che il corpo di `player2` si sia mosso correttamente
      expect(gameState.player2.body).toEqual([{ x: 10, y: 11 }, { x: 10, y: 10 }]);
    });

    it('aggiorna correttamente la posizione della testa e della coda per player2', () => {
      // Stato iniziale del gioco con le posizioni dei giocatori e le loro velocità
      const gameState = {
        player1: {
          body: [{ x: 5, y: 5 }, { x: 4, y: 5 }],
          velocity: { x: 0, y: -1 }, // Movimento verso l'alto
        },
        player2: {
          body: [{ x: 10, y: 10 }, { x: 9, y: 10 }],
          velocity: { x: 0, y: 1 }, // Movimento verso il basso
        },
      };

      // Esegue la funzione da testare
      moveBody(gameState);

      // Verifica che il corpo di `player1` si sia mosso correttamente
      expect(gameState.player1.body).toEqual([{ x: 5, y: 4 }, { x: 5, y: 5 }]);

      // Verifica che il corpo di `player2` si sia mosso correttamente
      expect(gameState.player2.body).toEqual([{ x: 10, y: 11 }, { x: 10, y: 10 }]);
    });
  });

  // Test per la funzione `changeVelocity`
  describe('changeVelocity', () => {
    it('aggiorna correttamente la velocità di player1 in base alla direzione', () => {
      // Stato iniziale del gioco con le velocità dei giocatori a zero
      const gameState = {
        player1: { id: 'player1', velocity: { x: 0, y: 0 } },
        player2: { id: 'player2', velocity: { x: 0, y: 0 } },
      };

      // Cambia la direzione di `player1` e verifica che la velocità venga aggiornata
      changeVelocity(gameState, 'player1', 'ArrowUp');
      expect(gameState.player1.velocity).toEqual({ x: 0, y: -1 });

      changeVelocity(gameState, 'player1', 'ArrowDown');
      expect(gameState.player1.velocity).toEqual({ x: 0, y: 1 });

      changeVelocity(gameState, 'player1', 'ArrowLeft');
      expect(gameState.player1.velocity).toEqual({ x: -1, y: 0 });

      changeVelocity(gameState, 'player1', 'ArrowRight');
      expect(gameState.player1.velocity).toEqual({ x: 1, y: 0 });
    });

    it('aggiorna correttamente la velocità di player2 in base alla direzione', () => {
      // Stato iniziale del gioco con le velocità dei giocatori a zero
      const gameState = {
        player1: { id: 'player1', velocity: { x: 0, y: 0 } },
        player2: { id: 'player2', velocity: { x: 0, y: 0 } },
      };

      // Cambia la direzione di `player2` e verifica che la velocità venga aggiornata
      changeVelocity(gameState, 'player2', 'ArrowUp');
      expect(gameState.player2.velocity).toEqual({ x: 0, y: -1 });

      changeVelocity(gameState, 'player2', 'ArrowDown');
      expect(gameState.player2.velocity).toEqual({ x: 0, y: 1 });

      changeVelocity(gameState, 'player2', 'ArrowLeft');
      expect(gameState.player2.velocity).toEqual({ x: -1, y: 0 });

      changeVelocity(gameState, 'player2', 'ArrowRight');
      expect(gameState.player2.velocity).toEqual({ x: 1, y: 0 });
    });

    it('non modifica la velocità di un giocatore se l\'ID non corrisponde', () => {
      // Stato iniziale del gioco con le velocità dei giocatori a zero
      const gameState = {
        player1: { id: 'player1', velocity: { x: 0, y: 0 } },
        player2: { id: 'player2', velocity: { x: 0, y: 0 } },
      };

      // Prova a cambiare la velocità di un giocatore con ID non valido
      changeVelocity(gameState, 'player3', 'ArrowUp');

      // Verifica che le velocità di `player1` e `player2` non siano cambiate
      expect(gameState.player1.velocity).toEqual({ x: 0, y: 0 });
      expect(gameState.player2.velocity).toEqual({ x: 0, y: 0 });
    });

    it('impedisce l\'inversione a 180 gradi quando il serpente ha un corpo (anti-suicidio)', () => {
      // Serpente che si muove verso destra (testa a 5, collo a 4)
      const gameState = {
        player1: {
          id: 'player1',
          velocity: { x: 1, y: 0 },
          body: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
        },
      };

      // Tentativo di girarsi a 180 gradi (verso sinistra): deve essere ignorato
      changeVelocity(gameState, 'player1', 'ArrowLeft');
      expect(gameState.player1.velocity).toEqual({ x: 1, y: 0 });

      // Svolta a 90 gradi verso l'alto: consentita
      changeVelocity(gameState, 'player1', 'ArrowUp');
      expect(gameState.player1.velocity).toEqual({ x: 0, y: -1 });

      // Subito dopo tentativo di invertire verso il basso: deve essere ignorato
      changeVelocity(gameState, 'player1', 'ArrowDown');
      expect(gameState.player1.velocity).toEqual({ x: 0, y: -1 });
    });
  });
});
