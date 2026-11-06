import { describe, it, expect, beforeEach, vi } from "vitest";
import { RoomManager, generateRoomCode, sanitizeRoomId } from "../../game/roomManager.js";

describe("RoomManager", () => {
  let rm;
  let mockIo;

  beforeEach(() => {
    rm = new RoomManager();
    mockIo = {
      to: vi.fn().mockReturnValue({
        emit: vi.fn(),
      }),
      emit: vi.fn(),
    };
  });

  describe("Utility functions", () => {
    it("generateRoomCode restituisce una stringa di 6 caratteri alfanumerici", () => {
      const code = generateRoomCode();
      expect(code).toHaveLength(6);
      expect(code).toMatch(/^[A-Z0-9]+$/);
    });

    it("sanitizeRoomId pulisce spazi, caratteri speciali e limita a 16 caratteri", () => {
      expect(sanitizeRoomId("  room-123!@# ")).toBe("ROOM-123");
      expect(sanitizeRoomId("a".repeat(25))).toBe("A".repeat(16));
      expect(sanitizeRoomId(null)).toBe("");
    });
  });

  describe("Gestione creazione e unione alle stanze", () => {
    it("crea e unisce il primo giocatore come player1", () => {
      const mockSocket = {
        id: "socket-1",
        join: vi.fn(),
        leave: vi.fn(),
        emit: vi.fn(),
      };

      rm.joinRoom(mockSocket, mockIo, "TEST01", false);

      const room = rm.rooms.get("TEST01");
      expect(room).toBeDefined();
      expect(room.player1.id).toBe("socket-1");
      expect(room.player2).toBeNull();
      expect(rm.socketToRoom.get("socket-1")).toBe("TEST01");

      expect(mockSocket.emit).toHaveBeenCalledWith("roomJoined", expect.objectContaining({
        roomId: "TEST01",
        role: "player1",
        isSpectator: false,
      }));
    });

    it("unisce il secondo giocatore come player2 e avvia il countdown", () => {
      const socket1 = { id: "s1", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };
      const socket2 = { id: "s2", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };

      rm.joinRoom(socket1, mockIo, "TEST02");
      rm.joinRoom(socket2, mockIo, "TEST02");

      const room = rm.rooms.get("TEST02");
      expect(room.player1.id).toBe("s1");
      expect(room.player2.id).toBe("s2");
      expect(room.isCountingDown).toBe(true);

      expect(socket2.emit).toHaveBeenCalledWith("roomJoined", expect.objectContaining({
        roomId: "TEST02",
        role: "player2",
        isSpectator: false,
      }));

      // Pulisci il timer del countdown
      if (room.countdownInterval) {
        clearInterval(room.countdownInterval);
      }
    });

    it("unisce un terzo giocatore come spettatore", () => {
      const socket1 = { id: "s1", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };
      const socket2 = { id: "s2", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };
      const socket3 = { id: "s3", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };

      rm.joinRoom(socket1, mockIo, "TEST03");
      rm.joinRoom(socket2, mockIo, "TEST03");
      rm.joinRoom(socket3, mockIo, "TEST03");

      const room = rm.rooms.get("TEST03");
      expect(room.spectators.has("s3")).toBe(true);
      expect(socket3.emit).toHaveBeenCalledWith("roomJoined", expect.objectContaining({
        roomId: "TEST03",
        role: "spectator",
        isSpectator: true,
      }));

      if (room.countdownInterval) {
        clearInterval(room.countdownInterval);
      }
    });
  });

  describe("Disconnessione ed eliminazione stanze vuote", () => {
    it("rimuove la stanza se tutti i partecipanti escono", () => {
      const socket = { id: "s1", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };

      rm.joinRoom(socket, mockIo, "TEMP01");
      expect(rm.rooms.has("TEMP01")).toBe(true);

      rm.leaveRoom(socket, mockIo);
      expect(rm.rooms.has("TEMP01")).toBe(false);
      expect(rm.socketToRoom.has("s1")).toBe(false);
    });

    it("mantiene la stanza e promuove il giocatore rimasto a player1 se l'avversario esce", () => {
      const socket1 = { id: "s1", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };
      const socket2 = { id: "s2", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };

      rm.joinRoom(socket1, mockIo, "DUAL01");
      rm.joinRoom(socket2, mockIo, "DUAL01");

      const room = rm.rooms.get("DUAL01");
      if (room.countdownInterval) clearInterval(room.countdownInterval);

      // s1 abbandona la stanza
      rm.leaveRoom(socket1, mockIo);

      expect(rm.rooms.has("DUAL01")).toBe(true);
      expect(room.player1.id).toBe("s2");
      expect(room.player2).toBeNull();
    });
  });

  describe("Filtro stanze pubbliche", () => {
    it("elenca solo le stanze pubbliche e non quelle private", () => {
      const s1 = { id: "s1", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };
      const s2 = { id: "s2", join: vi.fn(), leave: vi.fn(), emit: vi.fn() };

      rm.joinRoom(s1, mockIo, "PUB01", false);
      rm.joinRoom(s2, mockIo, "PRIV01", true);

      const publicRooms = rm.getPublicRooms();
      expect(publicRooms.some((r) => r.id === "PUB01")).toBe(true);
      expect(publicRooms.some((r) => r.id === "PRIV01")).toBe(false);
    });
  });
});
