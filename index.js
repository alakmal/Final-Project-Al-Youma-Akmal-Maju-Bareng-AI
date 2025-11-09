import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import PromptHelper from "./helper/PromptHelper.js";
import "dotenv/config";

const GEMINI_MODEL = "gemini-2.5-flash";
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const app = express();

// **Set your default Gemini model here:**
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  try {
    if (!Array.isArray(messages)) {
      throw new Error("Messages must be an array");
    }

    const contents = messages.map(({ role, text }) => ({
      role,
      parts: [{ text: new PromptHelper(text).letsPrompt() }],
    }));
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log(`Server ready on http://localhost:3000`));
