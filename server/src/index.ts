import express, { Request, Response } from "express";
import authRouter from "./routes/auth.router";
import chatRouter from "./routes/chat.router";
import dotenv from "dotenv";
import { authenticate } from "./middlewares/auth.middleware";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Bolt Clone Backend!");
});

app.use("/auth", authRouter);
app.use("/chat", authenticate, chatRouter);

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
