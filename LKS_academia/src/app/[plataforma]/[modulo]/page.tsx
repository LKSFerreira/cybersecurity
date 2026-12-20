import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BarraDeProgresso } from "@/componentes/barra-de-progresso";
import { carregarModuloSeExistir, lerTraducao, situacaoDaTraducao } from "@/conteudo/leitor";
import { lerProgresso } from "@/conteudo/progresso";
import { nomeDaPlataforma, resumirModulo } from "@/conteudo/resumo";
import { chaveDaSecao, type SituacaoDaTraducao } from "@/conteudo/tipos";

const ROTULOS_DE_TRADUCAO: Record<SituacaoDaTraducao, { texto: string; classe: string }> = {
  traduzida: { texto: "pt-BR", classe: "border-ciano/40 text-ciano" },
  desatualizada: { texto: "tradução desatualizada", classe: "border-ambar/50 text-ambar" },
  pendente: { texto: "só em inglês", classe: "border-borda text-texto-suave" },
};

export default function PaginaDoModulo({ params }: PageProps<"/[plataforma]/[modulo]">) {
  return (
    <Suspense fallback={<p className="font-mono text-texto-suave">carregando módulo...</p>}>
      <ConteudoDoModulo params={params} />
    </Suspense>
  );
}

async function ConteudoDoModulo({ params }: Pick<PageProps<"/[plataforma]/[modulo]">, "params">) {
  const { plataforma, modulo: moduloSlug } = await params;
  const modulo = await carregarModuloSeExistir(plataforma, moduloSlug);
  if (!modulo) notFound();

  const progresso = await lerProgresso();
  const resumo = resumirModulo(modulo, progresso);
  const secoes = await Promise.all(
    modulo.secoes.map(async (secao) => {
      const traducao = await lerTraducao(plataforma, moduloSlug, secao);
      return {
        secao,
        titulo: traducao?.frontMatter.titulo ?? secao.titulo,
        situacao: situacaoDaTraducao(secao, traducao),
        estado: progresso.secoes[chaveDaSecao(plataforma, moduloSlug, secao.slug)]?.estado ?? null,
      };
    }),
  );

  return (
    <>
      <nav aria-label="Trilha" className="mb-6 font-mono text-sm text-texto-suave">
        <Link href="/" className="hover:text-ciano">início</Link>
        <span className="mx-2 text-magenta">/</span>
        <span>{nomeDaPlataforma(plataforma)}</span>
      </nav>

      <header className="moldura mb-10 rounded-lg p-6">
        <p className="font-mono text-xs text-texto-suave">módulo #{modulo.id}</p>
        <h1 className="mt-1 font-titulo text-3xl font-bold text-ciano brilho-ciano">{modulo.titulo}</h1>
        <div className="mt-6 grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <BarraDeProgresso percentual={resumo.percentual} rotulo={`${resumo.concluidas}/${resumo.total} seções concluídas`} />
          {resumo.proximaSecao ? (
            <Link
              href={`/${plataforma}/${moduloSlug}/${resumo.proximaSecao.slug}`}
              className="rounded-md border border-ciano bg-ciano/10 px-5 py-2 text-center font-titulo font-bold text-ciano transition hover:bg-ciano/20"
            >
              {resumo.concluidas === 0 ? "Começar" : "Continuar de onde parei"} →
            </Link>
          ) : (
            <span className="font-titulo font-bold text-verde">✓ Módulo concluído</span>
          )}
        </div>
        <p className="mt-4 text-sm text-texto-suave">
          Original:{" "}
          <a href={modulo.url} target="_blank" rel="noopener noreferrer" className="text-ciano underline underline-offset-2">
            {modulo.url}
          </a>
        </p>
      </header>

      <ol className="space-y-2">
        {secoes.map(({ secao, titulo, situacao, estado }) => (
          <li key={secao.slug}>
            <Link
              href={`/${plataforma}/${moduloSlug}/${secao.slug}`}
              className="moldura flex flex-wrap items-center gap-4 rounded-md px-4 py-3 transition"
            >
              <span
                aria-label={estado === "concluida" ? "concluída" : estado === "em_andamento" ? "em andamento" : "não iniciada"}
                className={`w-6 text-center font-mono ${
                  estado === "concluida" ? "text-verde" : estado === "em_andamento" ? "text-ambar" : "text-borda"
                }`}
              >
                {estado === "concluida" ? "✓" : estado === "em_andamento" ? "◐" : "○"}
              </span>
              <span className="font-mono text-sm text-texto-suave">{String(secao.ordem).padStart(2, "0")}</span>
              <span className="flex-1 font-semibold">{titulo}</span>
              {secao.tem_laboratorio ? (
                <span className="rounded border border-magenta/50 px-2 py-0.5 font-mono text-xs text-magenta">lab</span>
              ) : null}
              {secao.perguntas.length > 0 ? (
                <span className="rounded border border-borda px-2 py-0.5 font-mono text-xs text-texto-suave">
                  {secao.perguntas.length} {secao.perguntas.length === 1 ? "pergunta" : "perguntas"}
                </span>
              ) : null}
              <span className={`rounded border px-2 py-0.5 font-mono text-xs ${ROTULOS_DE_TRADUCAO[situacao].classe}`}>
                {ROTULOS_DE_TRADUCAO[situacao].texto}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
