import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { TrophyIcon, SkullIcon, EqualIcon } from "./Icons";

function GameOverModal({ result, onPlayAgain, isReady, myScore, oppScore }) {
  const isWin = result === "win" || result === "You Win";
  const isDraw = result === "draw" || result === "Draw";

  let title = "Sconfitta";
  let subtitle = "Collisione con un ostacolo o l'avversario.";
  let themeColor = "#f85149";
  let IconComponent = SkullIcon;

  if (isWin) {
    title = "Vittoria";
    subtitle = "Hai conquistato l'arena!";
    themeColor = "#3fb950";
    IconComponent = TrophyIcon;
  } else if (isDraw) {
    title = "Pareggio";
    subtitle = "Collisione simultanea tra i due serpenti.";
    themeColor = "#d29922";
    IconComponent = EqualIcon;
  }

  return (
    <ModalBackdrop>
      <ModalCard>
        <IconBadge $color={themeColor}>
          <IconComponent size={28} color={themeColor} />
        </IconBadge>

        <ResultTitle $themeColor={themeColor}>{title}</ResultTitle>
        <ResultSubtitle>{subtitle}</ResultSubtitle>

        <StatsContainer>
          <StatBox>
            <StatLabel>Le tue mele</StatLabel>
            <StatValue $color="#3b82f6">{myScore}</StatValue>
          </StatBox>
          <StatDivider>vs</StatDivider>
          <StatBox>
            <StatLabel>Avversario</StatLabel>
            <StatValue $color="#ef4444">{oppScore}</StatValue>
          </StatBox>
        </StatsContainer>

        <PlayAgainButton
          onClick={onPlayAgain}
          disabled={isReady}
        >
          {isReady ? "In attesa dell'avversario (1/2)..." : "Gioca Ancora"}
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

const ModalBackdrop = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(13, 17, 23, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
`;

const ModalCard = styled.div`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 2rem 2.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 380px;
  width: 90%;
`;

const IconBadge = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 10px;
  background: #0d1117;
  border: 1px solid ${(props) => `${props.$color}40`};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.85rem;
`;

const ResultTitle = styled.h2`
  font-family: "Fredoka", sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  color: ${(props) => props.$themeColor};
  margin: 0;
`;

const ResultSubtitle = styled.p`
  font-size: 0.875rem;
  color: #8b949e;
  margin: 0.35rem 0 1.25rem 0;
  line-height: 1.4;
`;

const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 100%;
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
`;

const StatBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

const StatLabel = styled.span`
  font-size: 0.75rem;
  color: #8b949e;
  text-transform: uppercase;
  font-weight: 500;
`;

const StatValue = styled.span`
  font-family: "Fredoka", sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: ${(props) => props.$color};
`;

const StatDivider = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: #484f58;
`;

const PlayAgainButton = styled.button`
  background: #238636;
  color: #ffffff;
  border: 1px solid rgba(240, 246, 252, 0.1);
  font-family: "Outfit", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.65rem 1.75rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease-in-out;

  &:hover:not(:disabled) {
    background: #2ea043;
  }

  &:active:not(:disabled) {
    background: #238636;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: #30363d;
  }
`;

export default GameOverModal;
