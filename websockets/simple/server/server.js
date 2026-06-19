const { WebSocketServer } = require("ws");

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.send("hello from the server");

  ws.on("message", (data) => {
    console.log("Received:", data.toString());
    ws.send(`Echo: ${data}`);
  });

  ws.on("close", () => console.log("Client disconnected"));
});

console.log("WS server running on ws://localhost:8080");
