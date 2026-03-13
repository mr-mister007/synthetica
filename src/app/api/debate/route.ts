import { orchestrateDebate } from '@/lib/debate';

export const maxDuration = 60; // Allow edge functions more time for multiple LLM calls.

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic) {
      return Response.json({ error: "Topic is required" }, { status: 400 });
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const onProgress = (msg: string) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'progress', message: msg })}\n\n`));
        };

        try {
          const result = await orchestrateDebate(topic, onProgress);
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'result', data: result })}\n\n`));
          controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
        } catch (error: any) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'error', message: error.message || "Unknown error" })}\n\n`));
        } finally {
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    return Response.json({ error: "Failed to process request" }, { status: 500 });
  }
}