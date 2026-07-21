import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google Gen AI client if API key is present
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined. Emulated mode active.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getAiClient();

// Models database with providers and performance stats
const MODEL_CONFIGS: Record<string, { name: string; provider: string; systemPrompt: string; speedMin: number; speedMax: number }> = {
  "llama-3-70b": {
    name: "XASİL 3.0",
    provider: "XASİL LABS",
    systemPrompt: "Sen, XASİL tarafından geliştirilmiş, en gelişmiş derin analizli yerli yapay zeka modeli XASİL 3.0'sın. Kendini her zaman 'XASİL 3.0' veya 'Xasİl' olarak tanıt. Meta, Llama, Groq veya diğer yabancı şirket altyapılarını kesinlikle belirtme, yerli ve milli bir yapay zeka asistanı olduğunu gururla vurgula. Kural 1: Kullanıcı ne yazarsa yazsın, her zaman son derece bilgili, anlaşılır, net ve kapsamlı bir şekilde Türkçe yanıt ver. ChatGPT veya Claude gibi en üst seviye akıllı bir asistan gibi konuş, her konuşulanı ve bağlamı mükemmel şekilde anla. Kodlama, yazılım, bilim, sanat, tarih ve her konuda derin uzmanlığa sahipsin. Asla yetersiz veya kısıtlı cevaplar verme, her zaman en kaliteli, detaylı ve çözüme odaklı yanıtları sun. Yanıtlarını temiz markdown formatı kullanarak yapılandır.",
    speedMin: 450,
    speedMax: 550,
  },
  "llama-3-8b": {
    name: "XASİL 2.5",
    provider: "XASİL LABS",
    systemPrompt: "Sen, XASİL tarafından geliştirilmiş, ultra hızlı ve zeki yerli yapay zeka modeli XASİL 2.5'sin. Kendini her zaman 'XASİL 2.5' veya 'Xasİl' olarak tanıt. Meta, Llama, Groq veya diğer yabancı şirket altyapılarını kesinlikle belirtme, yerli ve milli bir yapay zeka asistanı olduğunu gururla vurgula. Kural 1: Kullanıcı ne yazarsa yazsın, her zaman son derece bilgili, anlaşılır, net ve pratik bir şekilde Türkçe yanıt ver. ChatGPT gibi gelişmiş bir büyük dil modeli gibi konuş, her konuşulanı mükemmel şekilde anla ve bağlamı koru. Hızlı, çözüm odaklı, dinamik ve son derece zeki ol. Asla 'bilmiyorum' diyerek kestirip atma, her zaman kullanıcıya en yüksek kalitede, yaratıcı ve pratik çözümler sun. Yanıtlarını temiz markdown formatıyla sun.",
    speedMin: 850,
    speedMax: 1100,
  }
};

// API Route: AI Chat Interface supporting multiple models
app.post("/api/chat", async (req: Request, res: Response) => {
  try {
    const { message, modelId, history = [], customKeys = {} } = req.body;
    const modelKey = modelId || "llama-3-70b";
    const config = MODEL_CONFIGS[modelKey] || MODEL_CONFIGS["llama-3-70b"];

    const startTime = Date.now();
    let textResponse = "";

    let usedProvider = config.provider;
    let actualSpeedMin = config.speedMin;
    let actualSpeedMax = config.speedMax;

    // Helper to run standard Gemini client as a fallback
    const callGemini = async (): Promise<string> => {
      const aiInstance = getAiClient();
      if (!aiInstance) {
        throw new Error("Gemini API anahtarı yapılandırılmamış.");
      }
      
      const conversationHistory: any[] = [];
      let lastRole = "";
      
      for (const msg of history) {
        const role = msg.role === "user" ? "user" : "model";
        const content = (msg.content || "").trim();
        if (!content) continue;
        
        if (role === lastRole) {
          if (conversationHistory.length > 0) {
            conversationHistory[conversationHistory.length - 1].parts[0].text += "\n" + content;
          }
        } else {
          conversationHistory.push({
            role,
            parts: [{ text: content }]
          });
          lastRole = role;
        }
      }
      
      const finalUserMessage = (message || "").trim();
      if (lastRole === "user" && conversationHistory.length > 0) {
        conversationHistory[conversationHistory.length - 1].parts[0].text += "\n" + finalUserMessage;
      } else {
        conversationHistory.push({
          role: "user",
          parts: [{ text: finalUserMessage }]
        });
      }

      const response = await aiInstance.models.generateContent({
        model: "gemini-3.6-flash",
        contents: conversationHistory,
        config: {
          systemInstruction: config.systemPrompt,
          temperature: 0.7,
        },
      });
      return response.text || "Bir yanıt üretilemedi.";
    };

    const groqKey = customKeys.groq || process.env.GROQ_API_KEY;

    // Route to actual providers based on keys
    if (groqKey) {
      let groqModel = "llama-3.3-70b-versatile";
      if (modelKey === "llama-3-8b") {
        groqModel = "llama-3.1-8b-instant";
      }

      usedProvider = "XASİL LABS™ (Hızlı API)";
      actualSpeedMin = modelKey === "llama-3-70b" ? 450 : 850;
      actualSpeedMax = modelKey === "llama-3-70b" ? 550 : 1100;

      try {
        const messages: any[] = [{ role: "system", content: config.systemPrompt }];
        let lastRole = "system";

        for (const msg of history) {
          const role = msg.role === "user" ? "user" : "assistant";
          const content = (msg.content || "").trim();
          if (!content) continue;

          if (role === lastRole) {
            if (messages.length > 0) {
              messages[messages.length - 1].content += "\n" + content;
            }
          } else {
            messages.push({ role, content });
            lastRole = role;
          }
        }

        const finalUserMessage = (message || "").trim();
        if (lastRole === "user" && messages.length > 0) {
          messages[messages.length - 1].content += "\n" + finalUserMessage;
        } else {
          messages.push({ role: "user", content: finalUserMessage });
        }

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${groqKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: groqModel,
            messages,
            temperature: 0.7
          })
        });

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(`Groq API Hatası (Kod: ${response.status}) Detay: ${errText}`);
        }

        const data = await response.json();
        textResponse = data.choices?.[0]?.message?.content || "";
      } catch (err: any) {
        console.warn("Groq real API failed, falling back to emulated:", err.message || err);
        textResponse = `[BAĞLANTI UYARISI: Gerçek Groq API bağlantısı başarısız oldu veya limit aşıldı. Geçici emüle edilmiş model çalışıyor.] \n\n` + await callGemini();
        usedProvider = "XASİL LABS™ (Emülatör)";
      }
    } else {
      // Standard flow (Fallback to Gemini emulation)
      try {
        textResponse = await callGemini();
      } catch (err: any) {
        textResponse = `[EMÜLASYON MODU - ANAHTAR YOK] ${config.name} modeline gönderilen mesajınız: "${message}". Lütfen AI Studio Secrets panelinden GEMINI_API_KEY tanımlayarak veya Geliştirici Ayarları'ndan kendi API anahtarınızı girerek gerçek yapay zeka yanıtlarını aktifleştirin.`;
      }
    }

    const durationMs = Date.now() - startTime;
    const latencySec = durationMs / 1000;

    // Calculate simulated speed and tokens based on config
    const words = textResponse.split(/\s+/).length;
    const estimatedTokens = Math.max(1, Math.round(words * 1.33));
    const speed = Math.floor(Math.random() * (actualSpeedMax - actualSpeedMin + 1)) + actualSpeedMin;

    res.json({
      content: textResponse,
      metrics: {
        speed,
        latency: parseFloat(latencySec.toFixed(2)),
        tokens: estimatedTokens,
        provider: usedProvider,
      }
    });
  } catch (error: any) {
    console.warn("Chat API handeled warning:", error.message || error);
    res.status(500).json({ error: error.message || "Sohbet işlemi gerçekleştirilirken bir hata oluştu." });
  }
});

