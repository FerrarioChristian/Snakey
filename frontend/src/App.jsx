import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Canvas from "./components/Canvas";
import { init, render, winnerToText } from "./gameEngine";
import { socket } from "./socket";
import Title from "./components/Title";

function App() {
  const [winner, setWinner] = useState("");
  const [status, setStatus] = useState("Connessione al server in corso...");

  useEffect(() => {
    init();

    socket.on("connect", () => {
      console.log("Connected as player " + socket.id);
      setStatus("Connesso. In attesa di un avversario...");
    });

    socket.on("disconnect", () => {
      setStatus("Disconnesso dal server. Riconnessione in corso...");
    });

    socket.on("statusMessage", (msg) => {
      setStatus(msg);
    });

    socket.on("gameStart", () => {
      setStatus("Partita in corso! Tu sei il serpente blu (usa le frecce della tastiera)");
    });

    socket.on("gameOver", (winnerId) => {
      setWinner(winnerToText(winnerId));
      setStatus("");
    });

    socket.on("stateUpdate", (gameState) => {
      render(gameState);
    });

    socket.on("newGame", () => {
      setWinner("");
      setStatus("Partita in corso! Usa le frecce della tastiera.");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("statusMessage");
      socket.off("gameStart");
      socket.off("gameOver");
      socket.off("stateUpdate");
      socket.off("newGame");
    };
  }, []);

  return (
    <MainContainer id="gameScreen">
      <Title />
      {status && <StatusBar>{status}</StatusBar>}
      <Canvas winner={winner} setWinner={setWinner} />
    </MainContainer>
  );
}

const MainContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StatusBar = styled.div`
  font-family: "Fredoka One", cursive;
  font-size: 1.15rem;
  color: #2c1867;
  background: rgba(255, 255, 255, 0.45);
  border: 2px solid #2c1867;
  border-radius: 8px;
  padding: 0.4rem 1.2rem;
  margin-bottom: 8px;
  text-align: center;
  max-width: 900px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`;

export default App;
