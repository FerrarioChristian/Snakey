import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import {
  CopyIcon,
  CheckIcon,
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

  return (
    <NavWrapper>
      <NavContainer>
        <BrandGroup>
          <BrandTitle>Snakey</BrandTitle>

          {currentRoomId && (
            <RoomBadge title="Codice stanza attivo">
              <RoomLabel>Stanza:</RoomLabel>
              <RoomCode>{currentRoomId}</RoomCode>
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
                <ButtonLabel>
                  <DesktopText>Copia Link</DesktopText>
                  <MobileText>Copia</MobileText>
                </ButtonLabel>
              </>
            )}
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
  margin-bottom: 0.6rem;
  flex-shrink: 0;

  @media (max-width: 600px) {
    margin-bottom: 0.35rem;
  }
`;

const NavContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 0.25rem;

  @media (max-width: 600px) {
    height: 40px;
    padding: 0 0.15rem;
    flex-direction: row;
    gap: 0.35rem;
  }
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: nowrap;
  min-width: 0;
`;

const BrandTitle = styled.span`
  font-family: "Fredoka", sans-serif;
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #f0f6fc;
  line-height: 1;

  @media (max-width: 600px) {
    font-size: 1.25rem;
  }
`;

const RoomBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 0.15rem 0.45rem;
  font-size: 0.75rem;

  @media (max-width: 600px) {
    padding: 0.1rem 0.35rem;
    font-size: 0.7rem;
  }
`;

const RoomLabel = styled.span`
  color: #8b949e;

  @media (max-width: 480px) {
    display: none;
  }
`;

const RoomCode = styled.strong`
  color: #f0f6fc;
  font-family: monospace;
  letter-spacing: 0.5px;
`;

const PrivateTag = styled.span`
  background: #261c10;
  color: #d29922;
  border: 1px solid #5e3a0c;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.05rem 0.3rem;
  border-radius: 3px;

  @media (max-width: 480px) {
    display: none;
  }
`;

const SpectatorTag = styled.span`
  background: #211c38;
  color: #bc8cff;
  border: 1px solid #52378a;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.05rem 0.3rem;
  border-radius: 3px;

  @media (max-width: 480px) {
    display: none;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;

  @media (max-width: 600px) {
    gap: 0.25rem;
  }
`;

const ToolbarButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 30px;
  padding: 0 0.75rem;
  background: ${(props) => (props.$active ? "#122117" : "#161b22")};
  border: 1px solid ${(props) => (props.$active ? "#238636" : "#30363d")};
  border-radius: 6px;
  color: ${(props) => (props.$active ? "#3fb950" : "#c9d1d9")};
  font-family: "Outfit", sans-serif;
  font-size: 0.8rem;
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

  @media (max-width: 600px) {
    height: 28px;
    padding: 0 0.45rem;
    font-size: 0.75rem;
    gap: 0.25rem;
  }
`;

const ButtonLabel = styled.span`
  color: ${(props) => (props.$copied ? "#3fb950" : "inherit")};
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

export default Header;
