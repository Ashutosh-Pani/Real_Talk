import { io } from "socket.io-client";

let socket = null;

export const connectSocket = (token) => {
  if (socket) {
    return socket;
  }

  socket = io("http://localhost:3000", {
    auth: {
      token,
    },
  });

  socket.on("connect", () => {
    console.log("Socket Connected:", socket.id);
  });

  socket.on("disconnect", () => {
    console.log("Socket Disconnected");
  });

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
