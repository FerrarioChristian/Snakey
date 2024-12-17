import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { socket } from "../socket";

function Canvas({ winner, setWinner }) {

  const newGameOnClick = () => {
    socket.emit("newGame");
    setWinner("");
  };

  return (
    <GameContainer>
      <WinnerTextDiv>
        {winner}
        {winner ? (
          <StyledButton onClick={newGameOnClick}>Play Again</StyledButton>
        ) : null}
      </WinnerTextDiv>
      <CanvasContainer>
        <StyledCanvas id="canvas" />
      </CanvasContainer>
    </GameContainer>
  );
}

Canvas.propTypes = {
  winner: PropTypes.string,
  setWinner: PropTypes.func,
};


const GameContainer = styled.div`
  display: flex;
  overflow: hidden;
  position: relative;
  margin-bottom: 8px;
  flex: 1;
`;

const CanvasContainer = styled.div`
  display: flex;
  justify-content: center;
  height: 100%;
  width: 100%;
`;

const StyledCanvas = styled.canvas`
  height: 100%;
  max-width: 100%;
  min-height: 0;
  min-width: 0;
  margin: 0 auto;
  border: 5px solid #ead2ac;
  z-index: 1;
`;

const WinnerTextDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #ead2ac;
  font-size: 4rem;
  text-align: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  margin: 0;
  font-family: "Fredoka One", cursive;
`;

const StyledButton = styled.button`
  background-color: #ead2ac;
  color: #333;
  font-size: 1.5rem;
  border: none;
  border-radius: 5px;
  padding: 1rem 2rem;
  margin: 0.5rem;
  cursor: pointer;
  &:hover {
    background-color: #333;
    color: #ead2ac;
  }
`;

export default Canvas;
