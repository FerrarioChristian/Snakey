import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { CopyIcon, CheckIcon, ExternalLinkIcon, HelpCircleIcon } from "./Icons";

function Header({ onOpenRules }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenSecondWindow = () => {
    window.open(window.location.href, "_blank", "width=850,height=950");
  };

  return (
    <NavWrapper>
      <NavContainer>
        <BrandGroup>
          <BrandTitle>Snakey</BrandTitle>
          <VersionBadge>1v1</VersionBadge>
        </BrandGroup>

        <ButtonGroup>
          <ToolbarButton
            onClick={handleCopy}
            $active={copied}
            title="Copia link della partita negli appunti"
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
            title="Apri una seconda finestra per giocare in locale"
          >
            <ExternalLinkIcon size={14} />
            <ButtonLabel>2° Finestra</ButtonLabel>
          </ToolbarButton>

          <ToolbarButton
            onClick={onOpenRules}
            title="Guida e regole del gioco"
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
  onOpenRules: PropTypes.func.isRequired,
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

  @media (max-width: 540px) {
    height: auto;
    padding: 0.75rem 0.25rem;
    gap: 0.65rem;
  }
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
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
  letter-spacing: 0.5px;
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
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
