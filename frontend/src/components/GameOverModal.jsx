import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";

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

  let title = "Sconfitta!";
  let subtitle = "Hai colliso con un ostacolo o il serpente avversario.";
  let icon = "💀";
  let themeColor = "#f85149";

  if (isSpectator) {
    if (isDraw) {
      title = "Pareggio!";
      subtitle = "Entrambi i serpenti hanno colliso contemporaneamente.";
      icon = "🤝";
      themeColor = "#d29922";
    } else if (isPlayer1Win) {
      title = "Giocatore 1 Vince!";
      subtitle = "Il serpente blu ha conquistato la vittoria.";
      icon = "🏆";
      themeColor = "#58a6ff";
    } else {
      title = "Giocatore 2 Vince!";
      subtitle = "Il serpente rosso ha conquistato la vittoria.";
      icon = "🏆";
      themeColor = "#f85149";
    }
  } else if (isWin) {
    title = "Vittoria!";
    subtitle = "Ottima giocata, hai vinto il round!";
    icon = "🏆";
    themeColor = "#3fb950";
  } else if (isDraw) {
    title = "Pareggio!";
    subtitle = "Entrambi i serpenti hanno colliso contemporaneamente.";
    icon = "🤝";
    themeColor = "#d29922";
  }

  return (
    <ModalBackdrop>
      <ModalCard>
        <ResultIcon>{icon}</ResultIcon>
        <ResultTitle $themeColor={themeColor}>{title}</ResultTitle>
        <ResultSubtitle>{subtitle}</ResultSubtitle>

        <StatsContainer>
          <StatBox>
            <StatLabel>{isSpectator ? "Giocatore 1" : "Le tue mele"}</StatLabel>
            <StatValue $color="#58a6ff">{myScore}</StatValue>
          </StatBox>
          <StatDivider>vs</StatDivider>
          <StatBox>
            <StatLabel>{isSpectator ? "Giocatore 2" : "Avversario"}</StatLabel>
            <StatValue $color="#f85149">{oppScore}</StatValue>
          </StatBox>
        </StatsContainer>

        {isSpectator ? (
          <SpectatorActions>
            <PlayAgainButton onClick={onOpenRooms}>
              🚪 Cambia Stanza
            </PlayAgainButton>
          </SpectatorActions>
        ) : (
          <PlayAgainButton
            onClick={onPlayAgain}
            disabled={isReady}
          >
            {isReady ? "In attesa dell'avversario... (1/2)" : "Gioca Ancora"}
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
  background: rgba(13, 17, 23, 0.82);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
`;

const ModalCard = styled.div`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 2rem 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 400px;
  width: 90%;
`;

const ResultIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 0.5rem;
`;

const ResultTitle = styled.h2`
  font-family: "Fredoka", cursive;
  font-size: 2rem;
  font-weight: 700;
  color: ${(props) => props.$themeColor};
  margin: 0;
`;

const ResultSubtitle = styled.p`
  font-size: 0.9rem;
  color: #8b949e;
  margin: 0.4rem 0 1.25rem 0;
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
  font-family: "Fredoka", cursive;
  font-size: 1.5rem;
  font-weight: 700;
  color: ${(props) => props.$color};
`;

const StatDivider = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 0.95rem;
  color: #484f58;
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
  font-size: 1rem;
  font-weight: 600;
  padding: 0.75rem 2rem;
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
