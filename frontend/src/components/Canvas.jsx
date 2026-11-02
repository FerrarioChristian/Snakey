import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import GameOverModal from "./GameOverModal";

function Canvas({ winner, onPlayAgain, isReady, myScore, oppScore }) {
  return (
    <ArenaContainer>
      <BezelFrame>
        {winner && (
          <GameOverModal
            result={winner}
            onPlayAgain={onPlayAgain}
            isReady={isReady}
            myScore={myScore}
            oppScore={oppScore}
          />
        )}
        <StyledCanvas id="canvas" />
      </BezelFrame>
    </ArenaContainer>
  );
}

Canvas.propTypes = {
  winner: PropTypes.string,
  onPlayAgain: PropTypes.func.isRequired,
  isReady: PropTypes.bool,
  myScore: PropTypes.number,
  oppScore: PropTypes.number,
};

const ArenaContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;
  max-width: 900px;
  flex: 1;
  min-height: 0;
`;

const BezelFrame = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 3px solid rgba(0, 242, 254, 0.3);
  box-shadow: 0 0 35px rgba(0, 242, 254, 0.18), 0 10px 40px rgba(0, 0, 0, 0.6);
  border-radius: 16px;
  overflow: hidden;
  background-color: #070a14;
  height: 100%;
  max-height: calc(100vh - 280px);
  aspect-ratio: 1 / 1;

  @media (max-width: 768px) {
    max-height: calc(100vh - 340px);
    border-radius: 10px;
  }
`;

const StyledCanvas = styled.canvas`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
`;

export default Canvas;
