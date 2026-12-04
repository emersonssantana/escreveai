import type { TextTypeId } from "@/lib/text-types";

export type GenerateRequest = {
  type: TextTypeId;
  fields: Record<string, string>;
};

export type GenerateSuccessBody = {
  text: string;
};

export type GenerateErrorBody = {
  error: string;
  fieldErrors?: Record<string, string>;
};

export type GenerateResponseBody = GenerateSuccessBody | GenerateErrorBody;

export type GeneratorStatus = "idle" | "loading" | "success" | "error";

export type HistoryItem = {
  id: string;
  typeId: TextTypeId;
  createdAt: number;
  input: Record<string, string>;
  text: string;
};
