/**
 * @module roomManager
 * @file roomManager.js
 * @description Gestore centralizzato delle stanze multiplayer per Snakey.
 * Gestisce il ciclo di vita delle stanze, matchmaking, spettatori e loop di gioco isolati.
 */

import { initNewGame, nextFrame } from "./gameInterface.js";
import { changeVelocity } from "./movements.js";

const FPS = 6;
const LOOP_INTERVAL = 1000 / FPS;

/**
 * Genera un codice stanza casuale di 6 caratteri alfanumerici (es. "SNAK82").
 * @returns {string} Codice stanza univoco.
 */
export const generateRoomCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

/**
 * Pulisce e sanitizza l'ID della stanza.
 * @param {string} rawId - Stringa grezza della stanza.
 * @returns {string} ID stanza sanitizzato (max 16 caratteri alfanumerici).
 */
export const sanitizeRoomId = (rawId) => {
  if (!rawId || typeof rawId !== "string") return "";
  return rawId.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 16);
};

export class RoomManager {
  constructor() {
    /** @type {Map<string, Object>} */
    this.rooms = new Map();
    /** @type {Map<string, string>} Mappa socketId -> roomId */
    this.socketToRoom = new Map();
  }

  /**
   * Restituisce una stanza dato l'ID, creandola se specificato.
   * @param {string} roomId - ID della stanza.
   * @param {boolean} [createIfMissing=false] - Se creare la stanza in caso di assenza.
   * @param {boolean} [isPrivate=false] - Se la nuova stanza è privata.
   * @returns {Object|null} Oggetto stanza o null.
   */
  getOrCreateRoom(roomId, createIfMissing = false, isPrivate = false) {
    const id = sanitizeRoomId(roomId) || generateRoomCode();
    let room = this.rooms.get(id);

    if (!room && createIfMissing) {
      room = {
        id,
        isPrivate: Boolean(isPrivate),
        player1: null, // { id: socket.id, ready: false }
        player2: null, // { id: socket.id, ready: false }
        spectators: new Set(),
        gameState: null,
        interval: null,
        countdownInterval: null,
        isCountingDown: false,
        readyPlayers: 0,
        createdAt: Date.now(),
      };
      this.rooms.set(id, room);
    }

    return room;
  }

  /**
   * Cerca una stanza pubblica aperta in attesa di un secondo giocatore.
   * @returns {Object|null} Stanza disponibile o null.
   */
  findAvailablePublicRoom() {
    for (const room of this.rooms.values()) {
      if (!room.isPrivate && room.player1 && !room.player2 && !room.interval && !room.isCountingDown) {
        return room;
      }
    }
    return null;
  }

  /**
   * Restituisce la lista delle stanze pubbliche attive per la lobby.
   * @returns {Array<Object>} Lista di stanze con conteggio giocatori e spettatori.
   */
  getPublicRooms() {
    const list = [];
    for (const room of this.rooms.values()) {
      if (room.isPrivate) continue;

      let playersCount = 0;
      if (room.player1) playersCount++;
      if (room.player2) playersCount++;

      let status = "waiting";
      if (room.isCountingDown) status = "countdown";
      else if (room.interval) status = "playing";

      list.push({
        id: room.id,
        playersCount,
        spectatorsCount: room.spectators.size,
        status,
        createdAt: room.createdAt,
      });
    }

    // Ordina prima le stanze in attesa
    return list.sort((a, b) => (b.playersCount === 1 ? 1 : 0) - (a.playersCount === 1 ? 1 : 0));
  }

  /**
   * Restituisce lo stato sintetico della stanza per i client.
   * @param {Object} room - Oggetto stanza.
   * @returns {Object} Dati di stato della stanza.
   */
  getRoomState(room) {
    let status = "waiting";
    if (room.isCountingDown) status = "countdown";
    else if (room.interval) status = "playing";

    return {
      roomId: room.id,
      isPrivate: room.isPrivate,
      player1Id: room.player1?.id || null,
      player2Id: room.player2?.id || null,
      spectatorsCount: room.spectators.size,
      status,
    };
  }

