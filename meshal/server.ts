import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || "";

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Endpoint for AI Game Recommendations & Assistant
  app.post("/api/ai/recommend", async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          success: false,
          error: "مفتاح GEMINI_API_KEY غير مهيأ على الخادم.",
        });
      }

      const { query, preferences } = req.body || {};

      const prompt = `المستخدم يبحث عن ألعاب أو حسابات رقمية في متجر Nexus Accounts.
استعلام المستخدم: "${query || 'أرني أفضل الحسابات الموصى بها'}"
التفضيلات: ${JSON.stringify(preferences || {})}.
قم بتقديم توصيات ذكية، وصف قصير مشوق، والمنصة المناسبة (Steam, Epic Games, PlayStation, Valorant, Xbox)، ولماذا تناسب المستخدم، باللغة العربية بأسلوب راقي وجذاب.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "أنت مساعد ذكي ومحترف لمتجر حسابات الألعاب الرقمية Nexus Accounts. تقدم توصيات دقيقة، مساعدة في اختيار الحسابات والألعاب، ومعلومات تقنية بأسلوب تفاعلي جذاب باللغة العربية الفصحى الواضحة.",
        },
      });

      res.json({ success: true, recommendation: response.text || "" });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({
        success: false,
        error: error?.message || "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
