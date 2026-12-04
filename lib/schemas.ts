import { z } from "zod";

import {
  getTextType,
  TEXT_TYPE_IDS,
  type TextTypeId,
} from "@/lib/text-types";

export const requestSchema = z.object({
  type: z.enum(TEXT_TYPE_IDS as [TextTypeId, ...TextTypeId[]]),
  fields: z.record(z.string(), z.string().max(5000)),
});

export type RequestInput = z.infer<typeof requestSchema>;

export type ValidatedFields = Record<string, string>;

export function validateFields(type: TextTypeId, fields: Record<string, string>) {
  const definition = getTextType(type);
  const shape: Record<string, z.ZodString> = {};

  for (const field of definition.fields) {
    if (field.kind === "select") {
      const options = field.options ?? [];
      shape[field.name] = z
        .string()
        .refine(
          (value) => options.includes(value),
          "Selecione uma opção válida.",
        );
      continue;
    }

    shape[field.name] = z
      .string()
      .trim()
      .min(1, "Campo obrigatório.")
      .max(
        field.maxLength,
        `Use no máximo ${field.maxLength.toLocaleString("pt-BR")} caracteres.`,
      );
  }

  const result = z.object(shape).safeParse(fields);

  return result as z.ZodSafeParseResult<ValidatedFields>;
}

export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }

  return fieldErrors;
}
