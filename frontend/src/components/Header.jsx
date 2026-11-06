import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";

function Header({ currentRoomId, isPrivate, isSpectator, onOpenRules, onOpenRooms }) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    const origin = window.location.origin;
    const path = window.location.pathname;
    return currentRoomId ? `${origin}${path}?room=${currentRoomId}` : window.location.href;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getShareUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenSecondWindow = () => {
    window.open(getShareUrl(), "_blank", "width=850,height=950");
  };

  return (
    <HeaderContainer>
      <LogoSection>
        <TitleText>SNAKEY</TitleText>
        <Badge>1v1 ARENA</Badge>
        {currentRoomId && (
          <RoomBadge title="Codice della stanza corrente">
            Stanza: <strong>{currentRoomId}</strong>
            {isPrivate && <PrivateTag>Privata</PrivateTag>}
            {isSpectator && <SpectatorTag>Spettatore</SpectatorTag>}
          </RoomBadge>
        )}
      </LogoSection>

      <ActionsSection>
        <ActionButton onClick={onOpenRooms} title="Visualizza lobby e altre stanze">
          🚪 Stanze
        </ActionButton>

        <ActionButton onClick={handleCopy} title="Copia link della stanza per invitare un amico">
          {copied ? "✓ Copiato!" : "📋 Copia Link"}
        </ActionButton>

        <ActionButton onClick={handleOpenSecondWindow} title="Apri una seconda finestra nella stessa stanza">
          🪟 Apri 2° Tab
        </ActionButton>

        <ActionButton onClick={onOpenRules} title="Come giocare">
          ℹ️ Regole
        </ActionButton>
      </ActionsSection>
    </HeaderContainer>
  );
}

Header.propTypes = {
  currentRoomId: PropTypes.string,
  isPrivate: PropTypes.bool,
  isSpectator: PropTypes.bool,
  onOpenRules: PropTypes.func.isRequired,
  onOpenRooms: PropTypes.func.isRequired,
};

const HeaderContainer = styled.header`
  width: 100%;
  max-width: 900px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 0;
  border-bottom: 1px solid #21262d;
  margin-bottom: 0.85rem;

  @media (max-width: 820px) {
    flex-direction: column;
    gap: 0.75rem;
    padding-bottom: 0.75rem;
  }
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const TitleText = styled.h1`
  font-family: "Fredoka", cursive;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #f0f6fc;
  margin: 0;
`;

const Badge = styled.span`
  background: #161b22;
  border: 1px solid #30363d;
  color: #58a6ff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  letter-spacing: 0.5px;
`;

const RoomBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 0.25rem 0.65rem;
  font-size: 0.8rem;
  color: #8b949e;

  strong {
    color: #f0f6fc;
    font-family: monospace;
    letter-spacing: 1px;
  }
`;

const PrivateTag = styled.span`
  background: #261c10;
  color: #d29922;
  border: 1px solid #5e3a0c;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
`;

const SpectatorTag = styled.span`
  background: #211c38;
  color: #bc8cff;
  border: 1px solid #52378a;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
`;

const ActionsSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: #161b22;
  border: 1px solid #30363d;
  color: #c9d1d9;
  font-family: "Outfit", sans-serif;
  font-size: 0.85rem;
  font-weight: 500;
  padding: 0.45rem 0.85rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease-in-out;
  display: flex;
  align-items: center;
  gap: 0.35rem;

  &:hover {
    background: #21262d;
    border-color: #8b949e;
    color: #ffffff;
  }

  &:active {
    background: #30363d;
  }
`;

export default Header;
