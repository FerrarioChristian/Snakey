import io from "socket.io-client";

// Se non specificata, la connessione si effettua sull'origin corrente (/socket.io)
const socketUrl = import.meta.env.VITE_SOCKET_URL || undefined;

export const socket = io(socketUrl);

