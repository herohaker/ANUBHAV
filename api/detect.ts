import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  FALLBACK_GEMINI_MODEL,
  GEMINI_MODEL,
  formatGeminiError,
  getGeminiClient,
  isModelFallbackError,
} from '../server/gemini.ts';
import {
  DETECT_RESPONSE_SCHEMA,
  MAX_WORDS,
  countWords,
  getDetectSystemInstruction,
  normalizeStyleBreakdown,
} from '../server/prompts.ts';

interface VercelReq extends IncomingMessage {
  method?: string;
  body?: { text?: string; lang?: string };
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
  const words = countWords(text);
  if (words > MAX_WORDS) {
    res.status(400).json({ error: `Text exceeds the ${MAX_WORDS.toLocaleString()} word limit.` });
    return;
  }

  const lang = req.body?.lang === 'hi' ? 'hi' : 'en';

  try {
    const ai = getGeminiClient();
    const requestPayload = {
      input: `Analyze this text sentence-by-sentence for AI-likeness:\n\n"""\n${text}\n"""`,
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

    res.status(200).json({
      overallScore: score,
      verdict,
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      styleBreakdown: normalizeStyleBreakdown(parsed.styleBreakdown, score, lang),
      patterns: Array.isArray(parsed.patterns) ? parsed.patterns : [],
      sentences,
      sentenceCount: sentences.length,
      wordCount: words,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
}
