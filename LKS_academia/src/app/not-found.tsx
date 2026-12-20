import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <section className="py-16 text-center">
      <p className="font-mono text-6xl font-bold text-magenta brilho-magenta">404</p>
      <h1 className="mt-4 font-titulo text-2xl font-bold text-ciano">Alvo não encontrado</h1>
      <p className="mt-2 text-texto-suave">
        Este módulo ou seção não existe em <code className="text-ciano">conteudo/</code>.
      </p>
      <Link href="/" className="mt-8 inline-block rounded-md border border-ciano px-5 py-2 font-titulo text-ciano hover:bg-ciano/10">
        Voltar ao início
      </Link>
    </section>
  );
}