  /**
   * Gestisce l'ingresso di un socket in una stanza.
   * @param {Object} socket - Connessione Socket.IO.
   * @param {Object} io - Server Socket.IO.
   * @param {string} [requestedRoomId] - ID stanza richiesto.
   * @param {boolean} [isPrivate=false] - Se la stanza richiesta deve essere privata.
   */
  joinRoom(socket, io, requestedRoomId, isPrivate = false) {
    // Se il socket era già in una stanza, esci prima
    this.leaveRoom(socket, io);

    let targetRoom = null;
    const cleanId = sanitizeRoomId(requestedRoomId);

    if (cleanId) {
      // Se è stato specificato un ID, trova o crea la stanza
      targetRoom = this.getOrCreateRoom(cleanId, true, isPrivate);
    } else {
      // Altrimenti cerca una stanza pubblica disponibile
      targetRoom = this.findAvailablePublicRoom();
      if (!targetRoom) {
        // Nessuna stanza disponibile: creane una nuova pubblica
        targetRoom = this.getOrCreateRoom(generateRoomCode(), true, false);
      }
    }

    socket.join(targetRoom.id);
    this.socketToRoom.set(socket.id, targetRoom.id);

    let role = "spectator";

    if (!targetRoom.player1) {
      // Assegna come Player 1
      targetRoom.player1 = { id: socket.id, ready: false };
      targetRoom.gameState = initNewGame();
      targetRoom.gameState.player1.id = socket.id;
      role = "player1";

      socket.emit("roomJoined", {
        roomId: targetRoom.id,
        role: "player1",
        isSpectator: false,
        player1Id: socket.id,
        player2Id: null,
      });

      socket.emit("statusMessage", "In attesa del Giocatore 2... (condividi il link o apri il 2° tab)");
      socket.emit("stateUpdate", targetRoom.gameState);
    } else if (!targetRoom.player2) {
      // Assegna come Player 2
      targetRoom.player2 = { id: socket.id, ready: false };
      targetRoom.gameState.player2.id = socket.id;
      role = "player2";

      socket.emit("roomJoined", {
        roomId: targetRoom.id,
        role: "player2",
        isSpectator: false,
        player1Id: targetRoom.player1.id,
        player2Id: socket.id,
      });

      // Avvia countdown per la stanza
      this.startCountdownAndGame(targetRoom, io);
    } else {
      // Stanza già al completo: entra come Spettatore
      targetRoom.spectators.add(socket.id);
      role = "spectator";

      socket.emit("roomJoined", {
        roomId: targetRoom.id,
        role: "spectator",
        isSpectator: true,
        player1Id: targetRoom.player1.id,
        player2Id: targetRoom.player2.id,
      });

      socket.emit("statusMessage", "Sei entrato come spettatore. Partita in diretta!");
      if (targetRoom.gameState) {
        socket.emit("stateUpdate", targetRoom.gameState);
      }
    }

    // Notifica tutti i client della stanza sull'aggiornamento dei partecipanti
    io.to(targetRoom.id).emit("roomState", this.getRoomState(targetRoom));
    console.log(`Socket ${socket.id} joined room ${targetRoom.id} as ${role} (spectators: ${targetRoom.spectators.size})`);
  }

  /**
   * Avvia il countdown e la partita all'interno di una stanza.
   * @param {Object} room - Oggetto stanza.
   * @param {Object} io - Server Socket.IO.
   */
  startCountdownAndGame(room, io) {
    if (room.interval !== null) {
      clearInterval(room.interval);
      room.interval = null;
    }
    if (room.countdownInterval !== null) {
      clearInterval(room.countdownInterval);
      room.countdownInterval = null;
    }

    room.isCountingDown = true;
    let currentCount = 3;

    // Sincronizza lo stato iniziale coi partecipanti della stanza
    io.to(room.id).emit("stateUpdate", room.gameState);
    io.to(room.id).emit("countdown", currentCount);
    io.to(room.id).emit("statusMessage", `Pronti... ${currentCount}`);
    io.to(room.id).emit("roomState", this.getRoomState(room));

    room.countdownInterval = setInterval(() => {
      currentCount--;
      if (currentCount > 0) {
        io.to(room.id).emit("countdown", currentCount);
        io.to(room.id).emit("statusMessage", `Pronti... ${currentCount}`);
      } else if (currentCount === 0) {
        io.to(room.id).emit("countdown", 0);
        io.to(room.id).emit("statusMessage", "VIA!");
      } else {
        clearInterval(room.countdownInterval);
        room.countdownInterval = null;
        room.isCountingDown = false;
        io.to(room.id).emit("countdown", null);
        io.to(room.id).emit("gameStart");
        io.to(room.id).emit("statusMessage", "Partita in corso! Usa i tasti freccia o WASD.");
        io.to(room.id).emit("roomState", this.getRoomState(room));

        room.interval = setInterval(() => this.roomLoop(room, io), LOOP_INTERVAL);
      }
    }, 1000);
  }

