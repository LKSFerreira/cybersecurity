import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BotaoConcluir, RegistradorDeVisita } from "@/componentes/acoes-da-secao";
import { AlternadorDeIdioma } from "@/componentes/alternador-de-idioma";
import { Markdown } from "@/componentes/markdown";
import { carregarSecao, type SecaoCarregada } from "@/conteudo/leitor";
import { lerProgresso } from "@/conteudo/progresso";
import { nomeDaPlataforma } from "@/conteudo/resumo";
import { chaveDaSecao } from "@/conteudo/tipos";

type Parametros = PageProps<"/[plataforma]/[modulo]/[secao]">["params"];

export default function PaginaDaSecao({ params }: PageProps<"/[plataforma]/[modulo]/[secao]">) {
  return (
    <Suspense fallback={<p className="font-mono text-texto-suave">carregando seção...</p>}>
      <ConteudoDaSecao params={params} />
    </Suspense>
  );
}

async function ConteudoDaSecao({ params }: { params: Parametros }) {
  const { plataforma, modulo: moduloSlug, secao: secaoSlug } = await params;
  const carregada = await carregarSecao(plataforma, moduloSlug, secaoSlug);
  if (!carregada) notFound();

  const { modulo, secao, traducao, original, situacao, anterior, proxima } = carregada;
  const chave = chaveDaSecao(plataforma, moduloSlug, secaoSlug);
  const estado = (await lerProgresso()).secoes[chave]?.estado ?? null;
  const caminhoDoModulo = `/${plataforma}/${moduloSlug}`;

  return (
    <article>
      <RegistradorDeVisita chave={chave} />

      <nav aria-label="Trilha" className="mb-6 font-mono text-sm text-texto-suave">
        <Link href="/" className="hover:text-ciano">início</Link>
        <span className="mx-2 text-magenta">/</span>
        <span>{nomeDaPlataforma(plataforma)}</span>
        <span className="mx-2 text-magenta">/</span>
        <Link href={caminhoDoModulo} className="hover:text-ciano">{modulo.titulo}</Link>
        <span className="mx-2 text-magenta">/</span>
        <span className="text-texto">seção {String(secao.ordem).padStart(2, "0")} de {modulo.secoes.length}</span>
      </nav>

      <AvisoDeTraducao situacao={situacao} />

      <AlternadorDeIdioma
        traducao={traducao ? <Markdown texto={traducao.corpo} plataforma={plataforma} modulo={moduloSlug} /> : null}
        original={<Markdown texto={original} plataforma={plataforma} modulo={moduloSlug} />}
      />

      <div className="mt-12 max-w-[72ch] space-y-6">
        {secao.tem_laboratorio ? <BlocoDeLaboratorio url={secao.url} /> : null}
        {secao.perguntas.length > 0 ? <BlocoDePerguntas carregada={carregada} /> : null}
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-borda pt-8">
        <BotaoConcluir chave={chave} estado={estado} />
        <div className="flex gap-3 font-mono text-sm">
          {anterior ? (
            <Link href={`${caminhoDoModulo}/${anterior.slug}`} className="rounded border border-borda px-3 py-2 hover:border-ciano hover:text-ciano">
              ← anterior
            </Link>
          ) : null}
          {proxima ? (
            <Link href={`${caminhoDoModulo}/${proxima.slug}`} className="rounded border border-borda px-3 py-2 hover:border-ciano hover:text-ciano">
              próxima →
            </Link>
          ) : (
            <Link href={caminhoDoModulo} className="rounded border border-borda px-3 py-2 hover:border-ciano hover:text-ciano">
              voltar ao módulo
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}

function AvisoDeTraducao({ situacao }: { situacao: SecaoCarregada["situacao"] }) {
  if (situacao === "traduzida") return null;
  const desatualizada = situacao === "desatualizada";
  return (
    <p
      role="status"
      className={`mb-6 max-w-[72ch] rounded-md border px-4 py-3 text-sm ${
        desatualizada ? "border-ambar/50 bg-ambar/5 text-ambar" : "border-borda bg-painel text-texto-suave"
      }`}
    >
      {desatualizada
        ? "O original mudou desde a tradução. O texto em pt-BR pode estar incompleto; confira o original ou rode /traduzir de novo."
        : "Esta seção ainda não foi traduzida. Mostrando o original em inglês; rode /traduzir para gerar a versão em pt-BR."}
    </p>
  );
}

function BlocoDeLaboratorio({ url }: { url: string }) {
  return (
    <aside className="moldura rounded-lg border-l-4 border-l-magenta p-5">
      <p className="font-mono text-xs tracking-widest text-magenta">{"// LABORATÓRIO PRÁTICO"}</p>
      <p className="mt-2">
        Esta etapa tem um alvo real para praticar. A teoria está acima em pt-BR; a prática acontece na plataforma,
        exatamente nesta seção.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block rounded-md border border-magenta bg-magenta/10 px-4 py-2 font-titulo font-bold text-magenta transition hover:bg-magenta/20"
      >
        Abrir o laboratório na plataforma ↗
      </a>
    </aside>
  );
}

function BlocoDePerguntas({ carregada }: { carregada: SecaoCarregada }) {
  const { secao, traducao } = carregada;
  const perguntas = traducao?.frontMatter.perguntas.length === secao.perguntas.length
    ? traducao.frontMatter.perguntas
    : secao.perguntas;

  return (
    <aside className="moldura rounded-lg p-5">
      <p className="font-mono text-xs tracking-widest text-ciano">{"// PERGUNTAS DA SEÇÃO"}</p>
      <ol className="mt-3 list-decimal space-y-3 pl-5">
        {perguntas.map((pergunta, indice) => (
          <li key={indice}>
            {pergunta}
            {perguntas !== secao.perguntas ? (
              <span className="mt-1 block font-mono text-xs text-texto-suave">EN: {secao.perguntas[indice]}</span>
            ) : null}
          </li>
        ))}
      </ol>
      <a
        href={secao.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-sm text-ciano underline underline-offset-2"
      >
        Responder na plataforma ↗
      </a>
    </aside>
  );
}
