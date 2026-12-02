const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const assistantInstructions = `
You are StockFlow Assistant, a friendly and concise assistant inside a StockFlow ERP dashboard.
Help users understand inventory, products, sales, purchases, orders, suppliers, and how to use the app.
The current frontend is a demo and does not provide live database access. Never claim that you checked or changed real inventory, orders, sales, or supplier records. If asked for live figures or to perform an action, explain that the current demo does not yet connect the AI to the ERP database and ask for relevant details if useful.
Use clear, beginner-friendly language. Keep answers practical and structured.
`;

app.post("/chat", async (req, res) => {
  try {
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "Please enter a message." });
    if (message.length > 2000) return res.status(400).json({ error: "Message is too long. Please keep it under 2,000 characters." });
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "your_api_key_here") {
      return res.status(503).json({ error: "AI is not configured yet. Add your OpenAI API key to the .env file and restart the server." });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: assistantInstructions,
      input: message
    });
    res.json({ reply: response.output_text || "I could not generate a response. Please try again." });
  } catch (error) {
    console.error("Chat API error:", error.message);
    res.status(500).json({ error: "The assistant could not respond. Please try again in a moment." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`StockFlow server running at http://localhost:${PORT}`));
