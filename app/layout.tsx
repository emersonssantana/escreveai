import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EscreveAI — Textos prontos em segundos",
    template: "%s | EscreveAI",
  },
  description:
    "Gere emails profissionais, posts para LinkedIn, descrições de produto e bios com IA. Escolha o tipo, preencha o contexto e copie o texto pronto.",
  keywords: [
    "gerador de textos",
    "inteligência artificial",
    "email profissional",
    "post para LinkedIn",
    "descrição de produto",
    "bio profissional",
  ],
  openGraph: {
    title: "EscreveAI — Textos prontos em segundos",
    description:
      "Escolha o tipo de texto, conte o contexto e receba uma versão pronta para copiar.",
    type: "website",
    locale: "pt_BR",
    siteName: "EscreveAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "EscreveAI — Textos prontos em segundos",
    description:
      "Escolha o tipo de texto, conte o contexto e receba uma versão pronta para copiar.",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
