import express from "express";
import authRouter from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.json({
    msg: "this is the get method",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/messages", messageRoutes);

export default app;
