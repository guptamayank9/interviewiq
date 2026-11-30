require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

(async () => {
  console.log("Model:", process.env.GEMINI_MODEL);
  console.time("gemini");
  try {
    const r = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: "Say hello in 3 words",
    });
    console.log("Reply:", r.text);
  } catch (e) {
    console.error("ERROR:", e.message);
  }
  console.timeEnd("gemini");
})();