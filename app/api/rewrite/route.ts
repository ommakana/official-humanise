import { NextRequest } from 'next/server';
import { getGeminiModel } from '@/lib/gemini';
import { buildPrompt } from '@/lib/prompts';
import { RewriteRequest } from '@/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  let body: RewriteRequest;
  try {
    body = await req.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  const { text, mode, tone } = body;
  if (!text?.trim()) return new Response('No text provided', { status: 400 });

  let model;
  try {
    model = getGeminiModel();
  } catch {
    return new Response('GEMINI_API_KEY not configured', { status: 503 });
  }

  const prompt = buildPrompt(mode, tone, text);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const result = await model.generateContentStream(prompt);
        for await (const chunk of result.stream) {
          const token = chunk.text();
          if (token) controller.enqueue(encoder.encode(token));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Stream error';
        controller.enqueue(encoder.encode(`\n\n[Error: ${msg}]`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'X-Accel-Buffering': 'no',
    },
  });
}
