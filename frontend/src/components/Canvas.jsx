import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import GameOverModal from "./GameOverModal";

function Canvas({
  winner,
  onPlayAgain,
  onOpenRooms,
  isReady,
  myScore,
  oppScore,
  countdown,
  isSpectator,
}) {
  const showCountdown = countdown !== null && countdown !== undefined;

  return (
    <ArenaContainer>
      <BezelFrame>
        {winner && (
          <GameOverModal
            result={winner}
            onPlayAgain={onPlayAgain}
            onOpenRooms={onOpenRooms}
            isReady={isReady}
            myScore={myScore}
            oppScore={oppScore}
            isSpectator={isSpectator}
          />
        )}

        {showCountdown && (
          <CountdownOverlay>
            <CountdownNumber $isGo={countdown === 0}>
              {countdown === 0 ? "VIA!" : countdown}
            </CountdownNumber>
            <CountdownSubtitle>
              {countdown === 0 ? "Partita avviata!" : "Preparati con le frecce o WASD"}
            </CountdownSubtitle>
          </CountdownOverlay>
        )}

        <StyledCanvas id="canvas" />
      </BezelFrame>
    </ArenaContainer>
  );
}

Canvas.propTypes = {
  winner: PropTypes.string,
  onPlayAgain: PropTypes.func.isRequired,
  onOpenRooms: PropTypes.func,
  isReady: PropTypes.bool,
  myScore: PropTypes.number,
  oppScore: PropTypes.number,
  countdown: PropTypes.number,
  isSpectator: PropTypes.bool,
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
  border: 2px solid #30363d;
  border-radius: 8px;
  overflow: hidden;
  background-color: #0d1117;
  height: 100%;
  max-height: calc(100vh - 280px);
  aspect-ratio: 1 / 1;

  @media (max-width: 768px) {
    max-height: calc(100vh - 340px);
    border-radius: 6px;
  }
`;

const StyledCanvas = styled.canvas`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
`;

const CountdownOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(13, 17, 23, 0.65);
  z-index: 5;
  pointer-events: none;
`;

const CountdownNumber = styled.div`
  font-family: "Fredoka", cursive;
  font-size: 6rem;
  font-weight: 700;
  line-height: 1;
  color: ${(props) => (props.$isGo ? "#3fb950" : "#f0f6fc")};
  letter-spacing: 2px;
`;

const CountdownSubtitle = styled.div`
  font-family: "Outfit", sans-serif;
  font-size: 1rem;
  font-weight: 500;
  color: #8b949e;
  margin-top: 0.5rem;
`;

export default Canvas;
