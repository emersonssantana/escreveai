"use client";

import CopyButton from "@/components/ui/CopyButton";
import { HistoryIcon, RotateCcwIcon } from "@/components/ui/icons";
import { TypeIcon } from "@/components/ui/TypeIcon";
import { getTextType } from "@/lib/text-types";
import { formatRelativeTime } from "@/lib/utils";
import type { HistoryItem } from "@/types/generate";

type HistoryListProps = {
  items: HistoryItem[];
  onReuse: (item: HistoryItem) => void;
};

export default function HistoryList({ items, onReuse }: HistoryListProps) {
  return (
    <section aria-labelledby="history-title">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2
            id="history-title"
            className="flex items-center gap-2 font-display text-lg font-semibold text-zinc-100"
          >
            <HistoryIcon className="h-4 w-4 text-emerald-400" />
            Últimos textos
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Ficam disponíveis só nesta sessão, até você recarregar a página.
          </p>
        </div>
        <span className="shrink-0 text-xs text-zinc-500">
          {items.length}/5
        </span>
      </div>

      {items.length === 0 ? (
        <div className="card mt-4 border-dashed p-6 text-center text-sm text-zinc-500">
          Nada por aqui ainda. O primeiro texto que você gerar aparece neste
          espaço.
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const type = getTextType(item.typeId);

            return (
              <article key={item.id} className="card flex flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                    <TypeIcon
                      icon={type.icon}
                      className="h-3.5 w-3.5 text-emerald-400"
                    />
                    {type.label}
                  </span>
                  <time
                    className="text-[11px] text-zinc-500"
                    dateTime={new Date(item.createdAt).toISOString()}
                  >
                    {formatRelativeTime(item.createdAt)}
                  </time>
                </div>

                <p className="mt-3 line-clamp-3 flex-1 whitespace-pre-wrap text-xs leading-relaxed text-zinc-400">
                  {item.text}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/5 pt-3">
                  <button
                    type="button"
                    onClick={() => onReuse(item)}
                    className="inline-flex items-center gap-1.5 rounded text-[11px] font-medium text-zinc-400 transition hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
                  >
                    <RotateCcwIcon className="h-3.5 w-3.5" />
                    Reutilizar
                  </button>
                  <CopyButton text={item.text} variant="subtle" />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
