import React, { useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";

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
    <HeaderContainer>
      <LogoSection>
        <TitleText>SNAKEY</TitleText>
        <Badge>1v1 ARENA</Badge>
      </LogoSection>

      <ActionsSection>
        <ActionButton onClick={handleCopy} title="Copia link per invitare un amico">
          {copied ? "✓ Copiato!" : "📋 Copia Link"}
        </ActionButton>

        <ActionButton onClick={handleOpenSecondWindow} title="Apri una seconda finestra per giocare contro te stesso">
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
  onOpenRules: PropTypes.func.isRequired,
};

const HeaderContainer = styled.header`
  width: 100%;
  max-width: 900px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.5rem;
  margin-top: 0.25rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.6rem;
    padding: 0.5rem;
  }
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const TitleText = styled.h1`
  font-family: "Fredoka", cursive;
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
  text-shadow: 0 0 25px rgba(0, 242, 254, 0.4);
`;

const Badge = styled.span`
  background: rgba(255, 75, 43, 0.2);
  border: 1px solid rgba(255, 75, 43, 0.6);
  color: #ff6b6b;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  letter-spacing: 1px;
`;

const ActionsSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f1f2f6;
  font-family: "Outfit", sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  display: flex;
  align-items: center;
  gap: 0.35rem;

  &:hover {
    background: rgba(255, 255, 255, 0.16);
    border-color: #00f2fe;
    color: #ffffff;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 242, 254, 0.2);
  }

  &:active {
    transform: translateY(0);
  }
`;

export default Header;
