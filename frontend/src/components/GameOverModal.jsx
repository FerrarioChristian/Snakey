import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { TrophyIcon, SkullIcon, EqualIcon, DoorIcon } from "./Icons";

function GameOverModal({
  result,
  onPlayAgain,
  onOpenRooms,
  isReady,
  myScore,
  oppScore,
  isSpectator,
}) {
  const isWin = result === "win";
  const isDraw = result === "draw";
  const isPlayer1Win = result === "player1_win";

  let title = "Sconfitta";
  let subtitle = "Collisione con un ostacolo o l'avversario.";
  let themeColor = "#f85149";
  let IconComponent = SkullIcon;

  if (isSpectator) {
    if (isDraw) {
      title = "Pareggio";
      subtitle = "Collisione simultanea tra i due serpenti.";
      themeColor = "#d29922";
      IconComponent = EqualIcon;
    } else if (isPlayer1Win) {
      title = "Giocatore 1 Vince";
      subtitle = "Il serpente blu ha conquistato la vittoria.";
      themeColor = "#3b82f6";
      IconComponent = TrophyIcon;
    } else {
      title = "Giocatore 2 Vince";
      subtitle = "Il serpente rosso ha conquistato la vittoria.";
      themeColor = "#ef4444";
      IconComponent = TrophyIcon;
    }
  } else if (isWin) {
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
            <StatLabel>{isSpectator ? "Giocatore 1" : "Le tue mele"}</StatLabel>
            <StatValue $color="#3b82f6">{myScore}</StatValue>
          </StatBox>
          <StatDivider>vs</StatDivider>
          <StatBox>
            <StatLabel>{isSpectator ? "Giocatore 2" : "Avversario"}</StatLabel>
            <StatValue $color="#ef4444">{oppScore}</StatValue>
          </StatBox>
        </StatsContainer>

        {isSpectator ? (
          <SpectatorActions>
            <SecondaryButton onClick={onOpenRooms}>
              <DoorIcon size={14} />
              <span>Cambia Stanza</span>
            </SecondaryButton>
          </SpectatorActions>
        ) : (
          <PlayAgainButton
            onClick={onPlayAgain}
            disabled={isReady}
          >
            {isReady ? "In attesa dell'avversario (1/2)..." : "Gioca Ancora"}
          </PlayAgainButton>
        )}
      </ModalCard>
    </ModalBackdrop>
  );
}

GameOverModal.propTypes = {
  result: PropTypes.string.isRequired,
  onPlayAgain: PropTypes.func.isRequired,
  onOpenRooms: PropTypes.func,
  isReady: PropTypes.bool,
  myScore: PropTypes.number,
  oppScore: PropTypes.number,
  isSpectator: PropTypes.bool,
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
  padding: 1.5rem 1.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 340px;
  width: 90%;

  @media (max-width: 600px) {
    padding: 0.85rem 1rem;
    max-width: 270px;
    border-radius: 10px;
  }
`;

const IconBadge = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: #0d1117;
  border: 1px solid ${(props) => `${props.$color}40`};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.65rem;

  @media (max-width: 600px) {
    width: 38px;
    height: 38px;
    margin-bottom: 0.35rem;
  }
`;

const ResultTitle = styled.h2`
  font-family: "Fredoka", sans-serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: ${(props) => props.$themeColor};
  margin: 0;

  @media (max-width: 600px) {
    font-size: 1.25rem;
  }
`;

const ResultSubtitle = styled.p`
  font-size: 0.85rem;
  color: #8b949e;
  margin: 0.25rem 0 1rem 0;
  line-height: 1.35;

  @media (max-width: 600px) {
    font-size: 0.72rem;
    margin: 0.15rem 0 0.5rem 0;
  }
`;

const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 100%;
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 0.65rem 0.85rem;
  margin-bottom: 1.25rem;

  @media (max-width: 600px) {
    padding: 0.4rem 0.6rem;
    margin-bottom: 0.75rem;
  }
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

  @media (max-width: 600px) {
    font-size: 0.65rem;
  }
`;

const StatValue = styled.span`
  font-family: "Fredoka", sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: ${(props) => props.$color};

  @media (max-width: 600px) {
    font-size: 1.1rem;
  }
`;

const StatDivider = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: #484f58;

  @media (max-width: 600px) {
    font-size: 0.75rem;
  }
`;

const SpectatorActions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const PlayAgainButton = styled.button`
  background: #238636;
  color: #ffffff;
  border: 1px solid rgba(240, 246, 252, 0.1);
  font-family: "Outfit", sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  padding: 0.55rem 1.5rem;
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

  @media (max-width: 600px) {
    font-size: 0.8rem;
    padding: 0.45rem 1rem;
    width: 100%;
  }
`;

const SecondaryButton = styled.button`
  background: #21262d;
  color: #c9d1d9;
  border: 1px solid #30363d;
  font-family: "Outfit", sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.55rem 1.25rem;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.15s ease-in-out;

  &:hover {
    background: #30363d;
    color: #ffffff;
    border-color: #8b949e;
  }

  @media (max-width: 600px) {
    font-size: 0.78rem;
    padding: 0.45rem 0.85rem;
  }
`;

export default GameOverModal;
