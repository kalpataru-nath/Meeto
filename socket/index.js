import { Server } from "socket.io";
import http from "http";
import dotenv from "dotenv";
import { v4 as uuid } from "uuid";
dotenv.config();
const server = http.createServer();
const io = new Server(server, { cors: { origin: "*" } });
const waitingQueue = [];
const activePairs = new Map();
io.on("connection", (socket) => {
  console.log(socket.id);
  if (waitingQueue.includes(socket.id)) return;
  socket.on("start", () => {
    if (waitingQueue.length > 0) {
      const partner = waitingQueue.shift();
      const roomId = uuid();
      activePairs.set(partner, socket.id);
      activePairs.set(socket.id, partner);
      socket.emit("matched", { roomId });
      socket.to(partner).emit("matched", { roomId });
    } else {
      waitingQueue.push(socket.id);
      socket.emit("waiting");
    }
  });
  socket.on("next", () => {
    handleLeave(socket.id);
  });
  socket.on("disconnect", () => {
    handleLeave(socket.id);
  });
  function handleLeave(id) {
    // remove from waiting queue
    const index = waitingQueue.indexOf(id);
    if (index != -1) waitingQueue.splice(index, 1);
    const partner = activePairs.get(id);
    if (partner) io.to(partner).emit("partner_left");
    activePairs.delete(id);
    activePairs.delete(partner);
  }
});
const port = process.env.PORT || 4000;
server.listen(port, () => {
  console.log(`Server is running ${port}`);
});
