import type { CartridgeId, PersonaMode } from '../../../lib/portfolioData';
import { buildYashSystemPrompt, generateLocalYashReply } from '../../../lib/yashBrain';

interface IncomingMessage {
  readonly role: 'user' | 'assistant';
  readonly content: string;
}

interface ChatRequestBody {
  readonly messages?: readonly IncomingMessage[];
  readonly mode?: PersonaMode;
  readonly mountedProjectId?: CartridgeId | null;
}

function streamTextReply(text: string, brainSource: 'fallback' | 'gemini'): Response {
  const encoder = new TextEncoder();
  const words = text.split(/(\s+)/);
  const readable = new ReadableStream({
    async start(controller) {
      for (const token of words) {
        if (token) {
          controller.enqueue(encoder.encode(token));
          await new Promise((r) => setTimeout(r, 12));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Yash-Brain': brainSource,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: ChatRequestBody = {};
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return streamTextReply(
      "Ask me anything about LLM Engine, Agent Forge, Lumi, my 40 OSS PRs, or life in New Delhi.",
      'fallback'
    );
  }

  const mode: PersonaMode = body.mode === 'tech' ? 'tech' : 'casual';
  const mountedProjectId: CartridgeId | null = body.mountedProjectId ?? null;
  const history = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
  const lastUserMsg =
    [...history].reverse().find((m) => m.role === 'user')?.content ?? '';

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const reply = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
    return streamTextReply(reply, 'fallback');
  }

  try {
    const systemPrompt = buildYashSystemPrompt(mode, mountedProjectId);
    const contents = history
      .filter((m) => m.content && m.content.trim().length > 0)
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content.slice(0, 1200) }],
      }));

    if (contents.length === 0 || contents[0].role !== 'user') {
      contents.unshift({
        role: 'user',
        parts: [{ text: lastUserMsg || 'Hey Yash!' }],
      });
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    const geminiRes = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:streamGenerateContent?alt=sse',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: mode === 'tech' ? 0.35 : 0.65,
            maxOutputTokens: 260,
          },
        }),
        signal: controller.signal,
      }
    );

    clearTimeout(timer);

    if (!geminiRes.ok || !geminiRes.body) {
      const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
      return streamTextReply(fallback, 'fallback');
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = geminiRes.body.getReader();

    const stream = new ReadableStream({
      async start(streamCtrl) {
        let buffer = '';
        let emittedAny = false;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() ?? '';
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const payload = trimmed.slice(5).trim();
              if (!payload || payload === '[DONE]') continue;
              try {
                const parsed = JSON.parse(payload) as {
                  candidates?: { content?: { parts?: { text?: string }[] } }[];
                };
                const chunkText =
                  parsed.candidates?.[0]?.content?.parts
                    ?.map((p) => p.text ?? '')
                    .join('') ?? '';
                if (chunkText) {
                  emittedAny = true;
                  streamCtrl.enqueue(encoder.encode(chunkText));
                }
              } catch {
                // Skip malformed SSE line
              }
            }
          }
          if (!emittedAny) {
            const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
            streamCtrl.enqueue(encoder.encode(fallback));
          }
        } catch {
          if (!emittedAny) {
            const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
            streamCtrl.enqueue(encoder.encode(fallback));
          }
        } finally {
          streamCtrl.close();
        }
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Yash-Brain': 'gemini',
      },
    });
  } catch {
    const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
    return streamTextReply(fallback, 'fallback');
  }
}
