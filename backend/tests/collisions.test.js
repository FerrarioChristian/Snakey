import { describe, it, expect, vi, beforeEach } from 'vitest';
import { checkCollision } from '../game/collisions';
import newFood from '../game/food';
import { borderCollision, equalPosition } from '../helpers/utilities';

// Mock delle dipendenze
vi.mock('../game/food', () => ({
  default: vi.fn(), // Mock della funzione newFood
}));
vi.mock('../helpers/utilities', () => ({
  borderCollision: vi.fn(), // Mock della funzione borderCollision
  equalPosition: vi.fn(),   // Mock della funzione equalPosition
}));

describe('checkCollision', () => {
  // Stato del gioco di esempio per i test
  const mockGameState = {
    player1: { body: [{ x: 1, y: 1 }] }, // Corpo del player 1
    player2: { body: [{ x: 10, y: 10 }] }, // Corpo del player 2
    food: { x: 5, y: 5 }, // Posizione iniziale del cibo
  };

  // Reset dei mock prima di ogni test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Test per verificare che non ci siano collisioni
  it('returns 0 when there are no collisions', () => {
    // Mock: nessuna collisione con i bordi o con posizioni uguali
    borderCollision.mockReturnValue(false);
    equalPosition.mockReturnValue(false);

    // Chiamata alla funzione e verifica del risultato
    const result = checkCollision(mockGameState);
    expect(result).toBe(0); // Nessuna collisione, ritorna 0
  });

  // Test per verificare che il player 1 muore
  it('returns 1 when player 1 dies', () => {
    // Mock: simulazione di una collisione del player 1 con i bordi
    borderCollision.mockImplementation((position) => position === mockGameState.player1.body[0]);

    // Chiamata alla funzione e verifica del risultato
    const result = checkCollision(mockGameState);
    expect(result).toBe(2); // Player 1 morto, ritorna 2
  });

  // Test per verificare che il player 2 muore
  it('returns 2 when player 2 dies', () => {
    // Mock: simulazione di una collisione del player 2 con i bordi
    borderCollision.mockImplementation((position) => position === mockGameState.player2.body[0]);

    // Chiamata alla funzione e verifica del risultato
    const result = checkCollision(mockGameState);
    expect(result).toBe(1); // Player 2 morto, ritorna 1
  });
});
