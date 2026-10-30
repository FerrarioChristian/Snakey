import React, { useState } from "react";
import styled from "styled-components";
import { sendMove } from "../gameEngine";

function Controls() {
  const [showDpad, setShowDpad] = useState(false);

  return (
    <ControlsWrapper>
      <DesktopHints>
        <HintGroup>
          <KeyBadge>W</KeyBadge>
          <KeyBadge>A</KeyBadge>
          <KeyBadge>S</KeyBadge>
          <KeyBadge>D</KeyBadge>
          <HintLabel>oppure Frecce Direzionali per muoverti</HintLabel>
        </HintGroup>

        <ToggleDpadButton onClick={() => setShowDpad(!showDpad)}>
          {showDpad ? "✕ Nascondi D-Pad" : "🎮 Mostra D-Pad Touch"}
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

const ControlsWrapper = styled.div`
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.5rem;
  margin-bottom: 1rem;
`;

const DesktopHints = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 0.5rem;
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
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-bottom: 2px solid rgba(255, 255, 255, 0.4);
  color: #f1f2f6;
  font-family: monospace;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
`;

const HintLabel = styled.span`
  font-size: 0.8rem;
  color: #a4b0be;
  margin-left: 0.4rem;

  @media (max-width: 500px) {
    display: none;
  }
`;

const ToggleDpadButton = styled.button`
  background: transparent;
  border: 1px dashed rgba(255, 255, 255, 0.3);
  color: #70a1ff;
  font-family: "Outfit", sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(112, 161, 255, 0.15);
    border-color: #70a1ff;
  }
`;

const DpadContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 0.75rem;
  background: rgba(18, 22, 44, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
`;

const DpadRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const DpadBtn = styled.button`
  width: 54px;
  height: 54px;
  background: linear-gradient(145deg, #1f274a, #131934);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: #00f2fe;
  font-size: 1.3rem;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  user-select: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  transition: all 0.1s ease;

  &:active {
    transform: scale(0.93);
    background: #00f2fe;
    color: #0a0e1a;
    box-shadow: 0 0 15px rgba(0, 242, 254, 0.6);
  }
`;

const DpadCenterDot = styled.div`
  width: 54px;
  height: 54px;
  display: flex;
  justify-content: center;
  align-items: center;

  &::after {
    content: "";
    width: 12px;
    height: 12px;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 50%;
  }
`;

export default Controls;
