"use client";

import { ChevronDownIcon } from "@/components/ui/icons";
import { getTextType, type TextTypeId } from "@/lib/text-types";
import { cn } from "@/lib/utils";

type DynamicFormProps = {
  typeId: TextTypeId;
  values: Record<string, string>;
  fieldErrors: Record<string, string>;
  onChange: (name: string, value: string) => void;
};

export default function DynamicForm({
  typeId,
  values,
  fieldErrors,
  onChange,
}: DynamicFormProps) {
  const { fields } = getTextType(typeId);

  return (
    <div className="space-y-5">
      {fields.map((field) => {
        const inputId = `field-${field.name}`;
        const error = fieldErrors[field.name];
        const errorId = `${inputId}-error`;

        return (
          <div key={field.name}>
            <label htmlFor={inputId} className="field-label">
              {field.label}
            </label>

            {field.kind === "select" ? (
              <div className="relative">
                <select
                  id={inputId}
                  value={values[field.name] ?? ""}
                  onChange={(event) => onChange(field.name, event.target.value)}
                  className={cn(
                    "field-input appearance-none pr-10",
                    error && "border-red-400/60",
                  )}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : undefined}
                >
                  {field.options?.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-zinc-900"
                    >
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              </div>
            ) : field.kind === "textarea" ? (
              <textarea
                id={inputId}
                value={values[field.name] ?? ""}
                onChange={(event) => onChange(field.name, event.target.value)}
                rows={field.rows ?? 4}
                maxLength={field.maxLength}
                placeholder={field.placeholder}
                className={cn(
                  "field-input resize-y",
                  error && "border-red-400/60",
                )}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
              />
            ) : (
              <input
                id={inputId}
                type="text"
                value={values[field.name] ?? ""}
                onChange={(event) => onChange(field.name, event.target.value)}
                maxLength={field.maxLength}
                placeholder={field.placeholder}
                className={cn("field-input", error && "border-red-400/60")}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
              />
            )}

            {error ? (
              <p id={errorId} className="mt-1.5 text-xs text-red-400">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
