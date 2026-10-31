import React from "react";
import styled, { keyframes } from "styled-components";
import PropTypes from "prop-types";

function GameOverModal({ result, onPlayAgain, isReady, myScore, oppScore }) {
  const isWin = result === "win" || result === "You Win";
  const isDraw = result === "draw" || result === "Draw";

  let title = "SCONFITTA!";
  let subtitle = "Il tuo serpente è andato a sbattere!";
  let icon = "💀";
  let themeColor = "#FF4757";

  if (isWin) {
    title = "VITTORIA!";
    subtitle = "Grande mossa! Hai dominato l'arena!";
    icon = "🏆";
    themeColor = "#2ED573";
  } else if (isDraw) {
    title = "PAREGGIO!";
    subtitle = "Entrambi i serpenti sono collisi insieme!";
    icon = "🤝";
    themeColor = "#FFA502";
  }

  return (
    <ModalBackdrop>
      <ModalCard $themeColor={themeColor}>
        <ResultIcon>{icon}</ResultIcon>
        <ResultTitle $themeColor={themeColor}>{title}</ResultTitle>
        <ResultSubtitle>{subtitle}</ResultSubtitle>

        <StatsContainer>
          <StatBox>
            <StatLabel>Le tue mele</StatLabel>
            <StatValue $color="#00F2FE">{myScore}</StatValue>
          </StatBox>
          <StatDivider>vs</StatDivider>
          <StatBox>
            <StatLabel>Avversario</StatLabel>
            <StatValue $color="#FF4B2B">{oppScore}</StatValue>
          </StatBox>
        </StatsContainer>

        <PlayAgainButton
          onClick={onPlayAgain}
          disabled={isReady}
          $themeColor={themeColor}
        >
          {isReady ? "In attesa dell'avversario... (1/2)" : "Rivincita ⚡"}
        </PlayAgainButton>
      </ModalCard>
    </ModalBackdrop>
  );
}

GameOverModal.propTypes = {
  result: PropTypes.string.isRequired,
  onPlayAgain: PropTypes.func.isRequired,
  isReady: PropTypes.bool,
  myScore: PropTypes.number,
  oppScore: PropTypes.number,
};

const popIn = keyframes`
  0% { transform: scale(0.85); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
`;

const ModalBackdrop = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(4, 7, 20, 0.82);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  border-radius: 12px;
`;

const ModalCard = styled.div`
  background: linear-gradient(145deg, #12182e 0%, #0c1020 100%);
  border: 2px solid ${(props) => props.$themeColor};
  box-shadow: 0 0 30px ${(props) => `${props.$themeColor}40`};
  border-radius: 20px;
  padding: 2.2rem 2.8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 420px;
  width: 90%;
  animation: ${popIn} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
`;

const ResultIcon = styled.div`
  font-size: 3.8rem;
  margin-bottom: 0.5rem;
`;

const ResultTitle = styled.h2`
  font-family: "Fredoka", cursive;
  font-size: 2.2rem;
  font-weight: 700;
  color: ${(props) => props.$themeColor};
  margin: 0;
  letter-spacing: 1px;
  text-shadow: 0 0 16px ${(props) => `${props.$themeColor}60`};
`;

const ResultSubtitle = styled.p`
  font-size: 0.95rem;
  color: #a4b0be;
  margin: 0.5rem 0 1.4rem 0;
`;

const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.8rem 1rem;
  margin-bottom: 1.6rem;
`;

const StatBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const StatLabel = styled.span`
  font-size: 0.75rem;
  color: #747d8c;
  text-transform: uppercase;
`;

const StatValue = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 1.6rem;
  font-weight: 700;
  color: ${(props) => props.$color};
`;

const StatDivider = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 1rem;
  color: #57606f;
`;

const PlayAgainButton = styled.button`
  background: ${(props) => props.$themeColor};
  color: #ffffff;
  border: none;
  font-family: "Fredoka", cursive;
  font-size: 1.2rem;
  font-weight: 600;
  padding: 0.85rem 2.2rem;
  border-radius: 12px;
  cursor: pointer;
  letter-spacing: 0.5px;
  box-shadow: 0 6px 20px ${(props) => `${props.$themeColor}50`};
  transition: all 0.2s ease-in-out;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px ${(props) => `${props.$themeColor}70`};
    filter: brightness(1.1);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    background: #57606f;
    box-shadow: none;
  }
`;

export default GameOverModal;
