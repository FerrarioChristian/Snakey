/**
 * @module index
 * @file index.js
 * @description Punto di ingresso del backend per Snakey.
 * Inizializza Socket.IO e delega la gestione del multiplayer al RoomManager.
 */

import io from "./helpers/connection.js";
import roomManager from "./game/roomManager.js";

/**
 * Gestisce la connessione di un client Socket.IO.
 * @param {Object} socket - Istanza socket del client connesso.
 */
const connected = (socket) => {
  console.log(`[Socket] Connesso client: ${socket.id}`);

  // Timer di fallback per compatibilità automatica
  const autoJoinTimer = setTimeout(() => {
    if (!roomManager.socketToRoom.has(socket.id)) {
      roomManager.joinRoom(socket, io);
    }
  }, 800);

  /**
   * Richiesta di ingresso o creazione stanza.
   */
  socket.on("joinRoom", (payload = {}) => {
    clearTimeout(autoJoinTimer);
    const { roomId, isPrivate } = typeof payload === "string" ? { roomId: payload } : payload;
    roomManager.joinRoom(socket, io, roomId, Boolean(isPrivate));
  });

  /**
   * Richiesta di uscita dalla stanza corrente.
   */
  socket.on("leaveRoom", () => {
    roomManager.leaveRoom(socket, io);
  });

  /**
   * Richiesta elenco delle stanze pubbliche attive.
   */
  socket.on("getPublicRooms", () => {
    socket.emit("publicRoomsList", roomManager.getPublicRooms());
  });

  /**
   * Movimento del serpente inviato dal client.
   */
  socket.on("playerMoved", (direction) => {
    roomManager.handlePlayerMove(socket, direction);
  });

  /**
   * Richiesta di rivincita / nuova partita nella stanza.
   */
  socket.on("newGame", () => {
    roomManager.handleNewGame(socket, io);
  });

  /**
   * Disconnessione del client.
   */
  socket.on("disconnect", () => {
    clearTimeout(autoJoinTimer);
    console.log(`[Socket] Disconnesso client: ${socket.id}`);
    roomManager.leaveRoom(socket, io);
  });
};

// Assegna il gestore degli eventi di connessione
io.on("connection", connected);
