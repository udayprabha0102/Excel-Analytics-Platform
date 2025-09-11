// server-backend/routes/ai.js
const express = require("express");
const OpenAI = require("openai");
const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Helper: compact the data before sending to the model
function compactData(data) {
  if (Array.isArray(data)) {
    // create small summary: total, role counts and a small sample
    const total = data.length;
    const roleCounts = data.reduce((acc, u) => {
      const r = u.role || "unknown";
      acc[r] = (acc[r] || 0) + 1;
      return acc;
    }, {});
    const sample = data.slice(-10).map((u) => ({
      name: u.name || "",
      email: u.email ? "[redacted]" : "",
      role: u.role || "",
      createdAt: u.createdAt || "",
    }));
    return { total, roleCounts, sample };
  }
  // if it's an object already, return as-is
  return data;
}

/**
 * POST /api/ai/summarize
 * body: { data: <array|object> }
 */
router.post("/summarize", async (req, res) => {
  try {
    const { data } = req.body;
    if (!data) return res.status(400).json({ error: "No data provided" });

    // Make a compact payload (avoid sending full PII or huge arrays)
    const compact = compactData(data);
    let text = JSON.stringify(compact);

    // Keep the prompt size reasonable (truncate if needed)
    if (text.length > 15000) text = text.slice(0, 15000) + "...(truncated)";

    const prompt = [
      {
        role: "system",
        content:
          "You are an analytics assistant. Produce a concise human-readable summary (3-6 bullets), the top 3 insights, and one recommended action. Keep it short and actionable.",
      },
      { role: "user", content: `Data: ${text}\n\nPlease summarize.` },
    ];

    // NOTE: choose `chat.completions` or `responses` based on SDK version.
    // This example uses chat completions which is available in the official SDK.
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: prompt,
      max_tokens: 350,
      temperature: 0.2,
    });

    // Extract text (SDK returns choices[0].message.content for chat completions)
    const summary =
      completion?.choices?.[0]?.message?.content ??
      "No summary returned (empty response)";

    res.json({ summary });
  } catch (err) {
    console.error("AI summarize error:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
});

module.exports = router;
