import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  FALLBACK_GEMINI_MODEL,
  GEMINI_MODEL,
  formatGeminiError,
  getGeminiClient,
  isModelFallbackError,
} from '../server/gemini.ts';
import { MAX_WORDS, countWords, getHumanizeSystemInstruction } from '../server/prompts.ts';

interface VercelReq extends IncomingMessage {
  method?: string;
  body?: { text?: string; tone?: string; length?: string };
}

interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (body: unknown) => VercelRes;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawText = req.body?.text;
  if (typeof rawText !== 'string' || !rawText.trim()) {
    res.status(400).json({ error: 'Please enter or paste some text first.' });
    return;
  }

  const text = rawText.trim();
  if (countWords(text) > MAX_WORDS) {
    res.status(400).json({ error: `Text exceeds the ${MAX_WORDS.toLocaleString()} word limit.` });
    return;
  }

  const tone = typeof req.body?.tone === 'string' ? req.body.tone : 'standard';
  const length = typeof req.body?.length === 'string' ? req.body.length : 'same';

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');

  const sendEvent = (payload: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const ai = getGeminiClient();
    const requestPayload = {
      input: `Deeply rewrite this text so every sentence has natural human rhythm, varied length, plain wording, and zero AI clichés:\n\n${text}`,
      system_instruction: getHumanizeSystemInstruction(tone, length),
      generation_config: { thinking_level: 'low' as const },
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
