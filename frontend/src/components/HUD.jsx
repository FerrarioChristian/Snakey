import React from "react";
import styled, { keyframes } from "styled-components";
import PropTypes from "prop-types";

function HUD({ gameState, socketId, statusMessage, isWaiting }) {
  const isPlayer1 = gameState?.player1?.id === socketId;
  const mySnake = isPlayer1 ? gameState?.player1 : gameState?.player2;
  const oppSnake = isPlayer1 ? gameState?.player2 : gameState?.player1;

  const myLen = mySnake?.body?.length || 3;
  const oppLen = oppSnake?.body?.length || 3;
  const myScore = Math.max(0, myLen - 3);
  const oppScore = Math.max(0, oppLen - 3);

  const oppConnected = Boolean(oppSnake?.id);

  return (
    <HUDWrapper>
      {/* Scheda Giocatore Locale */}
      <PlayerCard $isLocal={true}>
        <PlayerHeader>
          <StatusDot $color="#00F2FE" $active={true} />
          <PlayerInfo>
            <PlayerName>TU</PlayerName>
            <PlayerBadge $color="#00F2FE">Serpente Blu</PlayerBadge>
          </PlayerInfo>
        </PlayerHeader>
        <ScoreRow>
          <ScoreItem>
            <ScoreLabel>Mele</ScoreLabel>
            <ScoreValue $color="#00F2FE">{myScore}</ScoreValue>
          </ScoreItem>
          <ScoreDivider />
          <ScoreItem>
            <ScoreLabel>Lunghezza</ScoreLabel>
            <ScoreValue $color="#FFFFFF">{myLen}</ScoreValue>
          </ScoreItem>
        </ScoreRow>
      </PlayerCard>

      {/* Sezione Centrale di Stato */}
      <CenterSection>
        <VSBadge>VS</VSBadge>
        <StatusPill $isWaiting={isWaiting}>
          <PulsingDot $isWaiting={isWaiting} />
          <StatusText>{statusMessage || (isWaiting ? "In attesa del Giocatore 2..." : "Partita in corso")}</StatusText>
        </StatusPill>
      </CenterSection>

      {/* Scheda Avversario */}
      <PlayerCard $isLocal={false}>
        <PlayerHeader style={{ justifyContent: "flex-end" }}>
          <PlayerInfo style={{ textAlign: "right" }}>
            <PlayerName>AVVERSARIO</PlayerName>
            <PlayerBadge $color="#FF4B2B">
              {oppConnected ? "Serpente Rosso" : "In attesa..."}
            </PlayerBadge>
          </PlayerInfo>
          <StatusDot $color="#FF4B2B" $active={oppConnected} />
        </PlayerHeader>
        <ScoreRow style={{ justifyContent: "flex-end" }}>
          <ScoreItem>
            <ScoreLabel>Lunghezza</ScoreLabel>
            <ScoreValue $color="#FFFFFF">{oppConnected ? oppLen : "-"}</ScoreValue>
          </ScoreItem>
          <ScoreDivider />
          <ScoreItem>
            <ScoreLabel>Mele</ScoreLabel>
            <ScoreValue $color="#FF4B2B">{oppConnected ? oppScore : "-"}</ScoreValue>
          </ScoreItem>
        </ScoreRow>
      </PlayerCard>
    </HUDWrapper>
  );
}

HUD.propTypes = {
  gameState: PropTypes.object,
  socketId: PropTypes.string,
  statusMessage: PropTypes.string,
  isWaiting: PropTypes.bool,
};

const pulse = keyframes`
  0% { transform: scale(0.95); opacity: 0.7; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.7; }
`;

const HUDWrapper = styled.div`
  width: 100%;
  max-width: 900px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.75rem;
  background: rgba(14, 18, 36, 0.75);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  padding: 0.65rem 1rem;
  margin-bottom: 0.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
    padding: 0.6rem;
  }
`;

const PlayerCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const PlayerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatusDot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${(props) => (props.$active ? props.$color : "#555")};
  box-shadow: ${(props) =>
    props.$active ? `0 0 10px ${props.$color}` : "none"};
  flex-shrink: 0;
`;

const PlayerInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const PlayerName = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 1rem;
  font-weight: 600;
  color: #f1f2f6;
  letter-spacing: 0.5px;
`;

const PlayerBadge = styled.span`
  font-size: 0.7rem;
  font-weight: 500;
  color: ${(props) => props.$color};
  opacity: 0.9;
`;

const ScoreRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
`;

const ScoreItem = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.3rem;
`;

const ScoreLabel = styled.span`
  font-size: 0.75rem;
  color: #a4b0be;
  text-transform: uppercase;
`;

const ScoreValue = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 1.15rem;
  font-weight: 700;
  color: ${(props) => props.$color};
`;

const ScoreDivider = styled.span`
  width: 1px;
  height: 12px;
  background: rgba(255, 255, 255, 0.15);
`;

const CenterSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 0 0.5rem;
`;

const VSBadge = styled.div`
  font-family: "Fredoka", cursive;
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffd32a;
  letter-spacing: 1px;
  text-shadow: 0 0 12px rgba(255, 211, 42, 0.5);
`;

const StatusPill = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: ${(props) =>
    props.$isWaiting
      ? "rgba(255, 177, 66, 0.15)"
      : "rgba(46, 213, 115, 0.15)"};
  border: 1px solid
    ${(props) =>
      props.$isWaiting
        ? "rgba(255, 177, 66, 0.4)"
        : "rgba(46, 213, 115, 0.4)"};
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  white-space: nowrap;
`;

const PulsingDot = styled.div`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: ${(props) => (props.$isWaiting ? "#ffb142" : "#2ed573")};
  box-shadow: 0 0 8px ${(props) => (props.$isWaiting ? "#ffb142" : "#2ed573")};
  animation: ${pulse} 1.5s infinite ease-in-out;
`;

const StatusText = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: #f1f2f6;
`;

export default HUD;
