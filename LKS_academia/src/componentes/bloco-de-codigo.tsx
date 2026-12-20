"use client";

import { useRef, useState, type ComponentProps } from "react";

/** `<pre>` do Markdown com botão de copiar o comando exatamente como está. */
export function BlocoDeCodigo(propriedades: ComponentProps<"pre">) {
  const referencia = useRef<HTMLPreElement>(null);
  const [copiado, definirCopiado] = useState(false);

  async function copiar() {
    const texto = referencia.current?.textContent ?? "";
    await navigator.clipboard.writeText(texto.replace(/\n$/, ""));
    definirCopiado(true);
    setTimeout(() => definirCopiado(false), 1500);
  }

  return (
    <div className="moldura group relative rounded-md">
      <button
        type="button"
        onClick={copiar}
        className="absolute top-2 right-2 rounded border border-borda bg-painel px-2 py-0.5 font-mono text-xs text-texto-suave transition hover:border-ciano hover:text-ciano"
      >
        {copiado ? "copiado ✓" : "copiar"}
      </button>
      <pre ref={referencia} {...propriedades} />
    </div>
  );
}
