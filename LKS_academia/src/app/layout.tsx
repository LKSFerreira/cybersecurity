import type { Metadata } from "next";
import { Chakra_Petch, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const fonteTitulo = Chakra_Petch({
  variable: "--fonte-titulo",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const fonteCorpo = IBM_Plex_Sans({
  variable: "--fonte-corpo",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const fonteCodigo = JetBrains_Mono({
  variable: "--fonte-codigo",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "LKS Academia",
  description: "Estudo de segurança ofensiva em pt-BR, a partir do conteúdo gratuito do HTB Academy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fonteTitulo.variable} ${fonteCorpo.variable} ${fonteCodigo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="border-b border-borda bg-fundo/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-titulo text-xl font-bold tracking-widest">
              <span className="text-ciano brilho-ciano">LKS</span>
              <span className="text-magenta">{"//"}</span>
              <span className="text-texto">ACADEMIA</span>
            </Link>
            <span className="font-mono text-xs text-texto-suave">
              <span className="text-verde">●</span> modo estudo · pt-BR
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
