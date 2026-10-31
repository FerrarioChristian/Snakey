import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";

function HowToPlayModal({ onClose }) {
  return (
    <Backdrop onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Come giocare a Snakey</ModalTitle>
          <CloseButton onClick={onClose}>✕</CloseButton>
        </ModalHeader>

        <ModalBody>
          <RuleItem>
            <RuleIcon>🔵</RuleIcon>
            <RuleText>
              <strong>Tu controlli il Serpente Blu:</strong> usa i tasti freccia o i tasti <code>W A S D</code> per sterzare in tempo reale.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <RuleIcon>🍎</RuleIcon>
            <RuleText>
              <strong>Mangia le mele:</strong> ogni mela mangiata fa crescere il serpente e aumenta il tuo punteggio.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <RuleIcon>⚡</RuleIcon>
            <RuleText>
              <strong>Evita le collisioni:</strong> se tocchi i bordi dell&apos;arena, la tua coda o il corpo dell&apos;avversario, perdi il round!
            </RuleText>
          </RuleItem>

          <RuleItem>
            <RuleIcon>👥</RuleIcon>
            <RuleText>
              <strong>Sfida in 1v1:</strong> il gioco è multiplayer sincronizzato via WebSocket. Per testare da solo, clicca su <strong>&quot;🪟 Apri 2° Tab&quot;</strong> e affianca le due finestre!
            </RuleText>
          </RuleItem>
        </ModalBody>

        <ModalFooter>
          <GotItButton onClick={onClose}>Ho capito, giochiamo!</GotItButton>
        </ModalFooter>
      </ModalBox>
    </Backdrop>
  );
}

HowToPlayModal.propTypes = {
  onClose: PropTypes.func.isRequired,
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(4, 7, 20, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  padding: 1rem;
`;

const ModalBox = styled.div`
  background: linear-gradient(145deg, #161c36 0%, #0d1226 100%);
  border: 1px solid rgba(0, 242, 254, 0.4);
  box-shadow: 0 10px 35px rgba(0, 242, 254, 0.2);
  border-radius: 18px;
  width: 100%;
  max-width: 480px;
  padding: 1.8rem;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.2rem;
`;

const ModalTitle = styled.h3`
  font-family: "Fredoka", cursive;
  font-size: 1.5rem;
  color: #00f2fe;
  margin: 0;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: #a4b0be;
  font-size: 1.3rem;
  cursor: pointer;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;

  &:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.1);
  }
`;

const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const RuleItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
`;

const RuleIcon = styled.span`
  font-size: 1.4rem;
  line-height: 1.2;
`;

const RuleText = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #dcdde1;
  line-height: 1.45;

  code {
    background: rgba(255, 255, 255, 0.12);
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    font-family: monospace;
    color: #ffd32a;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const GotItButton = styled.button`
  background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
  color: #070d1f;
  border: none;
  font-family: "Fredoka", cursive;
  font-size: 1.05rem;
  font-weight: 600;
  padding: 0.65rem 1.6rem;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 242, 254, 0.3);
  transition: all 0.2s ease;

  &:hover {
    filter: brightness(1.1);
    transform: translateY(-1px);
  }
`;

export default HowToPlayModal;
