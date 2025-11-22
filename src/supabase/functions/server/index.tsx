import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-b149152e/health", (c) => {
  return c.json({ status: "ok" });
});

app.get("/make-server-b149152e/progress/:userId", async (c) => {
  const userId = c.req.param("userId");
  try {
    const data = await kv.get(`progress:${userId}`);
    return c.json(data || { completedLessons: [], completedProblems: [] });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.post("/make-server-b149152e/progress/:userId", async (c) => {
  const userId = c.req.param("userId");
  try {
    const body = await c.req.json();
    await kv.set(`progress:${userId}`, body);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.post("/make-server-b149152e/ai/generate", async (c) => {
  try {
    const { prompt } = await c.req.json();
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    
    if (!apiKey) {
      return c.json({ error: "Gemini API key not configured" }, 500);
    }

    // Using gemini-1.5-flash as it is the latest generally available version
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    console.log("Requesting Gemini API:", url.replace(apiKey, "HIDDEN_KEY"));
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", response.status, errorText);
      return c.json({ error: `Gemini API error: ${response.status} - ${errorText} (Model: gemini-1.5-flash)` }, 500);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";
    
    return c.json({ text });
  } catch (error) {
    console.error("Server AI Error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);
