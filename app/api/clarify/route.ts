import { streamText, convertToModelMessages, UIMessage } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { SYSTEM_PROMPT } from "@/lib/prompts";

export const maxDuration = 60;

/** Maximum number of conversation turns accepted in a single request. */
const MAX_MESSAGES = 100;

const FALLBACK_MODELS = [
  "openai/gpt-oss-120b:free",
  "qwen/qwen3-next-80b-a3b-instruct:free",
  "z-ai/glm-4.5-air:free",
  "meta-llama/llama-3.3-70b-instruct:free",
];

const PRIMARY_MODEL =
  process.env.CLARIFY_MODEL ?? FALLBACK_MODELS[0];

const MODEL_CHAIN = [
  PRIMARY_MODEL,
  ...FALLBACK_MODELS.filter((m) => m !== PRIMARY_MODEL),
];

function jsonError(message: string, status: number): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req: Request) {
  if (!process.env.OPENROUTER_API_KEY) {
    return jsonError(
      "OPENROUTER_API_KEY is not set. Add it in Vercel project Settings → Environment Variables and redeploy.",
      500,
    );
  }

  // --- Parse and validate request body ---
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON in request body.", 400);
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("messages" in body) ||
    !Array.isArray((body as Record<string, unknown>).messages)
  ) {
    return jsonError("Request body must include a `messages` array.", 400);
  }

  const messages = (body as { messages: UIMessage[] }).messages;

  if (messages.length === 0) {
    return jsonError("At least one message is required.", 400);
  }

  if (messages.length > MAX_MESSAGES) {
    return jsonError(
      `Too many messages (${messages.length}). Maximum is ${MAX_MESSAGES}.`,
      400,
    );
  }

  // --- Stream the response ---
  const openrouter = createOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
  });

  let modelMessages;
  try {
    modelMessages = await convertToModelMessages(messages);
  } catch (err) {
    console.error("[clarify] convertToModelMessages error:", err);
    return jsonError("Failed to process messages. Check message format.", 400);
  }

  const result = streamText({
    model: openrouter(MODEL_CHAIN[0], {
      models: MODEL_CHAIN.slice(1),
    }),
    system: SYSTEM_PROMPT,
    messages: modelMessages,
    onError: ({ error }) => {
      console.error("[clarify] streamText error:", error);
    },
  });

  return result.toUIMessageStreamResponse({
    onError: (error) => {
      console.error("[clarify] toUIMessageStreamResponse error:", error);
      if (error instanceof Error) return `${error.name}: ${error.message}`;
      return typeof error === "string" ? error : JSON.stringify(error);
    },
  });
}
