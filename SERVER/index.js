import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./db.js";
import auth from "./routes/auth.js";
import chat from "./routes/chat.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", auth);
app.use("/chat", chat);

app.listen(3000, () => console.log("🚀 TOJYGPT Server Ready"));
