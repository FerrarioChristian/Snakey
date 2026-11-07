import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { sendMove } from "../gameEngine";
import { GamepadIcon, EyeIcon } from "./Icons";

function Controls({ isSpectator }) {
  // Mostra il D-pad per impostazione predefinita su dispositivi touch o mobile
  const [showDpad, setShowDpad] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        window.innerWidth <= 768 ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      );
    }
    return false;
  });

  const handleTouch = (direction) => (e) => {
    if (e && e.cancelable) {
      e.preventDefault();
    }
    sendMove(direction);
  };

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
          <span>{showDpad ? "Nascondi D-Pad" : "D-Pad Virtuale"}</span>
        </ToggleDpadButton>
      </DesktopHints>

      {showDpad && (
        <DpadContainer>
          <DpadRow>
            <DpadBtn
              onTouchStart={handleTouch("ArrowUp")}
              onClick={() => sendMove("ArrowUp")}
              aria-label="Su"
            >
              ▲
            </DpadBtn>
          </DpadRow>
          <DpadRow>
            <DpadBtn
              onTouchStart={handleTouch("ArrowLeft")}
              onClick={() => sendMove("ArrowLeft")}
              aria-label="Sinistra"
            >
              ◀
            </DpadBtn>
            <DpadCenterDot />
            <DpadBtn
              onTouchStart={handleTouch("ArrowRight")}
              onClick={() => sendMove("ArrowRight")}
              aria-label="Destra"
            >
              ▶
            </DpadBtn>
          </DpadRow>
          <DpadRow>
            <DpadBtn
              onTouchStart={handleTouch("ArrowDown")}
              onClick={() => sendMove("ArrowDown")}
              aria-label="Giù"
            >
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
  gap: 0.35rem;
  margin-top: 0.3rem;
  margin-bottom: 0.35rem;
  flex-shrink: 0;

  @media (max-width: 600px) {
    margin-top: 0.2rem;
    margin-bottom: 0.2rem;
    gap: 0.2rem;
  }
`;

const SpectatorBanner = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #161b22;
  border: 1px solid #30363d;
  color: #8b949e;
  font-size: 0.8rem;
  padding: 0.35rem 0.85rem;
  border-radius: 6px;
  text-align: center;

  strong {
    color: #bc8cff;
  }

  @media (max-width: 600px) {
    font-size: 0.72rem;
    padding: 0.25rem 0.6rem;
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
    display: none;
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
  gap: 0.25rem;
  padding: 0.4rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;

  @media (max-width: 600px) {
    padding: 0.25rem;
    gap: 0.2rem;
  }
`;

const DpadRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  @media (max-width: 600px) {
    gap: 0.2rem;
  }
`;

const DpadBtn = styled.button`
  width: 44px;
  height: 44px;
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #58a6ff;
  font-size: 1.05rem;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
  transition: all 0.08s ease;

  &:hover {
    background: #30363d;
  }

  &:active {
    background: #1f6feb;
    color: #ffffff;
    transform: scale(0.96);
  }

  @media (max-width: 600px) {
    width: 40px;
    height: 40px;
    font-size: 0.95rem;
  }

  @media (max-height: 720px) and (max-width: 600px) {
    width: 36px;
    height: 36px;
    font-size: 0.85rem;
  }
`;

const DpadCenterDot = styled.div`
  width: 44px;
  height: 44px;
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

  @media (max-width: 600px) {
    width: 40px;
    height: 40px;
  }

  @media (max-height: 720px) and (max-width: 600px) {
    width: 36px;
    height: 36px;
  }
`;

export default Controls;
