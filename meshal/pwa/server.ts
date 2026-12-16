import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.API_KEY || "",
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Endpoint for AI Game Recommendations & Assistant
  app.post("/api/ai/recommend", async (req, res) => {
    try {
      const { query, preferences } = req.body;
      
      const prompt = `المستخدم يبحث عن ألعاب رقمية في متجر Nexus Games. 
      استعلام المستخدم: "${query || 'أرني أفضل الألعاب الموصى بها'}"
      التفضيلات: ${JSON.stringify(preferences || {})}.
      قم بتقديم توصيات ألعاب ذكية، وصف قصير مشوق لكل لعبة، والمنصة المناسبة (PC, PlayStation, Xbox, Nintendo)، ولماذا تناسب المستخدم، باللغة العربية بأسلوب راقي وجذاب.`;

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: prompt,
        system_instruction: "أنت مساعد ذكي ومحترف لمتجر الألعاب الرقمية Nexus Games. تقدم توصيات دقيقة، مساعدة في اختيار الألعاب، ومعلومات تقنية بأسلوب تفاعلي جذاب باللغة العربية الفصحى الواضحة.",
        store: false,
      });

      res.json({ success: true, recommendation: interaction.output_text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ success: false, error: error.message || "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي" });
    }
  });

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });

  app.use(vite.middlewares);

  // Serve static files in production
  app.use(express.static(path.resolve(__dirname, "dist")));

  const port = process.env.PORT || 3000;
  app.listen(Number(port), "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
