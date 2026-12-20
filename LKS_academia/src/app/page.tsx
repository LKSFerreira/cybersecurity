import Link from "next/link";
import { Suspense } from "react";
import { BarraDeProgresso } from "@/componentes/barra-de-progresso";
import { listarModulos, listarPlataformas } from "@/conteudo/leitor";
import { lerProgresso } from "@/conteudo/progresso";
import { nomeDaPlataforma, resumirModulo } from "@/conteudo/resumo";

export default function PaginaInicial() {
  return (
    <>
      <section className="mb-12">
        <p className="mb-2 font-mono text-sm text-magenta">&gt; iniciar_sessao_de_estudo</p>
        <h1 className="font-titulo text-4xl font-bold text-ciano brilho-ciano">O que vamos estudar hoje?</h1>
        <p className="mt-3 max-w-2xl text-texto-suave">
          Escolha a plataforma e o módulo. O texto está em pt-BR, com o original em inglês a um clique, e cada
          laboratório leva para a etapa exata na plataforma.
        </p>
      </section>
      <Suspense fallback={<p className="font-mono text-texto-suave">carregando módulos...</p>}>
        <ListaDePlataformas />
      </Suspense>
    </>
  );
}

async function ListaDePlataformas() {
  const [plataformas, progresso] = await Promise.all([listarPlataformas(), lerProgresso()]);

  if (plataformas.length === 0) {
    return (
      <p className="moldura rounded-md p-6 text-texto-suave">
        Nenhum conteúdo em <code className="text-ciano">conteudo/</code> ainda. Extraia um módulo com{" "}
        <code className="text-ciano">npm run htb:extrair</code>.
      </p>
    );
  }

  return (
    <div className="space-y-12">
      {await Promise.all(
        plataformas.map(async (plataforma) => {
          const modulos = await listarModulos(plataforma);
          return (
            <section key={plataforma}>
              <h2 className="mb-4 font-titulo text-xl font-bold tracking-wide text-magenta brilho-magenta">
                {nomeDaPlataforma(plataforma)}
              </h2>
              <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {modulos.map((modulo) => {
                  const resumo = resumirModulo(modulo, progresso);
                  return (
                    <li key={modulo.slug}>
                      <Link
                        href={`/${plataforma}/${modulo.slug}`}
                        className="moldura flex h-full flex-col gap-4 rounded-lg p-5 transition"
                      >
                        <div className="flex-1">
                          <p className="font-mono text-xs text-texto-suave">módulo #{modulo.id}</p>
                          <h3 className="mt-1 font-titulo text-lg font-bold text-texto">{modulo.titulo}</h3>
                        </div>
                        <BarraDeProgresso
                          percentual={resumo.percentual}
                          rotulo={`${resumo.concluidas}/${resumo.total} seções`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        }),
      )}
    </div>
  );
}
