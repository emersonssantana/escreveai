import "server-only";

import OpenAI from "openai";

export const OPENROUTER_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/";
export const DEFAULT_OPENROUTER_MODEL = "gemini-3.5-flash-lite";

let client: OpenAI | null = null;

/**
 * O Google Gemini expõe um endpoint compatível com o SDK da OpenAI,
 * então basta apontar o baseURL para a API do Google e usar GEMINI_API_KEY.
 * Mantemos os nomes exportados para não quebrar as importações na rota.
 */
export function getOpenRouterClient(): OpenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return null;
  }

  client ??= new OpenAI({
    apiKey,
    baseURL: OPENROUTER_BASE_URL,
    timeout: 45_000,
    maxRetries: 0,
  });

  return client;
}