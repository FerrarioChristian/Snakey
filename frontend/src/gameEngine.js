import { socket } from "./socket.js";

let canvas;
let context;
let keyListenerAttached = false;

// Mappa tasti WASD e frecce verso i comandi inviati al server
const KEY_MAP = {
  ArrowUp: "ArrowUp",
  KeyW: "ArrowUp",
  w: "ArrowUp",
  W: "ArrowUp",

  ArrowDown: "ArrowDown",
  KeyS: "ArrowDown",
  s: "ArrowDown",
  S: "ArrowDown",

  ArrowLeft: "ArrowLeft",
  KeyA: "ArrowLeft",
  a: "ArrowLeft",
  A: "ArrowLeft",

  ArrowRight: "ArrowRight",
  KeyD: "ArrowRight",
  d: "ArrowRight",
  D: "ArrowRight",
};

/**
 * Invia la direzione di movimento al backend
 * @param {string} direction - "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight"
 */
export const sendMove = (direction) => {
  if (direction) {
    socket.emit("playerMoved", direction);
  }
};

const handleKeyDown = (e) => {
  const mapped = KEY_MAP[e.key] || KEY_MAP[e.code];
  if (mapped) {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }
    sendMove(mapped);
  }
};

/**
 * Inizializza il canvas e registra i listener di tastiera
 */
export const init = () => {
  canvas = document.getElementById("canvas");
  if (!canvas) return;
  context = canvas.getContext("2d");

  canvas.width = 900;
  canvas.height = 900;

  drawEmptyArena();

  if (!keyListenerAttached) {
    window.addEventListener("keydown", handleKeyDown);
    keyListenerAttached = true;
  }

  return { canvas, context };
};

/**
 * Disegna la griglia di sfondo dell'arena (stile minimal pulito)
 */
export const drawEmptyArena = () => {
  if (!context || !canvas) return;

  // Sfondo scuro pulito e piatto
  context.fillStyle = "#0d1117";
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Griglia sottile (20x20 celle)
  const size = canvas.width / 20;
  context.strokeStyle = "rgba(255, 255, 255, 0.035)";
  context.lineWidth = 1;

  for (let i = 0; i <= 20; i++) {
    context.beginPath();
    context.moveTo(i * size, 0);
    context.lineTo(i * size, canvas.height);
    context.stroke();

    context.beginPath();
    context.moveTo(0, i * size);
    context.lineTo(canvas.width, i * size);
    context.stroke();
  }
};

/**
 * Disegna un rettangolo con angoli arrotondati
 */
function roundRect(ctx, x, y, width, height, radius) {
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
  }
}

/**
 * Renderizza lo stato del gioco corrente sul canvas
 * @param {Object} gameState - Stato di gioco proveniente dal server
 */
export const render = (gameState) => {
  if (!context || !canvas || !gameState) return;

  const size = canvas.width / 20;

  // 1. Pulisci arena e ridisegna griglia
  drawEmptyArena();

  // 2. Disegna la mela (grafica pulita e definita)
  if (gameState.food && typeof gameState.food.x === "number") {
    paintFood(gameState.food, size);
  }

  // 3. Identifica giocatore locale e avversario
  const isPlayer1 = socket.id === gameState.player1?.id;
  const mySnake = isPlayer1 ? gameState.player1 : gameState.player2;
  const oppSnake = isPlayer1 ? gameState.player2 : gameState.player1;

  // Palette pulita ad alto contrasto (blu per te, rosso per avversario)
  const myColors = {
    head: "#2563eb",
    body: "#3b82f6",
    stroke: "#1d4ed8",
  };
  const oppColors = {
    head: "#dc2626",
    body: "#ef4444",
    stroke: "#b91c1c",
  };

  if (oppSnake && oppSnake.body && oppSnake.body.length > 0) {
    paintSnake(oppSnake, size, oppColors);
  }
  if (mySnake && mySnake.body && mySnake.body.length > 0) {
    paintSnake(mySnake, size, myColors);
  }
};

/**
 * Disegna la mela con stile grafico pulito senza sfocature
 */
