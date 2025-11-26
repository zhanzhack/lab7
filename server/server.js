const express = require("express");
const cors = require("cors");
const WebSocket = require("ws");

const app = express();
app.use(cors()); // дозволяє запити з React Native

const enemyTypes = ["Ork", "Goblin", "Troll"];

// HTTP: генеруємо випадкового ворога
app.get("/enemy", (req, res) => {
  const enemy = {
    enemyType: enemyTypes[Math.floor(Math.random() * enemyTypes.length)],
    strength: Math.floor(Math.random() * 5) + 1,
    stamina: Math.floor(Math.random() * 15) + 5,
  };
  res.json(enemy);
});

// Запускаємо сервер HTTP
const server = app.listen(3000, () => {
  console.log("HTTP server running on http://localhost:3000");
});

// WebSocket для випадкових подій
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("WebSocket connected");

  const interval = setInterval(() => {
    // Випадкова подія для ворога
    const eventType = Math.random() > 0.5 ? "strengthBoost" : "staminaBoost";
    const value = Math.floor(Math.random() * 3) + 1;

    ws.send(JSON.stringify({ type: eventType, value }));
  }, 5000); // кожні 5 секунд

  ws.on("close", () => {
    clearInterval(interval);
    console.log("WebSocket disconnected");
  });
});
