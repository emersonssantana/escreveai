import Link from "next/link";

import { SparklesIcon } from "@/components/ui/icons";

type LogoProps = {
  href?: string;
};

export function Logo({ href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
      aria-label="EscreveAI — início"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-zinc-950 shadow-lg shadow-emerald-500/20">
        <SparklesIcon className="h-5 w-5" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-zinc-50">
        Escreve<span className="text-emerald-400">AI</span>
      </span>
    </Link>
  );
}
