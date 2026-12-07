import { AI_MAX_OUTPUT_TOKENS, AI_MODEL } from "./config";

export class AiError extends Error {
  constructor(public reason: "busy" | "too_long" | "unavailable") {
    super(reason);
  }
}

/** Appel serveur à l'API Groq. Ne journalise jamais les notes ni la réponse. */
export async function complete(messages: { role: string; content: string }[]) {
  let res: Response;
  try {
    res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages,
        temperature: 0.2,
        max_completion_tokens: AI_MAX_OUTPUT_TOKENS,
        // Paramètres propres aux modèles gpt-oss : raisonnement court, non renvoyé.
        ...(AI_MODEL.startsWith("openai/gpt-oss") && { reasoning_effort: "low", include_reasoning: false }),
      }),
      signal: AbortSignal.timeout(45_000),
      cache: "no-store",
    });
  } catch {
    throw new AiError("unavailable");
  }

  if (!res.ok) {
    console.error(`Groq : réponse ${res.status}`);
    if (res.status === 429) throw new AiError("busy");
    if (res.status === 413) throw new AiError("too_long");
    throw new AiError("unavailable");
  }

  const data = (await res.json()) as {
    choices?: { finish_reason?: string; message?: { content?: string | null } }[];
  };
  const choice = data.choices?.[0];
  const text = choice?.message?.content?.trim();
  if (!text) throw new AiError("unavailable");
  return { text, truncated: choice?.finish_reason === "length" };
}