  /**
   * Esegue un tick del ciclo di gioco per la stanza specificata.
   * @param {Object} room - Oggetto stanza.
   * @param {Object} io - Server Socket.IO.
   */
  roomLoop(room, io) {
    if (!room.player1 || !room.player2 || !room.gameState) {
      if (room.interval !== null) {
        clearInterval(room.interval);
        room.interval = null;
      }
      return;
    }

    const winner = nextFrame(room.gameState);
    if (winner) {
      if (room.interval !== null) {
        clearInterval(room.interval);
        room.interval = null;
      }
      if (winner === 3) {
        io.to(room.id).emit("gameOver", "draw");
        io.to(room.id).emit("statusMessage", "Pareggio!");
      } else if (winner === 1) {
        io.to(room.id).emit("gameOver", room.gameState.player1.id);
        io.to(room.id).emit("statusMessage", "Partita conclusa!");
      } else {
        io.to(room.id).emit("gameOver", room.gameState.player2.id);
        io.to(room.id).emit("statusMessage", "Partita conclusa!");
      }
      io.to(room.id).emit("roomState", this.getRoomState(room));
    } else {
      io.to(room.id).emit("stateUpdate", room.gameState);
    }
  }

  /**
   * Gestisce il comando di movimento del giocatore.
   * @param {Object} socket - Connessione Socket.IO.
   * @param {string} direction - Direzione di movimento.
   */
  handlePlayerMove(socket, direction) {
    const roomId = this.socketToRoom.get(socket.id);
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room || !room.gameState || room.isCountingDown || !room.interval) return;

    // Solo i due giocatori attivi possono muovere il proprio serpente (gli spettatori no)
    if (socket.id === room.player1?.id || socket.id === room.player2?.id) {
      changeVelocity(room.gameState, socket.id, direction);
    }
  }

  /**
   * Gestisce la richiesta di nuova partita (rematch) da parte dei giocatori.
   * @param {Object} socket - Connessione Socket.IO.
   * @param {Object} io - Server Socket.IO.
   */
  handleNewGame(socket, io) {
    const roomId = this.socketToRoom.get(socket.id);
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room || !room.player1 || !room.player2) return;

    // Solo i giocatori effettivi possono dare il ready
    if (socket.id !== room.player1.id && socket.id !== room.player2.id) return;

    room.readyPlayers++;
    console.log(`Room ${room.id}: player ${socket.id} ready (${room.readyPlayers}/2)`);

    if (room.readyPlayers === 2) {
      room.readyPlayers = 0;
      room.gameState = initNewGame(room.gameState);
      io.to(room.id).emit("newGame");
      this.startCountdownAndGame(room, io);
    } else {
      io.to(room.id).emit("statusMessage", `In attesa del consenso dell'avversario (${room.readyPlayers}/2)...`);
    }
  }

  /**
   * Gestisce l'uscita o disconnessione di un client dalla stanza.
   * @param {Object} socket - Connessione Socket.IO.
   * @param {Object} io - Server Socket.IO.
   */
  leaveRoom(socket, io) {
    const roomId = this.socketToRoom.get(socket.id);
    if (!roomId) return;

    this.socketToRoom.delete(socket.id);
    socket.leave(roomId);

    const room = this.rooms.get(roomId);
    if (!room) return;

    // Se era uno spettatore
    if (room.spectators.has(socket.id)) {
      room.spectators.delete(socket.id);
      io.to(room.id).emit("roomState", this.getRoomState(room));
    } else if (socket.id === room.player1?.id || socket.id === room.player2?.id) {
      // Se era un giocatore, arresta eventuali cicli o countdown
      if (room.interval !== null) {
        clearInterval(room.interval);
        room.interval = null;
      }
      if (room.countdownInterval !== null) {
        clearInterval(room.countdownInterval);
        room.countdownInterval = null;
      }
      room.isCountingDown = false;
      io.to(room.id).emit("countdown", null);

      const remainingPlayer = room.player1?.id === socket.id ? room.player2 : room.player1;

      if (remainingPlayer) {
        // Il giocatore rimasto diventa player 1
        room.player1 = remainingPlayer;
        room.player2 = null;
        room.readyPlayers = 0;
        room.gameState = initNewGame();
        room.gameState.player1.id = remainingPlayer.id;

        io.to(room.id).emit("statusMessage", "L'avversario ha lasciato la stanza. In attesa di un nuovo giocatore...");
        io.to(room.id).emit("stateUpdate", room.gameState);
        io.to(room.id).emit("roomState", this.getRoomState(room));
      } else {
        // Nessun giocatore rimasto
        room.player1 = null;
        room.player2 = null;
        room.gameState = null;
      }
    }

    // Se la stanza è vuota (nessun giocatore e nessuno spettatore), elimina la stanza
    const hasPlayers = Boolean(room.player1 || room.player2);
    const hasSpectators = room.spectators.size > 0;

    if (!hasPlayers && !hasSpectators) {
      this.rooms.delete(room.id);
      console.log(`Room ${room.id} deleted (empty)`);
    } else {
      io.to(room.id).emit("roomState", this.getRoomState(room));
    }
  }
}

export default new RoomManager();
