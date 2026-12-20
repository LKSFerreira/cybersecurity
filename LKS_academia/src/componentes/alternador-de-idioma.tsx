"use client";

import { useState, type ReactNode } from "react";

type Modo = "traducao" | "lado-a-lado" | "original";

type Propriedades = {
  traducao: ReactNode | null;
  original: ReactNode;
};

const ROTULOS: Record<Modo, string> = {
  traducao: "pt-BR",
  "lado-a-lado": "lado a lado",
  original: "original (EN)",
};

/**
 * Alterna entre a tradução, o original em inglês e os dois lado a lado. Os
 * dois textos já chegam renderizados do servidor; aqui só se escolhe qual
 * mostrar.
 */
export function AlternadorDeIdioma({ traducao, original }: Propriedades) {
  const [modo, definirModo] = useState<Modo>(traducao ? "traducao" : "original");

  return (
    <div>
      <div role="group" aria-label="Idioma do texto" className="mb-8 inline-flex rounded-md border border-borda p-1">
        {(Object.keys(ROTULOS) as Modo[]).map((opcao) => {
          const indisponivel = !traducao && opcao !== "original";
          const ativo = modo === opcao;
          return (
            <button
              key={opcao}
              type="button"
              disabled={indisponivel}
              aria-pressed={ativo}
              onClick={() => definirModo(opcao)}
              className={`rounded px-3 py-1 font-mono text-sm transition ${
                ativo ? "bg-ciano/15 text-ciano" : "text-texto-suave hover:text-texto"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {ROTULOS[opcao]}
            </button>
          );
        })}
      </div>

      {modo === "lado-a-lado" && traducao ? (
        <div className="grid gap-10 xl:grid-cols-2">
          <div>{traducao}</div>
          <div className="border-borda xl:border-l xl:pl-10">{original}</div>
        </div>
      ) : (
        <div>{modo === "traducao" && traducao ? traducao : original}</div>
      )}
    </div>
  );
}