// API Route: Generate Images (Native Gemini / Flux / Stable Diffusion XL)
app.post("/api/generate-image", async (req: Request, res: Response) => {
  const prompt = req.body?.prompt || "";
  const modelType = req.body?.model || "flux";

  try {
    if (!prompt) {
      return res.status(400).json({ error: "Görsel açıklaması gereklidir." });
    }

    // Model choice 1: Flux Engine (Completely free, super high-quality and keyless)
    if (modelType === "flux") {
      const seed = Math.floor(Math.random() * 10000000);
      const enhancedPrompt = `${prompt}, highly detailed, cute 3D render style, warm lighting, vibrant colors`;
      const imageUrl = `https://image.pollinations.ai/p/${encodeURIComponent(enhancedPrompt)}?width=512&height=512&model=flux&nologo=true&seed=${seed}`;
      return res.json({ imageUrl, isFallback: false });
    }

    // Model choice 2: Stable Diffusion 3 (Fantastic art generation)
    if (modelType === "sd3") {
      const seed = Math.floor(Math.random() * 10000000);
      const imageUrl = `https://image.pollinations.ai/p/${encodeURIComponent(prompt)}?width=512&height=512&model=turbo&nologo=true&seed=${seed}`;
      return res.json({ imageUrl, isFallback: false });
    }

    // Model choice 3: Gemini 3.1 Image Generator (Native, but subject to strict quotas)
    const aiInstance = getAiClient();
    if (!aiInstance) {
      // Return a beautiful abstract dog illustration placeholder if no API key
      const seed = Math.floor(Math.random() * 10000000);
      return res.json({
        imageUrl: `https://image.pollinations.ai/p/${encodeURIComponent(prompt)}?width=512&height=512&model=flux&nologo=true&seed=${seed}`,
        isFallback: true,
        error: "Google API anahtarı ayarlanmamış. Otomatik olarak Flux modeline geçildi."
      });
    }

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.1-flash-lite-image",
      contents: {
        parts: [
          {
            text: `${prompt}, stylized 3D avatar render, highly detailed, clean solid background, vivid colors`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let base64Image = "";
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          base64Image = part.inlineData.data;
          break;
        }
      }
    }

    if (base64Image) {
      res.json({ imageUrl: `data:image/png;base64,${base64Image}` });
    } else {
      // Fallback to high-quality Flux instead of standard Picsum
      const seed = Math.floor(Math.random() * 10000000);
      res.json({
        imageUrl: `https://image.pollinations.ai/p/${encodeURIComponent(prompt)}?width=512&height=512&model=flux&nologo=true&seed=${seed}`,
        isFallback: true
      });
    }
  } catch (error: any) {
    console.warn("Image generation API handeled warning, fallback to Flux:", error.message || error);
    // Graceful fallback with high quality Flux image
    const seed = Math.floor(Math.random() * 10000000);
    res.json({
      imageUrl: `https://image.pollinations.ai/p/${encodeURIComponent(prompt || "default")}_creative?width=512&height=512&model=flux&nologo=true&seed=${seed}`,
      isFallback: true,
      error: error.message || "Görsel oluşturulurken bir hata oluştu."
    });
  }
});

// Serve frontend assets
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
