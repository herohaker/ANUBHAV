import { GoogleGenAI } from '@google/genai';

// Fast free-tier default model with near-zero latency; override via GEMINI_MODEL env var if desired.
export const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
export const FALLBACK_GEMINI_MODEL = 'gemini-helium';

let cachedClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server. Add your free Google AI Studio key in Settings > Secrets or Vercel Environment Variables.');
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedClient;
}

export function isModelFallbackError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.includes('NOT_FOUND') || raw.includes('404') || raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429');
}

export function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);

  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return { status: 500, message: raw };
  }
  if (raw.includes('API_KEY_INVALID') || raw.includes('401') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return {
      status: 403,
      message: 'API key error. Please verify GEMINI_API_KEY in Settings > Secrets (or your Vercel project environment variables).',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Free-tier rate limit reached right now. Please wait a few seconds and try again.',
    };
  }
  if (raw.includes('NOT_FOUND') || raw.includes('404')) {
    return {
      status: 404,
      message: 'The configured Gemini model could not be found. Please try again later.',
    };
  }
  return {
    status: 502,
    message: raw || 'Unable to reach the AI service right now. Please try again.',
  };
}
