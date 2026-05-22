/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini SDK Setup
const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// WhatsApp Notification Simulation
app.post("/api/notifications/whatsapp", async (req, res) => {
  const { phone, message } = req.body;
  console.log(`[WhatsApp Mock] Sending to ${phone}: ${message}`);
  // In a real app, you would fetch(TWILIO_URL, ...)
  res.json({ success: true, message: "Notification queued (mocked)" });
});

// Email Notification Simulation
app.post("/api/notifications/email", async (req, res) => {
  const { email, subject, body } = req.body;
  console.log(`[Email Mock] Sending to ${email}: [${subject}] ${body}`);
  res.json({ success: true, message: "Email sent (mocked)" });
});

// Gemini Content Help for Blog/News
app.post("/api/gemini/suggest-news", async (req, res) => {
  try {
    const { topic } = req.body;
    const response = await genAI.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Tuliskan draf artikel berita pendek tentang kegiatan sekolah TK dengan topik: ${topic}. Gunakan nada yang ceria dan informatif untuk orang tua.`,
    });
    res.json({ suggestion: response.text });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// Vite Middleware for Dev, Static Serving for Prod
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
