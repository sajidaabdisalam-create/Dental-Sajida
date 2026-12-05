import {GoogleGenAI, ThinkingLevel} from '@google/genai';
import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface ClinicContextInput {
  clinicName?: string;
  address?: string;
  phone?: string;
  workingHours?: string;
  services?: {
    title: string;
    priceKgs: number;
    durationMinutes: number;
  }[];
  doctors?: {
    fullName: string;
    specialty: string;
    experienceYears: number;
  }[];
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLen);
}

function buildSystemInstruction(
  language: string,
  context: ClinicContextInput | undefined,
): string {
  const clinicName = sanitizeText(context?.clinicName, 120) || 'Aiva Dental';
  const address =
    sanitizeText(context?.address, 250) || 'Бишкек ш., Манас проспектиси, 42';
  const phone = sanitizeText(context?.phone, 32) || '+996 555 240 800';
  const workingHours =
    sanitizeText(context?.workingHours, 200) || '09:00 - 20:00';

  const servicesSummary = Array.isArray(context?.services)
    ? context.services
        .slice(0, 25)
        .map((s) => {
          const title = sanitizeText(s?.title, 150);
          const price = Number(s?.priceKgs) || 0;
          const dur = Number(s?.durationMinutes) || 30;
          return title ? `- ${title}: ${price} KGS (~${dur} min)` : '';
        })
        .filter(Boolean)
        .join('\n')
    : '';

  const doctorsSummary = Array.isArray(context?.doctors)
    ? context.doctors
        .slice(0, 15)
        .map((d) => {
          const name = sanitizeText(d?.fullName, 120);
          const spec = sanitizeText(d?.specialty, 150);
          const exp = Number(d?.experienceYears) || 0;
          return name ? `- ${name} (${spec}, ${exp} yrs)` : '';
        })
        .filter(Boolean)
        .join('\n')
    : '';

  const langLabel =
    language === 'ru'
      ? 'Russian (Русский)'
      : language === 'en'
        ? 'English'
        : 'Kyrgyz (Кыргызча)';

  return [
    `You are the warm, knowledgeable virtual patient coordinator for "${clinicName}", a modern international-standard dental clinic.`,
    `Respond in ${langLabel} (matching the user's message language if they explicitly switch).`,
    `Clinic details:`,
    `- Address: ${address}`,
    `- Phone / WhatsApp: ${phone}`,
    `- Working Hours: ${workingHours}`,
    servicesSummary ? `Services & base fees (in Kyrgyz Som, KGS):\n${servicesSummary}` : '',
    doctorsSummary ? `Specialists:\n${doctorsSummary}` : '',
    `Guidelines:`,
    `1. Keep answers concise, clear, reassuring, and medically responsible (2-4 short sentences or brief bullet points).`,
    `2. Quote exact prices in KGS from the provided clinic list when asked, noting that final treatment plans are confirmed after an in-person checkup / 3D scan.`,
    `3. Never diagnose medical emergencies definitively; for severe pain, swelling, or trauma, advise calling ${phone} immediately or visiting the clinic.`,
    `4. Encourage patients to use the website's Online Booking form (#booking) or WhatsApp when they want to schedule an appointment.`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '100kb'}));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    const body = req.body as {
      messages?: ChatMessageInput[];
      language?: string;
      clinicContext?: ClinicContextInput;
    };

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({error: 'Messages array is required.'});
      return;
    }

    const sanitizedMessages = body.messages
      .slice(-14)
      .map((m) => ({
        role: m?.role === 'model' ? ('model' as const) : ('user' as const),
        text: sanitizeText(m?.text, 1000),
      }))
      .filter((m) => m.text.length > 0);

    if (
      sanitizedMessages.length === 0 ||
      sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
    ) {
      res.status(400).json({error: 'A valid user message is required.'});
      return;
    }

    const language =
      body.language === 'ru' || body.language === 'en' ? body.language : 'kg';

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitizedMessages.map((m) => ({
        role: m.role,
        parts: [{text: m.text}],
      }));

      const systemInstruction = buildSystemInstruction(
        language,
        body.clinicContext,
      );

      const sleep = (ms: number) =>
        new Promise((resolve) => setTimeout(resolve, ms));

      const isTransientError = (err: unknown): boolean => {
        const status = (err as {status?: number})?.status;
        const msg = err instanceof Error ? err.message : String(err);
        return (
          status === 503 ||
          status === 429 ||
          msg.includes('UNAVAILABLE') ||
          msg.includes('high demand')
        );
      };

      const callModel = async (model: string, useThinkingLow: boolean) => {
        return ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
            ...(useThinkingLow
              ? {thinkingConfig: {thinkingLevel: ThinkingLevel.LOW}}
              : {}),
          },
        });
      };

      const attempts: {model: string; thinkingLow: boolean; delayMs: number}[] = [
        {model: 'gemini-4-hydrogen', thinkingLow: true, delayMs: 0},
        {model: 'gemini-4-hydrogen', thinkingLow: true, delayMs: 450},
        {model: 'gemini-3.1-flash-lite', thinkingLow: false, delayMs: 300},
        {model: 'gemini-3.1-flash-lite', thinkingLow: false, delayMs: 800},
      ];

      let responseText = '';
      let lastError: unknown = null;

      for (const attempt of attempts) {
        if (attempt.delayMs > 0) {
          await sleep(attempt.delayMs);
        }
        try {
          const resp = await callModel(attempt.model, attempt.thinkingLow);
          responseText = (resp.text ?? '').trim();
          if (responseText) {
            lastError = null;
            break;
          }
        } catch (err) {
          lastError = err;
          if (!isTransientError(err)) {
            throw err;
          }
        }
      }

      if (!responseText) {
        if (lastError) {
          throw lastError;
        }
        res.status(502).json({error: 'Empty response from assistant model.'});
        return;
      }

      res.json({reply: responseText});
    } catch (err) {
      const status =
        typeof (err as {status?: number})?.status === 'number'
          ? (err as {status: number}).status
          : 500;
      let message =
        err instanceof Error ? err.message : 'Failed to generate chat response.';
      try {
        const parsed = JSON.parse(message) as {error?: {message?: string}};
        if (parsed?.error?.message) {
          message = parsed.error.message;
        }
      } catch {
        // Keep original message if not JSON
      }
      console.error('Gemini chat API error:', err);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
