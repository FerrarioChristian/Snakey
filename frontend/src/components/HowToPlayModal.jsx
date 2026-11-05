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
              <strong>Tu controlli il Serpente Blu:</strong> usa i tasti freccia o i tasti <code>W A S D</code> per sterzare.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <RuleIcon>🍎</RuleIcon>
            <RuleText>
              <strong>Mangia le mele:</strong> ogni mela mangiata allunga il tuo serpente e incrementa il punteggio.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <RuleIcon>🛡️</RuleIcon>
            <RuleText>
              <strong>Anti-suicidio 180°:</strong> il gioco impedisce automaticamente di sterzare verso il tuo stesso collo per evitare collisioni accidentali.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <RuleIcon>⚡</RuleIcon>
            <RuleText>
              <strong>Evita le collisioni:</strong> se tocchi i bordi dell&apos;arena o il corpo dell&apos;avversario, perdi il round!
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
          <GotItButton onClick={onClose}>Chiudi</GotItButton>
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
  background: rgba(13, 17, 23, 0.82);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  padding: 1rem;
`;

const ModalBox = styled.div`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  width: 100%;
  max-width: 480px;
  padding: 1.75rem;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
`;

const ModalTitle = styled.h3`
  font-family: "Fredoka", cursive;
  font-size: 1.4rem;
  color: #f0f6fc;
  margin: 0;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: #8b949e;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;

  &:hover {
    color: #f0f6fc;
    background: #21262d;
  }
`;

const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-bottom: 1.5rem;
`;

const RuleItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`;

const RuleIcon = styled.span`
  font-size: 1.25rem;
  line-height: 1.3;
`;

const RuleText = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: #c9d1d9;
  line-height: 1.45;

  code {
    background: #21262d;
    border: 1px solid #30363d;
    padding: 0.15rem 0.35rem;
    border-radius: 4px;
    font-family: monospace;
    color: #f0f6fc;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const GotItButton = styled.button`
  background: #21262d;
  border: 1px solid #30363d;
  color: #f0f6fc;
  font-family: "Outfit", sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  padding: 0.5rem 1.4rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: #30363d;
    color: #ffffff;
  }
`;

export default HowToPlayModal;
