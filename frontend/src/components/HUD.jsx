import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { EyeIcon } from "./Icons";

function HUD({
  gameState,
  socketId,
  statusMessage,
  isWaiting,
  countdown,
  isSpectator,
  spectatorsCount,
}) {
  const isPlayer1 = gameState?.player1?.id === socketId;
  const mySnake = isPlayer1 ? gameState?.player1 : gameState?.player2;
  const oppSnake = isPlayer1 ? gameState?.player2 : gameState?.player1;

  // In modalità spettatore, mostriamo sempre Player 1 a sinistra e Player 2 a destra
  const leftSnake = isSpectator ? gameState?.player1 : mySnake;
  const rightSnake = isSpectator ? gameState?.player2 : oppSnake;

  const leftLen = leftSnake?.body?.length || 3;
  const rightLen = rightSnake?.body?.length || 3;
  const leftScore = Math.max(0, leftLen - 3);
  const rightScore = Math.max(0, rightLen - 3);

  const rightConnected = Boolean(rightSnake?.id);

  let statusType = "active";
  if (isWaiting) {
    statusType = "waiting";
  } else if (countdown !== null && countdown !== undefined) {
    statusType = "countdown";
  }

  return (
    <HUDWrapper>
      {/* Scheda Sinistra (TU o PLAYER 1 per spettatori) */}
      <PlayerCard>
        <PlayerHeader>
          <StatusDot $color="#2563eb" $active={true} />
          <PlayerInfo>
            <PlayerName>{isSpectator ? "GIOCATORE 1" : "TU"}</PlayerName>
            <PlayerBadge $color="#3b82f6">Serpente Blu</PlayerBadge>
          </PlayerInfo>
        </PlayerHeader>
        <ScoreRow>
          <ScoreItem>
            <ScoreLabel>Mele</ScoreLabel>
            <ScoreValue $color="#3b82f6">{leftScore}</ScoreValue>
          </ScoreItem>
          <ScoreDivider />
          <ScoreItem>
            <ScoreLabel>Lunghezza</ScoreLabel>
            <ScoreValue $color="#f0f6fc">{leftLen}</ScoreValue>
          </ScoreItem>
        </ScoreRow>
      </PlayerCard>

      {/* Sezione Centrale di Stato */}
      <CenterSection>
        <CenterHeaderRow>
          <VSBadge>VS</VSBadge>
          {isSpectator && <SpectatorPill>Spettatore</SpectatorPill>}
          {spectatorsCount > 0 && !isSpectator && (
            <SpectatorPill title="Utenti che stanno guardando questa partita">
              <EyeIcon size={12} color="#bc8cff" />
              <span>{spectatorsCount}</span>
            </SpectatorPill>
          )}
        </CenterHeaderRow>
        <StatusPill $type={statusType}>
          <StatusDotSmall $type={statusType} />
          <StatusText>
            {statusMessage || (isWaiting ? "In attesa del Giocatore 2..." : "Partita in corso")}
          </StatusText>
        </StatusPill>
      </CenterSection>

      {/* Scheda Destra (AVVERSARIO o PLAYER 2 per spettatori) */}
      <PlayerCard>
        <PlayerHeader style={{ justifyContent: "flex-end" }}>
          <PlayerInfo style={{ textAlign: "right" }}>
            <PlayerName>{isSpectator ? "GIOCATORE 2" : "AVVERSARIO"}</PlayerName>
            <PlayerBadge $color="#ef4444">
              {rightConnected ? "Serpente Rosso" : "In attesa..."}
            </PlayerBadge>
          </PlayerInfo>
          <StatusDot $color="#ef4444" $active={rightConnected} />
        </PlayerHeader>
        <ScoreRow style={{ justifyContent: "flex-end" }}>
          <ScoreItem>
            <ScoreLabel>Lunghezza</ScoreLabel>
            <ScoreValue $color="#f0f6fc">{rightConnected ? rightLen : "-"}</ScoreValue>
          </ScoreItem>
          <ScoreDivider />
          <ScoreItem>
            <ScoreLabel>Mele</ScoreLabel>
            <ScoreValue $color="#ef4444">{rightConnected ? rightScore : "-"}</ScoreValue>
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
  countdown: PropTypes.number,
  isSpectator: PropTypes.bool,
  spectatorsCount: PropTypes.number,
};

const HUDWrapper = styled.div`
  width: 100%;
  max-width: 900px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.75rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 0.65rem 1rem;
  margin-bottom: 0.65rem;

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
  background-color: ${(props) => (props.$active ? props.$color : "#484f58")};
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
  color: #f0f6fc;
  letter-spacing: 0.5px;
`;

const PlayerBadge = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${(props) => props.$color};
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
  color: #8b949e;
  text-transform: uppercase;
  font-weight: 500;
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
  background: #30363d;
`;

const CenterSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 0 0.5rem;
`;

const CenterHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const VSBadge = styled.div`
  font-family: "Fredoka", cursive;
  font-size: 1.1rem;
  font-weight: 700;
  color: #8b949e;
  letter-spacing: 1px;
`;

const SpectatorPill = styled.span`
  background: #211c38;
  border: 1px solid #52378a;
  color: #bc8cff;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.1rem 0.45rem;
  border-radius: 4px;
`;

const StatusPill = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: ${(props) => {
    if (props.$type === "waiting") return "#261c10";
    if (props.$type === "countdown") return "#211c38";
    return "#112217";
  }};
  border: 1px solid ${(props) => {
    if (props.$type === "waiting") return "#5e3a0c";
    if (props.$type === "countdown") return "#52378a";
    return "#238636";
  }};
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  white-space: nowrap;
`;

const StatusDotSmall = styled.div`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: ${(props) => {
    if (props.$type === "waiting") return "#d29922";
    if (props.$type === "countdown") return "#bc8cff";
    return "#3fb950";
  }};
`;

const StatusText = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  color: #e6edf3;
`;

export default HUD;
