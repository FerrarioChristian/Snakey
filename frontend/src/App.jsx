import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Header from "./components/Header";
import HUD from "./components/HUD";
import Canvas from "./components/Canvas";
import Controls from "./components/Controls";
import HowToPlayModal from "./components/HowToPlayModal";
import RoomModal from "./components/RoomModal";
import { init, render, winnerToText, setSpectatorMode } from "./gameEngine";
import { socket } from "./socket";

function App() {
  const [winner, setWinner] = useState("");
  const [status, setStatus] = useState("Connessione al server...");
  const [gameState, setGameState] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [showRules, setShowRules] = useState(false);
  const [showRooms, setShowRooms] = useState(false);
  const [, setSocketConnected] = useState(socket.connected);

  // Informazioni sulla stanza corrente
  const [currentRoom, setCurrentRoom] = useState({
    roomId: null,
    role: "player1",
    isSpectator: false,
  });

  const [roomDetails, setRoomDetails] = useState({
    spectatorsCount: 0,
    isPrivate: false,
    status: "waiting",
  });

  useEffect(() => {
    init();

    const joinInitialRoom = () => {
      setSocketConnected(true);
      const urlParams = new URLSearchParams(window.location.search);
      const roomParam = urlParams.get("room");
      socket.emit("joinRoom", { roomId: roomParam || undefined });
    };

    if (socket.connected) {
      joinInitialRoom();
    }

    socket.on("connect", joinInitialRoom);

    socket.on("disconnect", () => {
      setSocketConnected(false);
      setCountdown(null);
      setStatus("Disconnesso dal server. Riconnessione in corso...");
    });

    socket.on("roomJoined", (roomInfo) => {
      setCurrentRoom(roomInfo);
      setSpectatorMode(roomInfo.isSpectator);

      // Aggiorna la barra degli indirizzi senza ricaricare la pagina
      if (roomInfo.roomId) {
        const url = new URL(window.location.href);
        url.searchParams.set("room", roomInfo.roomId);
        window.history.replaceState(null, "", url.toString());
      }
    });

    socket.on("roomState", (details) => {
      setRoomDetails(details);
    });

    socket.on("statusMessage", (msg) => {
      setStatus(msg);
    });

    socket.on("countdown", (val) => {
      setCountdown(val);
      if (val !== null) {
        setWinner("");
        setIsReady(false);
      }
    });

    socket.on("gameStart", () => {
      setIsReady(false);
      setWinner("");
      setCountdown(null);
      setStatus("Partita in corso! Sterza con W A S D o i tasti freccia.");
    });

    socket.on("gameOver", (winnerId) => {
      setGameState((currentState) => {
        const outcome = winnerToText(winnerId, socket.id, currentState);
        setWinner(outcome);
        return currentState;
      });
      setCountdown(null);
      setIsReady(false);
    });

    socket.on("stateUpdate", (incomingState) => {
      setGameState(incomingState);
      render(incomingState);
    });

    socket.on("newGame", () => {
      setWinner("");
      setIsReady(false);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("roomJoined");
      socket.off("roomState");
      socket.off("statusMessage");
      socket.off("countdown");
      socket.off("gameStart");
      socket.off("gameOver");
      socket.off("stateUpdate");
      socket.off("newGame");
    };
  }, []);

  const handlePlayAgain = () => {
    socket.emit("newGame");
    setIsReady(true);
  };

  const handleSelectRoom = ({ roomId, isPrivate }) => {
    setWinner("");
    setCountdown(null);
    setIsReady(false);
    socket.emit("joinRoom", { roomId, isPrivate });
  };

  const isSpectator = Boolean(currentRoom.isSpectator);
  const isPlayer1 = gameState?.player1?.id === socket.id;
  const mySnake = isSpectator ? gameState?.player1 : (isPlayer1 ? gameState?.player1 : gameState?.player2);
  const oppSnake = isSpectator ? gameState?.player2 : (isPlayer1 ? gameState?.player2 : gameState?.player1);

  const myScore = Math.max(0, (mySnake?.body?.length || 3) - 3);
  const oppScore = Math.max(0, (oppSnake?.body?.length || 3) - 3);
  const isWaiting = !oppSnake?.id;

  return (
    <MainContainer id="gameScreen">
      <Header
        currentRoomId={currentRoom.roomId}
        isPrivate={roomDetails.isPrivate}
        isSpectator={isSpectator}
        onOpenRules={() => setShowRules(true)}
        onOpenRooms={() => setShowRooms(true)}
      />

      <HUD
        gameState={gameState}
        socketId={socket.id}
        statusMessage={status}
        isWaiting={isWaiting}
        countdown={countdown}
        isSpectator={isSpectator}
        spectatorsCount={roomDetails.spectatorsCount}
      />

      <Canvas
        winner={winner}
        onPlayAgain={handlePlayAgain}
        onOpenRooms={() => setShowRooms(true)}
        isReady={isReady}
        myScore={myScore}
        oppScore={oppScore}
        countdown={countdown}
        isSpectator={isSpectator}
      />

      <Controls isSpectator={isSpectator} />

      {showRules && <HowToPlayModal onClose={() => setShowRules(false)} />}

      {showRooms && (
        <RoomModal
          currentRoomId={currentRoom.roomId}
          onClose={() => setShowRooms(false)}
          onSelectRoom={handleSelectRoom}
        />
      )}
    </MainContainer>
  );
}

const MainContainer = styled.div`
  height: 100vh;
  height: 100dvh;
  max-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 0.75rem 0.5rem 0.75rem;
  box-sizing: border-box;
  background-color: #0b0f17;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 600px) {
    padding: 0 0.4rem 0.25rem 0.4rem;
  }
`;

export default App;
