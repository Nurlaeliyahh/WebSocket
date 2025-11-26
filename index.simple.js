const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 6788 });

console.log("WebSocket server running");

let clients = new Set();

wss.on("connection", (ws) => {
  console.log("Client connected");
  clients.add(ws);

  ws.on("message", (message) => {
    console.log("Received:", message.toString());

    for (let client of clients) {
      if (client.readyState == WebSocket.OPEN) {
        client.send(message.toString());
      }
    }
  });

  ws.on("close", () => {
    console.log("Client disconnected");
    clients.delete(ws);
  });
});
