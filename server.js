const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve static HTML/JS files from "public" folder
app.use(express.static("public"));

// Broadcast helper
function broadcast(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// Generate random number every 60s
setInterval(() => {
  const randomNum = Math.floor(Math.random() * (50 - 20 + 1)) + 20;
  const payload = { value: randomNum, timestamp: new Date() };
  console.log("Sending:", payload);
  broadcast(payload);
}, 60 * 1000);

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.send(JSON.stringify({ message: "Connected to WebSocket server" }));
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
