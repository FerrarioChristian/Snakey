import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import {
  CrosshairIcon,
  AppleIcon,
  ShieldIcon,
  ZapIcon,
  UsersIcon,
  XIcon,
} from "./Icons";

function HowToPlayModal({ onClose }) {
  return (
    <Backdrop onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Regole di Gioco</ModalTitle>
          <CloseButton onClick={onClose} aria-label="Chiudi">
            <XIcon size={16} />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <RuleItem>
            <IconContainer $color="#3b82f6">
              <CrosshairIcon size={18} color="#3b82f6" />
            </IconContainer>
            <RuleText>
              <strong>Serpente Blu:</strong> controlli il serpente usando le frecce direzionali oppure i tasti <code>W A S D</code>.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <IconContainer $color="#ef4444">
              <AppleIcon size={18} color="#ef4444" />
            </IconContainer>
            <RuleText>
              <strong>Cibo & Crescita:</strong> raccogli le mele per allungare il corpo e accumulare punti.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <IconContainer $color="#10b981">
              <ShieldIcon size={18} color="#10b981" />
            </IconContainer>
            <RuleText>
              <strong>Anti-suicidio 180°:</strong> il gioco previene automaticamente inversioni di marcia accidentali contro il proprio corpo.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <IconContainer $color="#f59e0b">
              <ZapIcon size={18} color="#f59e0b" />
            </IconContainer>
            <RuleText>
              <strong>Collisioni:</strong> toccare i bordi del campo o il serpente avversario comporta la sconfitta del round.
            </RuleText>
          </RuleItem>

          <RuleItem>
            <IconContainer $color="#8b5cf6">
              <UsersIcon size={18} color="#8b5cf6" />
            </IconContainer>
            <RuleText>
              <strong>Sfida 1v1:</strong> partita multiplayer in tempo reale via WebSocket. Per testare da solo, premi <strong>&quot;2° Finestra&quot;</strong> in alto.
            </RuleText>
          </RuleItem>
        </ModalBody>

        <ModalFooter>
          <GotItButton onClick={onClose}>Ho capito</GotItButton>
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
  border-radius: 10px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  max-height: 90dvh;
  overflow-y: auto;
  padding: 1.5rem;

  @media (max-width: 480px) {
    padding: 1.1rem;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
`;

const ModalTitle = styled.h3`
  font-family: "Fredoka", sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #f0f6fc;
  margin: 0;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: #8b949e;
  cursor: pointer;
  padding: 0.35rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    color: #f0f6fc;
    background: #21262d;
  }
`;

const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
`;

const RuleItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`;

const IconContainer = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: #0d1117;
  border: 1px solid #21262d;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const RuleText = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #c9d1d9;
  line-height: 1.45;
  padding-top: 0.2rem;

  strong {
    color: #f0f6fc;
  }

  code {
    background: #0d1117;
    border: 1px solid #30363d;
    padding: 0.1rem 0.35rem;
    border-radius: 4px;
    font-family: monospace;
    font-size: 0.8rem;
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
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.45rem 1.25rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: #30363d;
    border-color: #8b949e;
  }
`;

export default HowToPlayModal;
