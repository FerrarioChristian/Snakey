import { describe, it, expect, vi } from 'vitest';
import { initNewGame, nextFrame } from '../../game/gameInterface.js';
import * as foodModule from '../../game/food.js';
import * as movementsModule from '../../game/movements.js';
import * as collisionsModule from '../../game/collisions.js';
import { startingPositions } from '../../helpers/startingPositions.js';

// Mock del modulo con export default
vi.mock('../../game/food.js', () => ({
  default: vi.fn(), // Mock della funzione di default `newFood`
}));
vi.mock('../../game/movements.js'); // Mock del modulo per gestire i movimenti
vi.mock('../../game/collisions.js'); // Mock del modulo per gestire le collisioni
vi.mock('../../helpers/startingPositions.js'); // Mock del modulo per ottenere le posizioni iniziali dei giocatori

describe('gameInterface', () => {
  // Test per la funzione `initNewGame`
  describe('initNewGame', () => {
    it('inizializza un nuovo stato di gioco con posizioni iniziali e nuovo cibo', () => {
      // Simula le posizioni iniziali dei giocatori
      const mockStartingPositions = {
        player1: { id: null, body: [{ x: 1, y: 1 }] },
        player2: { id: null, body: [{ x: 18, y: 18 }] },
      };

      // Mock della funzione `startingPositions` per restituire le posizioni simulate
      startingPositions.mockReturnValue(mockStartingPositions);

      // Mock della funzione `newFood` per evitare che venga eseguito il codice reale
      foodModule.default.mockImplementation(() => { });

      // Esegue la funzione da testare
      const newGameState = initNewGame();

      // Verifica che `startingPositions` sia stata chiamata
      expect(startingPositions).toHaveBeenCalled();

      // Verifica che `newFood` sia stata chiamata con il nuovo stato di gioco
      expect(foodModule.default).toHaveBeenCalledWith(newGameState);

      // Verifica che le posizioni dei giocatori siano corrette
      expect(newGameState.player1.body).toEqual([{ x: 1, y: 1 }]);
      expect(newGameState.player2.body).toEqual([{ x: 18, y: 18 }]);
    });

    it('mantiene gli ID dei giocatori dallo stato precedente, se fornito', () => {
      // Simula le posizioni iniziali dei giocatori
      const mockStartingPositions = {
        player1: { id: null, body: [{ x: 1, y: 1 }] },
        player2: { id: null, body: [{ x: 18, y: 18 }] },
      };

      // Stato precedente con ID dei giocatori
      const oldGameState = {
        player1: { id: 'player1_id', body: [] },
        player2: { id: 'player2_id', body: [] },
      };

      // Mock della funzione `startingPositions`
      startingPositions.mockReturnValue(mockStartingPositions);

      // Esegue la funzione da testare con uno stato precedente
      const newGameState = initNewGame(oldGameState);

      // Verifica che gli ID dei giocatori siano stati mantenuti
      expect(newGameState.player1.id).toBe('player1_id');
      expect(newGameState.player2.id).toBe('player2_id');
    });
  });

  // Test per la funzione `nextFrame`
  describe('nextFrame', () => {
    it('chiama moveBody per aggiornare le posizioni dei giocatori', () => {
      // Stato iniziale di gioco
      const gameState = {
        player1: { body: [] },
        player2: { body: [] },
        food: { x: 5, y: 5 },
      };

      // Mock della funzione `moveBody` per evitare che venga eseguito il codice reale
      movementsModule.moveBody.mockImplementation(() => { });

      // Esegue la funzione da testare
      nextFrame(gameState);

      // Verifica che `moveBody` sia stata chiamata con lo stato di gioco
      expect(movementsModule.moveBody).toHaveBeenCalledWith(gameState);
    });

    it('chiama checkCollision e ritorna il risultato della collisione', () => {
      // Stato iniziale di gioco
      const gameState = {
        player1: { body: [] },
        player2: { body: [] },
        food: { x: 5, y: 5 },
      };

      // Mock della funzione `checkCollision` per simulare una collisione
      collisionsModule.checkCollision.mockReturnValue(2); // Simula che il giocatore 1 perda

      // Esegue la funzione da testare
      const result = nextFrame(gameState);

      // Verifica che `checkCollision` sia stata chiamata con lo stato di gioco
      expect(collisionsModule.checkCollision).toHaveBeenCalledWith(gameState);

      // Verifica che il risultato della funzione sia quello simulato
      expect(result).toBe(2);
    });
  });
});
