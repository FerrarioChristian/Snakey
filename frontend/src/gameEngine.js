import { socket } from "./socket.js";

let canvas;
let context;
let keyListenerAttached = false;

// Mappa tasti WASD e frecce verso i valori attesi dal backend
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
    // Evita che i tasti freccia e spazio facciano scrollare la pagina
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
 * Disegna la griglia di sfondo dell'arena
 */
const drawEmptyArena = () => {
  if (!context || !canvas) return;

  // Sfondo scuro cyberpunk
  context.fillStyle = "#090d1a";
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Griglia sottile (20x20 celle)
  const size = canvas.width / 20;
  context.strokeStyle = "rgba(255, 255, 255, 0.04)";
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
 * Disegna un rettangolo con angoli arrotondati (con fallback)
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

  // 2. Disegna Cibo (mela con bagliore e fogliolina verde)
  if (gameState.food && typeof gameState.food.x === "number") {
    paintFood(gameState.food, size);
  }

  // 3. Determina chi è il giocatore locale e l'avversario
  const isPlayer1 = socket.id === gameState.player1?.id;
  const mySnake = isPlayer1 ? gameState.player1 : gameState.player2;
  const oppSnake = isPlayer1 ? gameState.player2 : gameState.player1;

  // Palette colori: il giocatore locale è sempre Blue Cyan, l'avversario è Coral Red
  const myColors = {
    head: "#00F2FE",
    body: "#00C9FF",
    glow: "rgba(0, 242, 254, 0.45)",
  };
  const oppColors = {
    head: "#FF6B6B",
    body: "#FF4B2B",
    glow: "rgba(255, 75, 43, 0.45)",
  };

  // Disegna l'avversario e poi il giocatore locale (così la testa locale è in primo piano)
  if (oppSnake && oppSnake.body && oppSnake.body.length > 0) {
    paintSnake(oppSnake, size, oppColors);
  }
  if (mySnake && mySnake.body && mySnake.body.length > 0) {
    paintSnake(mySnake, size, myColors);
  }
};

/**
 * Disegna la mela luminosa
 */
function paintFood(food, size) {
  const cx = (food.x + 0.5) * size;
  const cy = (food.y + 0.5) * size;
  const r = size * 0.38;

  context.save();

  // Bagliore neon
  context.shadowColor = "#FF4757";
  context.shadowBlur = 18;

  // Corpo della mela con sfumatura radiale
  const grad = context.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  grad.addColorStop(0, "#FF8E8E");
  grad.addColorStop(0.65, "#FF3838");
  grad.addColorStop(1, "#B31217");

  context.fillStyle = grad;
  context.beginPath();
  context.arc(cx, cy, r, 0, Math.PI * 2);
  context.fill();

  context.shadowBlur = 0;

  // Picciolo marrone
  context.strokeStyle = "#8D6E63";
  context.lineWidth = 2.5;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(cx, cy - r * 0.85);
  context.quadraticCurveTo(cx + 3, cy - r - 4, cx + 5, cy - r - 6);
  context.stroke();

  // Fogliolina verde
  context.fillStyle = "#2ECC71";
  context.beginPath();
  context.ellipse(cx + 4, cy - r - 3, 4, 2, Math.PI / 4, 0, Math.PI * 2);
  context.fill();

  context.restore();
}

/**
 * Disegna un serpente con segmenti arrotondati e occhi orientati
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
      context.shadowColor = palette.glow;
      context.shadowBlur = 14;
      context.fillStyle = palette.head;
      roundRect(context, x, y, w, h, 10);
      context.shadowBlur = 0;

      // Occhi espressivi
      drawEyes(context, cell.x * size, cell.y * size, size, vel);
    } else {
      // Corpo
      const progress = i / body.length;
      context.fillStyle = palette.body;
      context.globalAlpha = Math.max(0.6, 1 - progress * 0.4);
      const segRadius = Math.max(4, 8 - progress * 4);
      roundRect(context, x, y, w, h, segRadius);
      context.globalAlpha = 1.0;
    }
  }

  context.restore();
}

/**
 * Disegna gli occhi sulla testa del serpente orientati secondo la velocità
 */
function drawEyes(ctx, cellX, cellY, size, vel) {
  let eye1 = { x: 0, y: 0 };
  let eye2 = { x: 0, y: 0 };

  const eyeRadius = size * 0.14;
  const pupilRadius = size * 0.07;

  if (vel.x === 1) {
    // Rivolto a destra
    const eyeOffsetX = size * 0.65;
    eye1 = { x: cellX + eyeOffsetX, y: cellY + size * 0.3 };
    eye2 = { x: cellX + eyeOffsetX, y: cellY + size * 0.7 };
  } else if (vel.x === -1) {
    // Rivolto a sinistra
    const eyeOffsetX = size * 0.35;
    eye1 = { x: cellX + eyeOffsetX, y: cellY + size * 0.3 };
    eye2 = { x: cellX + eyeOffsetX, y: cellY + size * 0.7 };
  } else if (vel.y === -1) {
    // Rivolto in alto
    const eyeOffsetY = size * 0.35;
    eye1 = { x: cellX + size * 0.3, y: cellY + eyeOffsetY };
    eye2 = { x: cellX + size * 0.7, y: cellY + eyeOffsetY };
  } else {
    // Rivolto in basso (o default)
    const eyeOffsetY = size * 0.65;
    eye1 = { x: cellX + size * 0.3, y: cellY + eyeOffsetY };
    eye2 = { x: cellX + size * 0.7, y: cellY + eyeOffsetY };
  }

  const pupilShiftX = vel.x * pupilRadius * 0.7;
  const pupilShiftY = vel.y * pupilRadius * 0.7;

  // Bulbo oculare bianco
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(eye1.x, eye1.y, eyeRadius, 0, Math.PI * 2);
  ctx.arc(eye2.x, eye2.y, eyeRadius, 0, Math.PI * 2);
  ctx.fill();

  // Pupille nere
  ctx.fillStyle = "#111111";
  ctx.beginPath();
  ctx.arc(eye1.x + pupilShiftX, eye1.y + pupilShiftY, pupilRadius, 0, Math.PI * 2);
  ctx.arc(eye2.x + pupilShiftX, eye2.y + pupilShiftY, pupilRadius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Converte il vincitore in testo o chiave identificativa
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
