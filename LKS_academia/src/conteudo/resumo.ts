import { chaveDaSecao, type Modulo, type Progresso, type Secao } from "./tipos";

export const NOMES_DAS_PLATAFORMAS: Record<string, string> = {
  htb: "Hack The Box Academy",
  exemplo: "Exemplo (conteúdo fictício para testar o app)",
};

export function nomeDaPlataforma(plataforma: string): string {
  return NOMES_DAS_PLATAFORMAS[plataforma] ?? plataforma;
}

export type ResumoDoModulo = {
  total: number;
  concluidas: number;
  percentual: number;
  /** Primeira seção não concluída, na ordem do módulo; `null` se tudo foi concluído. */
  proximaSecao: Secao | null;
};

export function resumirModulo(modulo: Modulo, progresso: Progresso): ResumoDoModulo {
  const estadoDe = (secao: Secao) =>
    progresso.secoes[chaveDaSecao(modulo.plataforma, modulo.slug, secao.slug)]?.estado ?? null;

  const concluidas = modulo.secoes.filter((secao) => estadoDe(secao) === "concluida").length;
  const total = modulo.secoes.length;
  return {
    total,
    concluidas,
    percentual: Math.round((concluidas / total) * 100),
    proximaSecao: modulo.secoes.find((secao) => estadoDe(secao) !== "concluida") ?? null,
  };
}
