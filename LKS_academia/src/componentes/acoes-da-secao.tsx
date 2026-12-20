"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { EstadoDeProgresso } from "@/conteudo/tipos";

type Acao = "visitar" | "concluir" | "reabrir";

async function enviarAcao(chave: string, acao: Acao): Promise<void> {
  const resposta = await fetch("/api/progresso", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chave, acao }),
  });
  if (!resposta.ok) {
    throw new Error(`Falha ao registrar "${acao}" para ${chave}: HTTP ${resposta.status}`);
  }
}

/** Marca a seção como "em andamento" ao abrir a página, uma única vez. */
export function RegistradorDeVisita({ chave }: { chave: string }) {
  useEffect(() => {
    enviarAcao(chave, "visitar").catch((erro: unknown) => console.error(erro));
  }, [chave]);
  return null;
}

type Propriedades = {
  chave: string;
  estado: EstadoDeProgresso | null;
};

export function BotaoConcluir({ chave, estado }: Propriedades) {
  const roteador = useRouter();
  const [pendente, iniciarTransicao] = useTransition();
  const [erro, definirErro] = useState<string | null>(null);
  const concluida = estado === "concluida";

  function alternar() {
    definirErro(null);
    iniciarTransicao(async () => {
      try {
        await enviarAcao(chave, concluida ? "reabrir" : "concluir");
        roteador.refresh();
      } catch (falha) {
        definirErro(falha instanceof Error ? falha.message : "Erro desconhecido ao salvar o progresso.");
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={alternar}
        disabled={pendente}
        className={`rounded-md border px-5 py-2 font-titulo font-bold tracking-wide transition disabled:opacity-50 ${
          concluida
            ? "border-verde/60 bg-verde/10 text-verde hover:bg-verde/5"
            : "border-ciano bg-ciano/10 text-ciano hover:bg-ciano/20 hover:shadow-[0_0_18px_rgba(0,229,255,0.35)]"
        }`}
      >
        {pendente ? "salvando..." : concluida ? "✓ Seção concluída (reabrir)" : "Concluir seção"}
      </button>
      {erro ? <p className="text-sm text-magenta">{erro}</p> : null}
    </div>
  );
}
