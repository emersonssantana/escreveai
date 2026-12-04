"use client";

import CopyButton from "@/components/ui/CopyButton";
import { Button } from "@/components/ui/Button";
import {
  AlertCircleIcon,
  LoaderIcon,
  SparklesIcon,
} from "@/components/ui/icons";
import { getTextType, type TextTypeId } from "@/lib/text-types";
import { countWords } from "@/lib/utils";
import type { GeneratorStatus } from "@/types/generate";

const SKELETON_WIDTHS = ["92%", "84%", "96%", "70%", "88%", "58%"];

type ResultCardProps = {
  status: GeneratorStatus;
  typeId: TextTypeId;
  text: string;
  error: string | null;
  onRetry: () => void;
};

export default function ResultCard({
  status,
  typeId,
  text,
  error,
  onRetry,
}: ResultCardProps) {
  const type = getTextType(typeId);

  if (status === "loading") {
    return (
      <section
        className="card min-h-[420px] p-5 sm:p-6"
        aria-busy="true"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
            <LoaderIcon className="h-3.5 w-3.5 animate-spin" />
            Gerando seu texto...
          </span>
          <span className="text-[11px] text-zinc-500">
            pode levar alguns segundos
          </span>
        </div>

        <div className="mt-6 space-y-3">
          {SKELETON_WIDTHS.map((width) => (
            <span
              key={width}
              className="block h-2.5 animate-pulse rounded-full bg-zinc-800"
              style={{ width }}
            />
          ))}
        </div>

        <div className="mt-6 space-y-3 border-t border-white/5 pt-5">
          <span className="block h-2.5 w-[86%] animate-pulse rounded-full bg-zinc-800/80" />
          <span className="block h-2.5 w-[74%] animate-pulse rounded-full bg-zinc-800/80" />
          <span className="block h-2.5 w-[62%] animate-pulse rounded-full bg-zinc-800/80" />
        </div>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section
        className="card min-h-[420px] border-red-400/20 bg-red-500/[0.04] p-5 sm:p-6"
        role="alert"
      >
        <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-red-400/20 bg-red-500/10 text-red-300">
            <AlertCircleIcon className="h-5 w-5" />
          </span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-red-200">
            {error ?? "Não foi possível gerar o texto agora."}
          </p>
          <Button
            type="button"
            variant="secondary"
            className="mt-5"
            onClick={onRetry}
          >
            Tentar novamente
          </Button>
        </div>
      </section>
    );
  }

  if (status === "success" && text) {
    return (
      <section className="card min-h-[420px] p-5 sm:p-6" aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
            {type.label}
          </span>
          <span className="text-xs text-zinc-500">
            {countWords(text)} palavras
          </span>
        </div>

        <div className="mt-5 max-h-[420px] overflow-y-auto pr-2">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
            {text}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
          <p className="text-[11px] leading-relaxed text-zinc-500">
            Revise antes de publicar.
          </p>
          <CopyButton text={text} label="Copiar texto" />
        </div>
      </section>
    );
  }

  return (
    <section className="card flex min-h-[420px] flex-col items-center justify-center border-dashed p-8 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400">
        <SparklesIcon className="h-5 w-5" />
      </span>
      <h2 className="mt-4 font-display text-base font-semibold text-zinc-200">
        Seu texto aparece aqui
      </h2>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-500">
        Escolha o tipo, preencha o contexto e clique em Gerar texto.
      </p>
    </section>
  );
}
