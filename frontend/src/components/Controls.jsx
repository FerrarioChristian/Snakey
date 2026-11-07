import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { sendMove } from "../gameEngine";
import { GamepadIcon, EyeIcon } from "./Icons";

function Controls({ isSpectator }) {
  const [showDpad, setShowDpad] = useState(false);

  if (isSpectator) {
    return (
      <ControlsWrapper>
        <SpectatorBanner>
          <EyeIcon size={14} color="#bc8cff" />
          <span>
            Sei in <strong>Modalità Spettatore</strong>. Goditi la sfida in tempo reale!
          </span>
        </SpectatorBanner>
      </ControlsWrapper>
    );
  }

  return (
    <ControlsWrapper>
      <DesktopHints>
        <HintGroup>
          <KeyBadge>W</KeyBadge>
          <KeyBadge>A</KeyBadge>
          <KeyBadge>S</KeyBadge>
          <KeyBadge>D</KeyBadge>
          <HintLabel>o Frecce Direzionali</HintLabel>
        </HintGroup>

        <ToggleDpadButton
          onClick={() => setShowDpad(!showDpad)}
          $active={showDpad}
          title="Attiva i controlli virtuali per touch o mouse"
        >
          <GamepadIcon size={14} />
          {showDpad ? "Nascondi D-Pad" : "D-Pad Virtuale"}
        </ToggleDpadButton>
      </DesktopHints>

      {showDpad && (
        <DpadContainer>
          <DpadRow>
            <DpadBtn onClick={() => sendMove("ArrowUp")} aria-label="Su">
              ▲
            </DpadBtn>
          </DpadRow>
          <DpadRow>
            <DpadBtn onClick={() => sendMove("ArrowLeft")} aria-label="Sinistra">
              ◀
            </DpadBtn>
            <DpadCenterDot />
            <DpadBtn onClick={() => sendMove("ArrowRight")} aria-label="Destra">
              ▶
            </DpadBtn>
          </DpadRow>
          <DpadRow>
            <DpadBtn onClick={() => sendMove("ArrowDown")} aria-label="Giù">
              ▼
            </DpadBtn>
          </DpadRow>
        </DpadContainer>
      )}
    </ControlsWrapper>
  );
}

Controls.propTypes = {
  isSpectator: PropTypes.bool,
};

const ControlsWrapper = styled.div`
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.65rem;
  margin-bottom: 1rem;
`;

const SpectatorBanner = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #161b22;
  border: 1px solid #30363d;
  color: #8b949e;
  font-size: 0.85rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-align: center;

  strong {
    color: #bc8cff;
  }
`;

const DesktopHints = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 0.25rem;
  flex-wrap: wrap;
  gap: 0.5rem;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const HintGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const KeyBadge = styled.kbd`
  background: #161b22;
  border: 1px solid #30363d;
  border-bottom: 2px solid #484f58;
  color: #f0f6fc;
  font-family: monospace;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
`;

const HintLabel = styled.span`
  font-size: 0.8rem;
  color: #8b949e;
  margin-left: 0.4rem;

  @media (max-width: 500px) {
    display: none;
  }
`;

const ToggleDpadButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 28px;
  background: ${(props) => (props.$active ? "#21262d" : "#161b22")};
  border: 1px solid ${(props) => (props.$active ? "#58a6ff" : "#30363d")};
  color: ${(props) => (props.$active ? "#58a6ff" : "#8b949e")};
  font-family: "Outfit", sans-serif;
  font-size: 0.775rem;
  font-weight: 500;
  padding: 0 0.65rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: #21262d;
    border-color: #8b949e;
    color: #f0f6fc;
  }
`;

const DpadContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 0.75rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
`;

const DpadRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const DpadBtn = styled.button`
  width: 48px;
  height: 48px;
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #58a6ff;
  font-size: 1.1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  user-select: none;
  transition: all 0.1s ease;

  &:hover {
    background: #30363d;
  }

  &:active {
    background: #1f6feb;
    color: #ffffff;
  }
`;

const DpadCenterDot = styled.div`
  width: 48px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;

  &::after {
    content: "";
    width: 6px;
    height: 6px;
    background: #30363d;
    border-radius: 50%;
  }
`;

export default Controls;
