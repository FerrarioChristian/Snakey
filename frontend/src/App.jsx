import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Header from "./components/Header";
import HUD from "./components/HUD";
import Canvas from "./components/Canvas";
import Controls from "./components/Controls";
import HowToPlayModal from "./components/HowToPlayModal";
import { init, render, winnerToText } from "./gameEngine";
import { socket } from "./socket";

function App() {
  const [winner, setWinner] = useState("");
  const [status, setStatus] = useState("Connessione al server...");
  const [gameState, setGameState] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [showRules, setShowRules] = useState(false);
  const [, setSocketConnected] = useState(socket.connected);

  useEffect(() => {
    init();

    socket.on("connect", () => {
      setSocketConnected(true);
      setStatus("Connesso. In attesa di un avversario...");
    });

    socket.on("disconnect", () => {
      setSocketConnected(false);
      setCountdown(null);
      setStatus("Disconnesso dal server. Riconnessione in corso...");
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
      const outcome = winnerToText(winnerId);
      setWinner(outcome);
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

  const isPlayer1 = gameState?.player1?.id === socket.id;
  const mySnake = isPlayer1 ? gameState?.player1 : gameState?.player2;
  const oppSnake = isPlayer1 ? gameState?.player2 : gameState?.player1;
  const myScore = Math.max(0, (mySnake?.body?.length || 3) - 3);
  const oppScore = Math.max(0, (oppSnake?.body?.length || 3) - 3);
  const isWaiting = !oppSnake?.id;

  return (
    <MainContainer id="gameScreen">
      <Header onOpenRules={() => setShowRules(true)} />

      <HUD
        gameState={gameState}
        socketId={socket.id}
        statusMessage={status}
        isWaiting={isWaiting}
        countdown={countdown}
      />

      <Canvas
        winner={winner}
        onPlayAgain={handlePlayAgain}
        isReady={isReady}
        myScore={myScore}
        oppScore={oppScore}
        countdown={countdown}
      />

      <Controls />

      {showRules && <HowToPlayModal onClose={() => setShowRules(false)} />}
    </MainContainer>
  );
}

const MainContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 1rem;
  box-sizing: border-box;
  background-color: #0b0f17;
`;

export default App;
