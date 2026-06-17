import dotenv from "dotenv";
import http from "http";
import { initSocket } from "./socket/socket.js";
import app from "../src/app.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

initSocket(server);

server.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
