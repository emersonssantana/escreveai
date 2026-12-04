"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { LoaderIcon, SparklesIcon } from "@/components/ui/icons";
import { toFieldErrors, validateFields } from "@/lib/schemas";
import { getInitialValues, type TextTypeId } from "@/lib/text-types";
import type {
  GenerateResponseBody,
  GeneratorStatus,
  HistoryItem,
} from "@/types/generate";

import DynamicForm from "./DynamicForm";
import HistoryList from "./HistoryList";
import ResultCard from "./ResultCard";
import TypeSelect from "./TypeSelect";

function createInitialValues(): Record<TextTypeId, Record<string, string>> {
  return {
    email: getInitialValues("email"),
    linkedin: getInitialValues("linkedin"),
    product: getInitialValues("product"),
    bio: getInitialValues("bio"),
  };
}

export default function GeneratorApp() {
  const [typeId, setTypeId] = useState<TextTypeId>("email");
  const [valuesByType, setValuesByType] = useState(createInitialValues);
  const [status, setStatus] = useState<GeneratorStatus>("idle");
  const [result, setResult] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const values = valuesByType[typeId];
  const isLoading = status === "loading";

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  function handleTypeChange(nextType: TextTypeId) {
    if (nextType === typeId) {
      return;
    }

    abortRef.current?.abort();
    setTypeId(nextType);
    setStatus("idle");
    setResult("");
    setError(null);
    setFormError(null);
    setFieldErrors({});
  }

  function handleFieldChange(name: string, value: string) {
    setValuesByType((previous) => ({
      ...previous,
      [typeId]: { ...previous[typeId], [name]: value },
    }));
    setFormError(null);
    setFieldErrors((previous) => {
      if (!previous[name]) {
        return previous;
      }

      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  function handleReuse(item: HistoryItem) {
    abortRef.current?.abort();
    setTypeId(item.typeId);
    setValuesByType((previous) => ({
      ...previous,
      [item.typeId]: { ...getInitialValues(item.typeId), ...item.input },
    }));
    setResult(item.text);
    setStatus("success");
    setError(null);
    setFormError(null);
    setFieldErrors({});
    document
      .getElementById("gerador")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const handleGenerate = useCallback(async () => {
    const validation = validateFields(typeId, values);

    if (!validation.success) {
      setFieldErrors(toFieldErrors(validation.error));
      setFormError("Preencha os campos destacados para gerar o texto.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("loading");
    setError(null);
    setFormError(null);
    setFieldErrors({});
    setResult("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: typeId, fields: validation.data }),
        signal: controller.signal,
      });

      const body = (await response.json().catch(() => null)) as
        | GenerateResponseBody
        | null;

      if (!response.ok || !body || !("text" in body)) {
        const message =
          body && "error" in body
            ? body.error
            : "Não foi possível gerar o texto agora. Tente novamente.";
        const errors =
          body && "fieldErrors" in body ? (body.fieldErrors ?? {}) : {};

        setFieldErrors(errors);
        setError(message);
        setStatus("error");
        return;
      }

      setResult(body.text);
      setStatus("success");

      const item: HistoryItem = {
        id: crypto.randomUUID(),
        typeId,
        createdAt: Date.now(),
        input: { ...values },
        text: body.text,
      };

      setHistory((previous) => [item, ...previous].slice(0, 5));
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") {
        return;
      }

      setError("Falha de conexão. Verifique sua internet e tente novamente.");
      setStatus("error");
    }
  }, [typeId, values]);

  return (
    <div className="mt-10">
      <div
        id="gerador"
        className="grid scroll-mt-24 items-start gap-6 lg:grid-cols-2"
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleGenerate();
          }}
          className="card p-5 sm:p-6"
          aria-busy={isLoading}
        >
          <TypeSelect value={typeId} onChange={handleTypeChange} />

          <div className="mt-6 border-t border-white/5 pt-6">
            <DynamicForm
              typeId={typeId}
              values={values}
              fieldErrors={fieldErrors}
              onChange={handleFieldChange}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-6 w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <LoaderIcon className="h-4 w-4 animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <SparklesIcon className="h-4 w-4" />
                Gerar texto
              </>
            )}
          </Button>

          {formError ? (
            <p role="alert" className="mt-3 text-center text-xs text-red-400">
              {formError}
            </p>
          ) : null}

          <p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-500">
            Seus dados não são salvos. O texto é gerado por IA — revise antes de
            usar.
          </p>
        </form>

        <div className="lg:sticky lg:top-6">
          <ResultCard
            status={status}
            typeId={typeId}
            text={result}
            error={error}
            onRetry={() => void handleGenerate()}
          />
        </div>
      </div>

      <div className="mt-10">
        <HistoryList items={history} onReuse={handleReuse} />
      </div>
    </div>
  );
}
