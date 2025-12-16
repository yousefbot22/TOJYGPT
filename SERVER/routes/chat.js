import express from "express";
import jwt from "jsonwebtoken";
import OpenAI from "openai";
import Chat from "../models/Chat.js";

const router = express.Router();
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/", async (req, res) => {
  const token = req.headers.authorization;
  const data = jwt.verify(token, process.env.JWT_SECRET);

  const { message } = req.body;

  await Chat.create({ userId: data.id, role: "user", text: message });

  const completion = await ai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content:
          "أنت TOJYGPT، ذكاء اصطناعي تعليمي، تشرح ببساطة، خطوة خطوة، وبأمثلة"
      },
      { role: "user", content: message }
    ]
  });

  const reply = completion.choices[0].message.content;

  await Chat.create({ userId: data.id, role: "bot", text: reply });

  res.json({ reply });
});

export default router;
