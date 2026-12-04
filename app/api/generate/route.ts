import { NextResponse } from "next/server";
import { APIError } from "openai";

import {
  DEFAULT_OPENROUTER_MODEL,
  getOpenRouterClient,
} from "@/lib/openrouter";
import { buildPrompt } from "@/lib/prompts";
import { checkRateLimit } from "@/lib/rate-limit";
import { requestSchema, toFieldErrors, validateFields } from "@/lib/schemas";

export const runtime = "nodejs";
export const maxDuration = 60;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

function errorResponse(
  message: string,
  status: number,
  fieldErrors?: Record<string, string>,
) {
  return NextResponse.json(
    fieldErrors ? { error: message, fieldErrors } : { error: message },
    { status },
  );
}

function sanitizeOutput(text: string): string {
  return text
    .replace(/^```[a-z]*\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
}

export async function POST(request: Request) {
  const rateLimit = checkRateLimit(getClientIp(request));

  if (!rateLimit.allowed) {
    const minutes = Math.max(1, Math.ceil(rateLimit.retryAfterSeconds / 60));

    return NextResponse.json(
      {
        error: `Você atingiu o limite de gerações. Tente novamente em ${minutes} min.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return errorResponse("Requisição inválida.", 400);
  }

  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse("Requisição inválida.", 400);
  }

  const { type, fields } = parsed.data;
  const validation = validateFields(type, fields);

  if (!validation.success) {
    return errorResponse(
      "Preencha os campos destacados para gerar o texto.",
      400,
      toFieldErrors(validation.error),
    );
  }

  const client = getOpenRouterClient();

  if (!client) {
    console.error(
      "[generate] GEMINI_API_KEY não está configurada no ambiente do servidor.",
    );
    return errorResponse(
      "Serviço temporariamente indisponível. Tente novamente mais tarde.",
      500,
    );
  }

  const { instructions, input } = buildPrompt(type, validation.data);
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_OPENROUTER_MODEL;

  try {
    const response = await client.chat.completions.create(
      {
        model,
        messages: [
          { role: "system", content: instructions },
          { role: "user", content: input },
        ],
        max_tokens: 900,
      },
      { signal: AbortSignal.timeout(45_000) },
    );

    const rawText = response.choices[0]?.message?.content;
    const text = sanitizeOutput(typeof rawText === "string" ? rawText : "");

    if (!text) {
      return errorResponse("A IA não retornou um texto. Tente novamente.", 502);
    }

    return NextResponse.json({ text });
  } catch (error) {
    if (error instanceof APIError) {
      console.error(
        "[generate] OpenRouter API error:",
        error.status,
        error.message,
      );

      if (error.status === 429) {
        return errorResponse(
          "Muitas solicitações à IA neste momento. Aguarde alguns segundos e tente novamente.",
          429,
        );
      }

      if (error.status === 401 || error.status === 403) {
        return errorResponse(
          "Serviço temporariamente indisponível. Tente novamente mais tarde.",
          500,
        );
      }

      return errorResponse(
        "Não foi possível gerar o texto agora. Tente novamente.",
        502,
      );
    }

    if (
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError")
    ) {
      return errorResponse(
        "A geração demorou mais que o esperado. Tente novamente.",
        504,
      );
    }

    console.error("[generate] Erro inesperado:", error);
    return errorResponse(
      "Erro inesperado ao gerar o texto. Tente novamente.",
      500,
    );
  }
}
