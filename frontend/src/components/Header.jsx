import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import {
  CopyIcon,
  CheckIcon,
  ExternalLinkIcon,
  HelpCircleIcon,
  DoorIcon,
} from "./Icons";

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
    <NavWrapper>
      <NavContainer>
        <BrandGroup>
          <BrandTitle>Snakey</BrandTitle>
          <VersionBadge>1v1</VersionBadge>

          {currentRoomId && (
            <RoomBadge title="Codice stanza attivo">
              <span>Stanza:</span>
              <strong>{currentRoomId}</strong>
              {isPrivate && <PrivateTag>Privata</PrivateTag>}
              {isSpectator && <SpectatorTag>Spettatore</SpectatorTag>}
            </RoomBadge>
          )}
        </BrandGroup>

        <ButtonGroup>
          {onOpenRooms && (
            <ToolbarButton onClick={onOpenRooms} title="Lobby e stanze disponibili">
              <DoorIcon size={14} />
              <ButtonLabel>Stanze</ButtonLabel>
            </ToolbarButton>
          )}

          <ToolbarButton
            onClick={handleCopy}
            $active={copied}
            title="Copia link della stanza negli appunti"
          >
            {copied ? (
              <>
                <CheckIcon size={14} color="#3fb950" />
                <ButtonLabel $copied>Copiato</ButtonLabel>
              </>
            ) : (
              <>
                <CopyIcon size={14} />
                <ButtonLabel>Copia Link</ButtonLabel>
              </>
            )}
          </ToolbarButton>

          <ToolbarButton
            onClick={handleOpenSecondWindow}
            title="Apri una seconda finestra nella stessa stanza"
          >
            <ExternalLinkIcon size={14} />
            <ButtonLabel>2° Finestra</ButtonLabel>
          </ToolbarButton>

          <ToolbarButton
            onClick={onOpenRules}
            title="Regole e guida del gioco"
          >
            <HelpCircleIcon size={14} />
            <ButtonLabel>Regole</ButtonLabel>
          </ToolbarButton>
        </ButtonGroup>
      </NavContainer>
    </NavWrapper>
  );
}

Header.propTypes = {
  currentRoomId: PropTypes.string,
  isPrivate: PropTypes.bool,
  isSpectator: PropTypes.bool,
  onOpenRules: PropTypes.func.isRequired,
  onOpenRooms: PropTypes.func,
};

const NavWrapper = styled.header`
  width: 100%;
  max-width: 900px;
  border-bottom: 1px solid #21262d;
  margin-bottom: 0.85rem;
`;

const NavContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding: 0 0.25rem;

  @media (max-width: 640px) {
    height: auto;
    padding: 0.75rem 0.25rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0.65rem;
  }
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
`;

const BrandTitle = styled.span`
  font-family: "Fredoka", sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #f0f6fc;
  line-height: 1;
`;

const VersionBadge = styled.span`
  background: #161b22;
  border: 1px solid #30363d;
  color: #8b949e;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  line-height: 1;
`;

const RoomBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 4px;
  padding: 0.15rem 0.5rem;
  font-size: 0.75rem;
  color: #8b949e;

  strong {
    color: #f0f6fc;
    font-family: monospace;
    letter-spacing: 0.5px;
  }
`;

const PrivateTag = styled.span`
  background: #261c10;
  color: #d29922;
  border: 1px solid #5e3a0c;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.05rem 0.3rem;
  border-radius: 3px;
`;

const SpectatorTag = styled.span`
  background: #211c38;
  color: #bc8cff;
  border: 1px solid #52378a;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.05rem 0.3rem;
  border-radius: 3px;
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    justify-content: flex-start;
  }
`;

const ToolbarButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 32px;
  padding: 0 0.75rem;
  background: ${(props) => (props.$active ? "#122117" : "#161b22")};
  border: 1px solid ${(props) => (props.$active ? "#238636" : "#30363d")};
  border-radius: 6px;
  color: ${(props) => (props.$active ? "#3fb950" : "#c9d1d9")};
  font-family: "Outfit", sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease-in-out;

  &:hover {
    background: ${(props) => (props.$active ? "#122117" : "#21262d")};
    border-color: ${(props) => (props.$active ? "#238636" : "#8b949e")};
    color: ${(props) => (props.$active ? "#3fb950" : "#ffffff")};
  }

  &:active {
    background: #30363d;
  }
`;

const ButtonLabel = styled.span`
  color: ${(props) => (props.$copied ? "#3fb950" : "inherit")};

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

export default Header;
