import React, { useState, useEffect } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { socket } from "../socket";
import {
  ZapIcon,
  LockIcon,
  EyeIcon,
  SwordsIcon,
  RefreshCwIcon,
  XIcon,
} from "./Icons";

function RoomModal({ currentRoomId, onClose, onSelectRoom }) {
  const [codeInput, setCodeInput] = useState("");
  const [publicRooms, setPublicRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(false);

  const fetchRooms = () => {
    setLoadingRooms(true);
    socket.emit("getPublicRooms");
  };

  useEffect(() => {
    fetchRooms();

    const handleRoomsList = (rooms) => {
      setPublicRooms(rooms || []);
      setLoadingRooms(false);
    };

    socket.on("publicRoomsList", handleRoomsList);

    return () => {
      socket.off("publicRoomsList", handleRoomsList);
    };
  }, []);

  const handleJoinByCode = (e) => {
    e.preventDefault();
    const clean = codeInput.trim().toUpperCase();
    if (clean) {
      onSelectRoom({ roomId: clean, isPrivate: false });
      onClose();
    }
  };

  const handleQuickMatch = () => {
    onSelectRoom({ roomId: undefined, isPrivate: false });
    onClose();
  };

  const handleCreatePrivate = () => {
    onSelectRoom({ roomId: undefined, isPrivate: true });
    onClose();
  };

  const handleSelectRoomItem = (roomId) => {
    onSelectRoom({ roomId, isPrivate: false });
    onClose();
  };

  return (
    <Backdrop onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Lobby & Stanze Multiplayer</ModalTitle>
          <CloseButton onClick={onClose} aria-label="Chiudi">
            <XIcon size={16} />
          </CloseButton>
        </ModalHeader>

        <QuickActionsGrid>
          <ActionButton onClick={handleQuickMatch}>
            <ActionIconWrapper $color="#58a6ff">
              <ZapIcon size={18} color="#58a6ff" />
            </ActionIconWrapper>
            <ActionInfo>
              <ActionName>Partita Rapida</ActionName>
              <ActionDesc>Trova una stanza aperta o creane una pubblica</ActionDesc>
            </ActionInfo>
          </ActionButton>

          <ActionButton onClick={handleCreatePrivate}>
            <ActionIconWrapper $color="#d29922">
              <LockIcon size={18} color="#d29922" />
            </ActionIconWrapper>
            <ActionInfo>
              <ActionName>Crea Stanza Privata</ActionName>
              <ActionDesc>Accessibile solo tramite link o codice d&apos;invito</ActionDesc>
            </ActionInfo>
          </ActionButton>
        </QuickActionsGrid>

        <CodeForm onSubmit={handleJoinByCode}>
          <CodeInput
            type="text"
            placeholder="INSERISCI CODICE (es. AB12CD)"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            maxLength={16}
          />
          <CodeSubmitButton type="submit" disabled={!codeInput.trim()}>
            Entra
          </CodeSubmitButton>
        </CodeForm>

        <SectionDivider>
          <SectionTitle>Stanze Pubbliche Attive ({publicRooms.length})</SectionTitle>
          <RefreshButton onClick={fetchRooms} disabled={loadingRooms}>
            <RefreshCwIcon size={12} />
            <span>{loadingRooms ? "Aggiornamento..." : "Aggiorna"}</span>
          </RefreshButton>
        </SectionDivider>

        <RoomsListContainer>
          {publicRooms.length === 0 ? (
            <EmptyState>Nessuna altra stanza pubblica attiva al momento.</EmptyState>
          ) : (
            publicRooms.map((room) => {
              const isCurrent = room.id === currentRoomId;
              const isFull = room.playersCount >= 2;

              let statusLabel = "1/2 Giocatori (In attesa)";
              if (room.status === "countdown") statusLabel = "2/2 (Inizio imminente)";
              else if (room.status === "playing") statusLabel = "2/2 (Partita in corso)";

              return (
                <RoomCard key={room.id} $isCurrent={isCurrent}>
                  <RoomCardLeft>
                    <RoomCode>{room.id}</RoomCode>
                    <RoomDetails>
                      <RoomStatus $isFull={isFull}>{statusLabel}</RoomStatus>
                      {room.spectatorsCount > 0 && (
                        <SpectatorTag>
                          <EyeIcon size={12} color="#d29922" />
                          <span>{room.spectatorsCount} spettatori</span>
                        </SpectatorTag>
                      )}
                    </RoomDetails>
                  </RoomCardLeft>

                  {isCurrent ? (
                    <CurrentBadge>Stanza Attuale</CurrentBadge>
                  ) : (
                    <JoinRoomButton onClick={() => handleSelectRoomItem(room.id)}>
                      {isFull ? (
                        <>
                          <EyeIcon size={13} />
                          <span>Guarda</span>
                        </>
                      ) : (
                        <>
                          <SwordsIcon size={13} />
                          <span>Entra</span>
                        </>
                      )}
                    </JoinRoomButton>
                  )}
                </RoomCard>
              );
            })
          )}
        </RoomsListContainer>
      </ModalBox>
    </Backdrop>
  );
}

RoomModal.propTypes = {
  currentRoomId: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onSelectRoom: PropTypes.func.isRequired,
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(13, 17, 23, 0.85);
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
  max-width: 520px;
  max-height: 90vh;
  max-height: 90dvh;
  overflow-y: auto;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  @media (max-width: 480px) {
    padding: 1.15rem;
    gap: 0.85rem;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ModalTitle = styled.h3`
  font-family: "Fredoka", sans-serif;
  font-size: 1.3rem;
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

const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const ActionButton = styled.button`
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  text-align: left;
  transition: all 0.15s ease;

  &:hover {
    background: #30363d;
    border-color: #8b949e;
  }
`;

const ActionIconWrapper = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 6px;
  background: #0d1117;
  border: 1px solid ${(props) => `${props.$color}30`};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ActionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

const ActionName = styled.span`
  font-size: 0.85rem;
  font-weight: 600;
  color: #f0f6fc;
`;

const ActionDesc = styled.span`
  font-size: 0.7rem;
  color: #8b949e;
  line-height: 1.25;
`;

const CodeForm = styled.form`
  display: flex;
  gap: 0.5rem;
`;

const CodeInput = styled.input`
  flex: 1;
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 0.55rem 0.85rem;
  color: #f0f6fc;
  font-family: monospace;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1px;

  &::placeholder {
    font-family: "Outfit", sans-serif;
    color: #484f58;
    font-size: 0.8rem;
    letter-spacing: normal;
  }

  &:focus {
    outline: none;
    border-color: #58a6ff;
  }
`;

const CodeSubmitButton = styled.button`
  background: #238636;
  border: 1px solid rgba(240, 246, 252, 0.1);
  color: #ffffff;
  font-family: "Outfit", sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.55rem 1.15rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover:not(:disabled) {
    background: #2ea043;
  }

  &:disabled {
    background: #21262d;
    color: #484f58;
    cursor: not-allowed;
  }
`;

const SectionDivider = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #21262d;
  padding-top: 0.85rem;
`;

const SectionTitle = styled.h4`
  font-size: 0.8rem;
  color: #8b949e;
  text-transform: uppercase;
  font-weight: 600;
  margin: 0;
  letter-spacing: 0.5px;
`;

const RefreshButton = styled.button`
  background: transparent;
  border: none;
  color: #58a6ff;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  &:hover:not(:disabled) {
    color: #79c0ff;
  }

  &:disabled {
    color: #484f58;
    cursor: not-allowed;
  }
`;

const RoomsListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
`;

const RoomCard = styled.div`
  background: #0d1117;
  border: 1px solid ${(props) => (props.$isCurrent ? "#238636" : "#30363d")};
  border-radius: 6px;
  padding: 0.65rem 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const RoomCardLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const RoomCode = styled.span`
  font-family: monospace;
  font-size: 0.95rem;
  font-weight: 700;
  color: #f0f6fc;
  letter-spacing: 1px;
`;

const RoomDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RoomStatus = styled.span`
  font-size: 0.75rem;
  color: ${(props) => (props.$isFull ? "#8b949e" : "#3fb950")};
`;

const SpectatorTag = styled.span`
  font-size: 0.7rem;
  color: #d29922;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
`;

const CurrentBadge = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: #3fb950;
`;

const JoinRoomButton = styled.button`
  background: #21262d;
  border: 1px solid #30363d;
  color: #f0f6fc;
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.35rem 0.75rem;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: all 0.15s ease;

  &:hover {
    background: #30363d;
    border-color: #8b949e;
  }
`;

const EmptyState = styled.div`
  font-size: 0.8rem;
  color: #484f58;
  text-align: center;
  padding: 1rem;
`;

export default RoomModal;
