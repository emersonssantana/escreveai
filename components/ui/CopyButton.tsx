"use client";

import { useEffect, useRef, useState } from "react";

import { CheckIcon, CopyIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      return copied;
    } catch {
      return false;
    }
  }
}

type CopyButtonProps = {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "primary" | "subtle";
  className?: string;
};

export default function CopyButton({
  text,
  label = "Copiar",
  copiedLabel = "Copiado!",
  variant = "primary",
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const success = await writeToClipboard(text);

    if (!success) {
      return;
    }

    setCopied(true);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  const styles =
    variant === "primary"
      ? "h-10 rounded-xl bg-emerald-400 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
      : "h-8 rounded-lg border border-white/10 bg-white/5 px-2.5 text-[11px] font-medium text-zinc-300 transition hover:border-white/20 hover:text-zinc-50";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        disabled={!text}
        className={cn(
          "inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 disabled:cursor-not-allowed disabled:opacity-40",
          styles,
          className,
        )}
      >
        {copied ? (
          <CheckIcon className="h-4 w-4" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
        {copied ? copiedLabel : label}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Texto copiado para a área de transferência." : ""}
      </span>
    </>
  );
}
