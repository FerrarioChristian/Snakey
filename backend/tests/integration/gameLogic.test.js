import { checkCollision } from '../../game/collisions';
import { nextFrame } from '../../game/gameInterface';
import { startingPositions } from '../../helpers/startingPositions';
import { describe, test, expect, beforeEach } from 'vitest';

describe('Test di Integrazione della logica di gioco e della gestione delle collisioni', () => {
	let gameState;

	beforeEach(() => {
		// Inizializza lo stato del gioco
		gameState = startingPositions();
	});

	test('dovrebbe inizializzare correttamente lo stato del gioco', () => {
		expect(gameState).toHaveProperty('player1');
		expect(gameState).toHaveProperty('player2');
		expect(gameState).toHaveProperty('food');
	});

	test('player1 collide con il bordo', () => {
		gameState.player1.body = [{ x: 19, y: 1 }, { x: 18, y: 1 }, { x: 17, y: 1 }]
		const result = checkCollision(gameState);
		expect(result).toBe(0);
		nextFrame(gameState);
		const result2 = checkCollision(gameState);
		expect(result2).toBe(2);

	});

	test('player2 collide con il bordo', () => {
		gameState.player2.body = [{ x: 0, y: 18 }, { x: 1, y: 18 }, { x: 2, y: 18 }]
		const result = checkCollision(gameState);
		expect(result).toBe(0);
		nextFrame(gameState);
		const result2 = checkCollision(gameState);
		expect(result2).toBe(1);
	});

	test('i player collidono di muso', () => {
		gameState.player1.body = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }]
		gameState.player2.body = [{ x: 10, y: 10 }, { x: 11, y: 10 }, { x: 12, y: 1 }]
		const result = checkCollision(gameState);
		expect(result).toBe(0);
		nextFrame(gameState);
		const result2 = checkCollision(gameState);
		expect(result2).toBe(3);

	});

	test('il player2 collide con la coda del player 1', () => {
		gameState.player1.body = [{ x: 8, y: 7 }, { x: 7, y: 7 }, { x: 6, y: 7 }]
		gameState.player2.body = [{ x: 8, y: 8 }, { x: 8, y: 9 }, { x: 8, y: 10 }]
		gameState.player2.velocity = { x: 0, y: -1 }
		const result = checkCollision(gameState);
		expect(result).toBe(0);
		nextFrame(gameState);
		const result2 = checkCollision(gameState);
		expect(result2).toBe(1);
	});
});
