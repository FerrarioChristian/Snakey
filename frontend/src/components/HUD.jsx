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
            <PlayerNameRow>
              <PlayerName>{isSpectator ? "P1" : "TU"}</PlayerName>
              <PlayerBadge $color="#3b82f6">Blu</PlayerBadge>
            </PlayerNameRow>
          </PlayerInfo>
        </PlayerHeader>
        <ScoreRow>
          <ScoreItem>
            <ScoreLabel>Mele</ScoreLabel>
            <ScoreValue $color="#3b82f6">{leftScore}</ScoreValue>
          </ScoreItem>
          <ScoreDivider />
          <SecondaryScoreItem>
            <ScoreLabel>L</ScoreLabel>
            <ScoreValue $color="#8b949e">{leftLen}</ScoreValue>
          </SecondaryScoreItem>
        </ScoreRow>
      </PlayerCard>

      {/* Sezione Centrale di Stato */}
      <CenterSection>
        <CenterHeaderRow>
          <VSBadge>VS</VSBadge>
          {isSpectator && <SpectatorPill>Spettatore</SpectatorPill>}
          {spectatorsCount > 0 && !isSpectator && (
            <SpectatorPill title="Utenti che stanno guardando questa partita">
              <EyeIcon size={11} color="#bc8cff" />
              <span>{spectatorsCount}</span>
            </SpectatorPill>
          )}
        </CenterHeaderRow>
        <StatusPill $type={statusType}>
          <StatusDotSmall $type={statusType} />
          <StatusText title={statusMessage}>
            {statusMessage || (isWaiting ? "In attesa..." : "Partita in corso")}
          </StatusText>
        </StatusPill>
      </CenterSection>

      {/* Scheda Destra (AVVERSARIO o PLAYER 2 per spettatori) */}
      <PlayerCard style={{ alignItems: "flex-end" }}>
        <PlayerHeader style={{ justifyContent: "flex-end" }}>
          <PlayerInfo style={{ textAlign: "right" }}>
            <PlayerNameRow style={{ justifyContent: "flex-end" }}>
              <PlayerBadge $color="#ef4444">
                {rightConnected ? "Rosso" : "Attesa"}
              </PlayerBadge>
              <PlayerName>
                {isSpectator ? (
                  "P2"
                ) : (
                  <>
                    <DesktopText>AVVERSARIO</DesktopText>
                    <MobileText>AVV</MobileText>
                  </>
                )}
              </PlayerName>
            </PlayerNameRow>
          </PlayerInfo>
          <StatusDot $color="#ef4444" $active={rightConnected} />
        </PlayerHeader>
        <ScoreRow style={{ justifyContent: "flex-end" }}>
          <SecondaryScoreItem>
            <ScoreLabel>L</ScoreLabel>
            <ScoreValue $color="#8b949e">{rightConnected ? rightLen : "-"}</ScoreValue>
          </SecondaryScoreItem>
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
  gap: 0.65rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 0.4rem 0.85rem;
  margin-bottom: 0.45rem;
  flex-shrink: 0;

  @media (max-width: 600px) {
    gap: 0.35rem;
    padding: 0.3rem 0.45rem;
    margin-bottom: 0.35rem;
  }
`;

const PlayerCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
`;

const PlayerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;

  @media (max-width: 600px) {
    gap: 0.25rem;
  }
`;

const PlayerNameRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${(props) => (props.$active ? props.$color : "#484f58")};
  flex-shrink: 0;

  @media (max-width: 600px) {
    width: 6px;
    height: 6px;
  }
`;

const PlayerInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const PlayerName = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 0.95rem;
  font-weight: 600;
  color: #f0f6fc;
  letter-spacing: 0.3px;
  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 0.8rem;
  }
`;

const PlayerBadge = styled.span`
  font-size: 0.7rem;
  font-weight: 500;
  color: ${(props) => props.$color};

  @media (max-width: 500px) {
    display: none;
  }
`;

const ScoreRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.45rem;

  @media (max-width: 600px) {
    gap: 0.25rem;
  }
`;

const ScoreItem = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`;

const SecondaryScoreItem = styled(ScoreItem)`
  @media (max-width: 480px) {
    display: none;
  }
`;

const ScoreLabel = styled.span`
  font-size: 0.7rem;
  color: #8b949e;
  text-transform: uppercase;
  font-weight: 500;

  @media (max-width: 600px) {
    font-size: 0.62rem;
  }
`;

const ScoreValue = styled.span`
  font-family: "Fredoka", cursive;
  font-size: 1.05rem;
  font-weight: 700;
  color: ${(props) => props.$color};

  @media (max-width: 600px) {
    font-size: 0.88rem;
  }
`;

const ScoreDivider = styled.span`
  width: 1px;
  height: 10px;
  background: #30363d;

  @media (max-width: 480px) {
    display: none;
  }
`;

const CenterSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0 0.25rem;
  min-width: 0;

  @media (max-width: 600px) {
    gap: 0.1rem;
    padding: 0 0.1rem;
  }
`;

const CenterHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const VSBadge = styled.div`
  font-family: "Fredoka", cursive;
  font-size: 0.95rem;
  font-weight: 700;
  color: #8b949e;
  letter-spacing: 0.5px;

  @media (max-width: 600px) {
    font-size: 0.78rem;
  }
`;

const SpectatorPill = styled.span`
  background: #211c38;
  border: 1px solid #52378a;
  color: #bc8cff;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.05rem 0.35rem;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
`;

const StatusPill = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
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
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  max-width: 100%;

  @media (max-width: 600px) {
    padding: 0.1rem 0.35rem;
  }
`;

const StatusDotSmall = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: ${(props) => {
    if (props.$type === "waiting") return "#d29922";
    if (props.$type === "countdown") return "#bc8cff";
    return "#3fb950";
  }};
  flex-shrink: 0;
`;

const StatusText = styled.span`
  font-size: 0.72rem;
  font-weight: 500;
  color: #e6edf3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 0.65rem;
    max-width: 110px;
  }
`;

const DesktopText = styled.span`
  @media (max-width: 480px) {
    display: none;
  }
`;

const MobileText = styled.span`
  display: none;
  @media (max-width: 480px) {
    display: inline;
  }
`;

export default HUD;
