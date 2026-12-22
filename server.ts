import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  FALLBACK_GEMINI_MODEL,
  GEMINI_MODEL,
  formatGeminiError,
  getGeminiClient,
  isModelFallbackError,
} from './server/gemini.ts';
import {
  DETECT_RESPONSE_SCHEMA,
  MAX_WORDS,
  countWords,
  getDetectSystemInstruction,
  getHumanizeSystemInstruction,
  getParaphraseSystemInstruction,
  normalizeStyleBreakdown,
} from './server/prompts.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

function validateText(raw: unknown): { ok: true; text: string; words: number } | { ok: false; error: string } {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Please provide text to analyze.' };
  }
  const text = raw.trim();
  if (!text) {
    return { ok: false, error: 'Please enter or paste some text first.' };
  }
  const words = countWords(text);
  if (words > MAX_WORDS) {
    return { ok: false, error: `Text exceeds the ${MAX_WORDS.toLocaleString()} word limit (${words.toLocaleString()} words provided).` };
  }
  return { ok: true, text, words };
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post('/api/detect', async (req: Request, res: Response) => {
  const checked = validateText(req.body?.text);
  if (!checked.ok) {
    res.status(400).json({ error: checked.error });
    return;
  }

  const lang = req.body?.lang === 'hi' ? 'hi' : 'en';

  try {
    const ai = getGeminiClient();
    const requestPayload = {
      input: `Analyze this text sentence-by-sentence for AI-likeness:\n\n"""\n${checked.text}\n"""`,
      system_instruction: getDetectSystemInstruction(lang),
      generation_config: { thinking_level: 'minimal' as const },
      store: false,
      response_format: {
        type: 'text' as const,
        mime_type: 'application/json' as const,
        schema: DETECT_RESPONSE_SCHEMA,
      },
    };

    let interaction;
    try {
      interaction = await ai.interactions.create({ model: GEMINI_MODEL, ...requestPayload });
    } catch (primaryErr) {
      if (GEMINI_MODEL !== FALLBACK_GEMINI_MODEL && isModelFallbackError(primaryErr)) {
        interaction = await ai.interactions.create({ model: FALLBACK_GEMINI_MODEL, ...requestPayload });
      } else {
        throw primaryErr;
      }
    }

    const jsonText = interaction.output_text?.trim();
    if (!jsonText) {
      res.status(502).json({ error: 'Received an empty response from the AI analyzer.' });
      return;
    }

    const parsed = JSON.parse(jsonText);
    const sentences = Array.isArray(parsed.sentences) ? parsed.sentences : [];
    const score = Math.max(0, Math.min(100, Math.round(Number(parsed.overallScore) || 0)));
    const verdict = score >= 50 ? 'ai' : score >= 25 ? 'mixed' : 'human';

    res.json({
      overallScore: score,
      verdict,
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      styleBreakdown: normalizeStyleBreakdown(parsed.styleBreakdown, score, lang),
      patterns: Array.isArray(parsed.patterns) ? parsed.patterns : [],
      sentences,
      sentenceCount: sentences.length,
      wordCount: checked.words,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function streamTextTransform(
  req: Request,
  res: Response,
  systemInstruction: string,
  userPrompt: string,
  thinkingLevel: 'minimal' | 'low' = 'minimal',
) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const sendEvent = (payload: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const ai = getGeminiClient();
    const requestPayload = {
      input: userPrompt,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: thinkingLevel },
      stream: true as const,
      store: false,
    };

    let stream;
    try {
      stream = await ai.interactions.create({ model: GEMINI_MODEL, ...requestPayload });
    } catch (primaryErr) {
      if (GEMINI_MODEL !== FALLBACK_GEMINI_MODEL && isModelFallbackError(primaryErr)) {
        stream = await ai.interactions.create({ model: FALLBACK_GEMINI_MODEL, ...requestPayload });
      } else {
        throw primaryErr;
      }
    }

    let fullText = '';
    for await (const event of stream) {
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        fullText += event.delta.text;
        sendEvent({ type: 'delta', text: event.delta.text });
      }
    }

    if (!fullText.trim()) {
      sendEvent({ type: 'error', error: 'No text was returned. Please try again.' });
    } else {
      sendEvent({ type: 'done', totalWords: countWords(fullText) });
    }
  } catch (err) {
    const formatted = formatGeminiError(err);
    sendEvent({ type: 'error', error: formatted.message });
  } finally {
    res.end();
  }
}

app.post('/api/humanize', async (req: Request, res: Response) => {
  const checked = validateText(req.body?.text);
  if (!checked.ok) {
    res.status(400).json({ error: checked.error });
    return;
  }

  const tone = typeof req.body?.tone === 'string' ? req.body.tone : 'standard';
  const length = typeof req.body?.length === 'string' ? req.body.length : 'same';

  await streamTextTransform(
    req,
    res,
    getHumanizeSystemInstruction(tone, length),
    `Deeply rewrite this text so every sentence has natural human rhythm, varied length, plain wording, and zero AI clichés:\n\n${checked.text}`,
    'low',
  );
});

app.post('/api/paraphrase', async (req: Request, res: Response) => {
  const checked = validateText(req.body?.text);
  if (!checked.ok) {
    res.status(400).json({ error: checked.error });
    return;
  }

  const mode = typeof req.body?.mode === 'string' ? req.body.mode : 'fluent';

  await streamTextTransform(
    req,
    res,
    getParaphraseSystemInstruction(mode),
    `Paraphrase the following text:\n\n${checked.text}`,
  );
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