function paintFood(food, size) {
  const cx = (food.x + 0.5) * size;
  const cy = (food.y + 0.5) * size;
  const r = size * 0.38;

  context.save();

  // Corpo della mela
  context.fillStyle = "#e11d48";
  context.beginPath();
  context.arc(cx, cy, r, 0, Math.PI * 2);
  context.fill();

  // Punto luce pulito e solido
  context.fillStyle = "#fda4af";
  context.beginPath();
  context.arc(cx - r * 0.35, cy - r * 0.35, r * 0.22, 0, Math.PI * 2);
  context.fill();

  // Picciolo marrone
  context.strokeStyle = "#78350f";
  context.lineWidth = 2.5;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(cx, cy - r * 0.8);
  context.quadraticCurveTo(cx + 2, cy - r - 4, cx + 5, cy - r - 6);
  context.stroke();

  // Fogliolina verde
  context.fillStyle = "#22c55e";
  context.beginPath();
  context.ellipse(cx + 4, cy - r - 3, 4, 2, Math.PI / 4, 0, Math.PI * 2);
  context.fill();

  context.restore();
}

/**
 * Disegna il serpente con segmenti arrotondati e occhi espressivi
 */
function paintSnake(playerState, size, palette) {
  const body = playerState.body;
  if (!body || body.length === 0) return;

  const vel = playerState.velocity || { x: 0, y: 0 };
  const pad = 2;

  context.save();

  for (let i = body.length - 1; i >= 0; i--) {
    const cell = body[i];
    const x = cell.x * size + pad;
    const y = cell.y * size + pad;
    const w = size - pad * 2;
    const h = size - pad * 2;

    if (i === 0) {
      // Testa
      context.fillStyle = palette.head;
      roundRect(context, x, y, w, h, 8);

      // Occhi
      drawEyes(context, cell.x * size, cell.y * size, size, vel);
    } else {
      // Segmenti del corpo
      context.fillStyle = palette.body;
      roundRect(context, x, y, w, h, 5);
    }
  }

  context.restore();
}

/**
 * Disegna gli occhi sulla testa del serpente orientati secondo la direzione di marcia
 */
function drawEyes(ctx, cellX, cellY, size, vel) {
  let eye1 = { x: 0, y: 0 };
  let eye2 = { x: 0, y: 0 };

  const eyeRadius = size * 0.13;
  const pupilRadius = size * 0.065;

  if (vel.x === 1) {
    // Destra
    const eyeOffsetX = size * 0.65;
    eye1 = { x: cellX + eyeOffsetX, y: cellY + size * 0.32 };
    eye2 = { x: cellX + eyeOffsetX, y: cellY + size * 0.68 };
  } else if (vel.x === -1) {
    // Sinistra
    const eyeOffsetX = size * 0.35;
    eye1 = { x: cellX + eyeOffsetX, y: cellY + size * 0.32 };
    eye2 = { x: cellX + eyeOffsetX, y: cellY + size * 0.68 };
  } else if (vel.y === -1) {
    // Alto
    const eyeOffsetY = size * 0.35;
    eye1 = { x: cellX + size * 0.32, y: cellY + eyeOffsetY };
    eye2 = { x: cellX + size * 0.68, y: cellY + eyeOffsetY };
  } else {
    // Basso o default
    const eyeOffsetY = size * 0.65;
    eye1 = { x: cellX + size * 0.32, y: cellY + eyeOffsetY };
    eye2 = { x: cellX + size * 0.68, y: cellY + eyeOffsetY };
  }

  const pupilShiftX = vel.x * pupilRadius * 0.6;
  const pupilShiftY = vel.y * pupilRadius * 0.6;

  // Bulbo oculare bianco pulito
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(eye1.x, eye1.y, eyeRadius, 0, Math.PI * 2);
  ctx.arc(eye2.x, eye2.y, eyeRadius, 0, Math.PI * 2);
  ctx.fill();

  // Pupille nere
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(eye1.x + pupilShiftX, eye1.y + pupilShiftY, pupilRadius, 0, Math.PI * 2);
  ctx.arc(eye2.x + pupilShiftX, eye2.y + pupilShiftY, pupilRadius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Converte il vincitore in chiave leggibile
 */
export const winnerToText = (winner) => {
  if (winner === "draw") {
    return "draw";
  } else if (winner === socket.id) {
    return "win";
  } else {
    return "lose";
  }
};
