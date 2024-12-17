import { describe, it, expect, vi } from 'vitest';
import { nextFrame } from '../../game/gameInterface';
import { changeVelocity, moveBody } from '../../game/movements';
import { checkCollision } from '../../game/collisions';
import { startingPositions } from "../../helpers/startingPositions.js";

vi.mock('../../game/movements', () => ({
  moveBody: vi.fn(),
  changeVelocity: vi.fn(),
}));

vi.mock('../../game/collisions', () => ({
  checkCollision: vi.fn(() => 0),  // Assumi che non ci siano collisioni
}));

vi.mock('../../game/food', () => ({
  default: vi.fn(),
}));

describe("Test di Integrazione - Movimento e Aggiornamento Gioco", () => {
  it("Dovrebbe muovere i giocatori e aggiornare lo stato del gioco", () => {

    const newGameState = startingPositions();

    newGameState.player1.id = 1;
    newGameState.player2.id = 2;


    // Movimento dei giocatori
    changeVelocity(newGameState, 1, "ArrowRight");
    changeVelocity(newGameState, 2, "ArrowDown");

    // Aggiorna lo stato di gioco
    nextFrame(newGameState);

    // Verifica che i corpi siano stati mossi
    expect(moveBody).toHaveBeenCalledWith(newGameState);

    // Verifica che la collisione venga controllata
    expect(checkCollision).toHaveBeenCalledWith(newGameState);
  });
});
