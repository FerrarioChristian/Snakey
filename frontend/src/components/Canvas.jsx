import React, { useRef } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import GameOverModal from "./GameOverModal";
import { sendMove } from "../gameEngine";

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
  const touchStartRef = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e) => {
    if (isSpectator) return;
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (isSpectator) return;
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (Math.max(absDx, absDy) < 22) return;

    if (absDx > absDy) {
      sendMove(dx > 0 ? "ArrowRight" : "ArrowLeft");
    } else {
      sendMove(dy > 0 ? "ArrowDown" : "ArrowUp");
    }
  };

  return (
    <ArenaContainer
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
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
              {countdown === 0 ? "Partita avviata!" : "Controlli: D-Pad, touch o frecce"}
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
  flex: 1 1 0%;
  min-height: 0;
  min-width: 0;
  touch-action: none;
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
  max-width: 100%;
  aspect-ratio: 1 / 1;

  @media (max-width: 768px) {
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
  font-size: 5rem;
  font-weight: 700;
  line-height: 1;
  color: ${(props) => (props.$isGo ? "#3fb950" : "#f0f6fc")};
  letter-spacing: 2px;

  @media (max-width: 600px) {
    font-size: 3.25rem;
  }
`;

const CountdownSubtitle = styled.div`
  font-family: "Outfit", sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  color: #8b949e;
  margin-top: 0.5rem;

  @media (max-width: 600px) {
    font-size: 0.75rem;
    margin-top: 0.25rem;
  }
`;

export default Canvas;
