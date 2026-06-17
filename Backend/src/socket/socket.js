import { Server } from "socket.io";
import jwt from "jsonwebtoken";

let io;

// Store online users
const onlineUsers = new Map();

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("unauthorized"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      socket.user = decoded;

      next();
    } catch {
      return next(new Error("invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user.userId;

    console.log("user connected", userId);

    // Store online user
    onlineUsers.set(userId, socket.id);

    console.log("online users:", onlineUsers);

    // Broadcast online users
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));

    // =========================
    // Typing Indicator
    // =========================

    socket.on("typing", ({ receiverId }) => {
      const receiverSocketId = onlineUsers.get(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("userTyping", {
          userId,
        });
      }
    });

    socket.on("stopTyping", ({ receiverId }) => {
      const receiverSocketId = onlineUsers.get(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("userStopTyping", {
          userId,
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("user disconnected", userId);

      onlineUsers.delete(userId);

      console.log("online users:", onlineUsers);

      // Broadcast updated online users
      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });
  });

  return io;
};

export const getIO = () => io;

export { onlineUsers };
