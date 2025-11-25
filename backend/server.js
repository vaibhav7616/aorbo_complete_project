// backend/server.js
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// POST /api/trek-info
// Input: { place: "Coorg" }
// Output: { description, highlights[], relatedTreks[] }
app.post("/api/trek-info", async (req, res) => {
  const { place } = req.body;
  if (!place) return res.status(400).json({ error: "place is required" });

  try {
    const prompt = `
You are an Indian trekking expert and travel planner.

User searched for: "${place}"

Generate the following:
1. Description: 4–5 engaging lines about trekking or travel in this place or combo.
2. Highlights: 5–6 unique highlights (short bullet points).
3. Related Treks / Combos: 5 related treks or combos, based on geography or travel theme.

Format the response in strict JSON only:
{
  "description": "string",
  "highlights": ["point1", "point2", "point3"],
  "relatedTreks": [
    {"name": "string", "region": "string", "note": "string"}
  ]
}

Use the knowledge of Indian trekking and travel operators.
    `;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    const text =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    let json;
    try {
      json = JSON.parse(text);
    } catch (err) {
      console.error("Parsing error:", err);
      return res.status(500).json({ error: "Invalid JSON from Gemini", raw: text });
    }

    res.json(json);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch from Gemini" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Gemini backend running on port ${PORT}`));
