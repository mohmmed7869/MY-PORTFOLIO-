import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface GenerateProjectBody {
  prompt?: string;
  lang?: 'ar' | 'en';
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/generate-project', async (req, res) => {
    const body = (req.body || {}) as GenerateProjectBody;
    const rawPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const lang = body.lang === 'en' ? 'en' : 'ar';

    if (!rawPrompt) {
      res.status(400).json({
        error:
          lang === 'ar'
            ? 'يرجى كتابة فكرة المشروع أو اللعبة أولاً.'
            : 'Please enter a project or game idea first.',
      });
      return;
    }

    if (rawPrompt.length > 600) {
      res.status(400).json({
        error:
          lang === 'ar'
            ? 'الوصف طويل جداً، يرجى اختصاره لأقل من 600 حرف.'
            : 'Prompt is too long. Please keep it under 600 characters.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          lang === 'ar'
            ? 'مفتاح GEMINI_API_KEY غير مهيأ بعد في إعدادات Secrets لتشغيل التوليد الحي.'
            : 'GEMINI_API_KEY is not configured in Settings > Secrets yet.',
      });
      return;
    }

    const systemInstruction = `You are an elite frontend creative engineer inside a developer portfolio live playground.
Build a complete, self-contained, single-file HTML5 + CSS + JavaScript interactive application or playable game matching the user's request.
Strict technical & aesthetic rules:
1. Return ONLY valid JSON matching the schema with fields: title, summary, code.
2. "code" MUST be a complete standalone <!DOCTYPE html> document with embedded <style> and <script> that works immediately inside a sandboxed iframe with ZERO external CDN links, ZERO external images, ZERO fetch() calls, and ZERO window.alert/confirm/prompt.
3. Match the portfolio's dark Obsidian & Amber editorial aesthetic: canvas #06070A, elevated card surface #0D0F14, crisp light text #F4F4F5, muted slate text #A1A1AA, subtle borders rgba(255,255,255,0.12), and primary Amber accent #F59E0B (with dark ink #06070A on primary buttons, plus #22C55E green / #EF4444 red only for game/status feedback).
4. Make the generated app genuinely interactive, responsive for both mobile and desktop screens (min-height 100vh centered or clean responsive layout with max-width: 100%; overflow-x: hidden; box-sizing: border-box and clean touch targets >= 40px), and bug-free.
5. Set dir="${lang === 'ar' ? 'rtl' : 'ltr'}" on <html> inside the generated code and write visible UI labels in ${lang === 'ar' ? 'clean natural Arabic' : 'clean English'} matching the user's request.`;

    try {
      let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null =
        null;
      let lastErr: unknown = null;

      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: `Create an interactive web project/game for this request: "${rawPrompt}"`,
            config: {
              systemInstruction,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  title: {
                    type: Type.STRING,
                    description: 'Short clear title of the built app or game.',
                  },
                  summary: {
                    type: Type.STRING,
                    description: 'One concise sentence explaining what was built.',
                  },
                  code: {
                    type: Type.STRING,
                    description:
                      'Complete standalone <!DOCTYPE html> document with inline CSS and JavaScript.',
                  },
                },
                required: ['title', 'summary', 'code'],
              },
            },
          });
          break;
        } catch (err: unknown) {
          lastErr = err;
          const code = (err as { status?: number })?.status;
          if ((code === 503 || code === 429) && attempt < 2) {
            await new Promise((r) => setTimeout(r, 450 * (attempt + 1)));
            continue;
          }
          throw err;
        }
      }

      if (!response) {
        throw lastErr ?? new Error('Generation failed');
      }

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        title?: string;
        summary?: string;
        code?: string;
      };

      if (!parsed.code || !parsed.code.toLowerCase().includes('<html')) {
        res.status(502).json({
          error:
            lang === 'ar'
              ? 'لم يكتمل توليد الكود بشكل صحيح، حاول مرة أخرى.'
              : 'Generated code was incomplete. Please try again.',
        });
        return;
      }

      res.json({
        title: parsed.title || rawPrompt,
        summary: parsed.summary || '',
        code: parsed.code,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Generation failed';
      const status =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error:
          lang === 'ar'
            ? `تعذّر توليد المشروع عبر Gemini API: ${msg}`
            : `Gemini API error: ${msg}`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
