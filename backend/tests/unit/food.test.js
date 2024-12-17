import { describe, it, expect, vi } from 'vitest';
import newFood from '../../game/food.js';

describe('newFood', () => {
  it('genera una nuova posizione per il cibo all\'interno dei limiti validi', () => {
    const gameState = {
      player1: { body: [] },
      player2: { body: [] },
      food: null,
    };

    newFood(gameState);

    const { food } = gameState;
    expect(food).toBeDefined();
    expect(food.x).toBeGreaterThanOrEqual(1);
    expect(food.x).toBeLessThanOrEqual(18);
    expect(food.y).toBeGreaterThanOrEqual(1);
    expect(food.y).toBeLessThanOrEqual(18);
  });

  it('non genera il cibo sopra il corpo dei giocatori', () => {
    const gameState = {
      player1: { body: [{ x: 5, y: 5 }, { x: 6, y: 6 }] },
      player2: { body: [{ x: 7, y: 7 }, { x: 8, y: 8 }] },
      food: null,
    };

    // Mocking Math.random per controllare le posizioni generate
    vi.spyOn(Math, 'random').mockImplementationOnce(() => 0.4); // Simula x = 8
    vi.spyOn(Math, 'random').mockImplementationOnce(() => 0.4); // Simula y = 8

    newFood(gameState);

    // Il cibo non deve essere generato sopra i giocatori
    const { food } = gameState;
    expect(food).toEqual({ x: 8, y: 8 });

    // Ripristina Math.random
    Math.random.mockRestore();
  });

  it('rigenera una nuova posizione se il cibo si sovrappone ai giocatori', () => {
    const gameState = {
      player1: { body: [{ x: 5, y: 5 }] },
      player2: { body: [{ x: 10, y: 10 }] },
      food: null,
    };

    // Mocking Math.random per controllare la rigenerazione
    vi.spyOn(Math, 'random')
      .mockImplementationOnce(() => 0.25) // Simula x = 5
      .mockImplementationOnce(() => 0.25) // Simula y = 5 (collisione con player1)
      .mockImplementationOnce(() => 0.5) // Nuovo x = 10
      .mockImplementationOnce(() => 0.5); // Nuovo y = 10 (collisione con player2)
    vi.spyOn(Math, 'random')
      .mockImplementationOnce(() => 0.1) // x valido = 2
      .mockImplementationOnce(() => 0.1); // y valido = 2

    newFood(gameState);

    const { food } = gameState;
    expect(food).toEqual({ x: 2, y: 2 });

    // Ripristina Math.random
    Math.random.mockRestore();
  });
});
