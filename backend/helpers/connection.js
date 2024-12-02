/**
 * @module connection
 * @file connection.js
 * @description Configura e avvia un server HTTP con Socket.IO per gestire le connessioni in tempo reale.
 */

import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

/**
 * Istanza di Socket.IO configurata con opzioni CORS.
 * @type {Server}
 */
const io = new Server(server, {
  cors: {
    origin: "*", // Consenti a qualsiasi client di connettersi
  },
});

/**
 * Avvia il server HTTP sulla porta 3000.
 * @event server#listen
 */
server.listen(3000, () => {
  console.log("Server listening on http://0.0.0.0:3000");
});

export default io;
