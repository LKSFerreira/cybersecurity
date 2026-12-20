/**
 * `npm run conteudo:verificar -- [plataforma/modulo ...]`: confere se cada
 * tradução em `pt-BR/` preserva o que nunca pode mudar em relação ao original
 * em `en/`.
 *
 * Falha (código de saída 1) quando:
 * - um bloco de código difere do original em conteúdo, linguagem ou ordem;
 * - imagens ou links diferem (ordem das imagens, conjunto dos links);
 * - o número de títulos, de perguntas, de tabelas ou de linhas de uma tabela muda;
 * - o front matter falta, é inválido ou aponta para outra seção;
 * - a tradução está desatualizada (hash do original mudou).
 *
 * Só avisa (não falha) quando o conjunto de código inline muda, porque a
 * tradução pode legitimamente citar um termo técnico a mais ao explicá-lo.
 * Seções sem tradução aparecem como pendentes; com `--exigir-completa`, falham.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Root } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import {
  carregarModulo,
  ErroDeConteudo,
  interpretarTraducao,
  listarModulos,
  listarPlataformas,
  nomeDoArquivoDaSecao,
  pastaDoModulo,
} from "../src/conteudo/leitor";
import type { Modulo, Secao } from "../src/conteudo/tipos";

type Estrutura = {
  blocosDeCodigo: string[];
  codigoInline: string[];
  imagens: string[];
  links: string[];
  titulos: number;
  linhasPorTabela: number[];
};

type Resultado = { falhas: string[]; avisos: string[]; pendente: boolean };

const analisador = unified().use(remarkParse).use(remarkGfm);

function extrairEstrutura(markdown: string): Estrutura {
  const arvore = analisador.parse(markdown) as Root;
  const estrutura: Estrutura = { blocosDeCodigo: [], codigoInline: [], imagens: [], links: [], titulos: 0, linhasPorTabela: [] };
  visit(arvore, (no) => {
    if (no.type === "code") estrutura.blocosDeCodigo.push(`[${no.lang ?? ""}]\n${no.value}`);
    if (no.type === "inlineCode") estrutura.codigoInline.push(no.value);
    if (no.type === "image") estrutura.imagens.push(no.url);
    if (no.type === "link") estrutura.links.push(no.url);
    if (no.type === "heading") estrutura.titulos += 1;
    if (no.type === "table") estrutura.linhasPorTabela.push(no.children.length);
  });
  return estrutura;
}

function diferencaDeConjunto(original: string[], traducao: string[]): { faltando: string[]; sobrando: string[] } {
  const contar = (lista: string[]) => lista.reduce((mapa, item) => mapa.set(item, (mapa.get(item) ?? 0) + 1), new Map<string, number>());
  const doOriginal = contar(original);
  const daTraducao = contar(traducao);
  const faltando = [...doOriginal].filter(([item, vezes]) => (daTraducao.get(item) ?? 0) < vezes).map(([item]) => item);
  const sobrando = [...daTraducao].filter(([item, vezes]) => (doOriginal.get(item) ?? 0) < vezes).map(([item]) => item);
  return { faltando, sobrando };
}

function resumir(texto: string): string {
  const linha = texto.replace(/\s+/g, " ").trim();
  return linha.length > 70 ? `${linha.slice(0, 70)}...` : linha;
}

function compararBlocosDeCodigo(original: string[], traducao: string[], falhas: string[]): void {
  if (original.length !== traducao.length) {
    falhas.push(`blocos de código: ${original.length} no original, ${traducao.length} na tradução`);
  }
  const limite = Math.min(original.length, traducao.length);
  for (let indice = 0; indice < limite; indice += 1) {
    if (original[indice] !== traducao[indice]) {
      falhas.push(`bloco de código ${indice + 1} difere do original: "${resumir(original[indice])}"`);
    }
  }
}

async function verificarSecao(modulo: Modulo, secao: Secao): Promise<Resultado> {
  const resultado: Resultado = { falhas: [], avisos: [], pendente: false };
  const pasta = pastaDoModulo(modulo.plataforma, modulo.slug);
  const arquivo = nomeDoArquivoDaSecao(secao);
  const original = await readFile(path.join(pasta, "en", arquivo), "utf-8");

  let textoDaTraducao: string;
  try {
    textoDaTraducao = await readFile(path.join(pasta, "pt-BR", arquivo), "utf-8");
  } catch {
    resultado.pendente = true;
    return resultado;
  }

  let traducao;
  try {
    traducao = interpretarTraducao(textoDaTraducao, `pt-BR/${arquivo}`);
  } catch (erro) {
    resultado.falhas.push(erro instanceof ErroDeConteudo ? erro.message : String(erro));
    return resultado;
  }

  const { frontMatter, corpo } = traducao;
  if (frontMatter.secao_id !== secao.id) {
    resultado.falhas.push(`secao_id "${frontMatter.secao_id}" não corresponde à seção "${secao.id}"`);
  }
  if (frontMatter.hash_original !== secao.hash_original) {
    resultado.falhas.push("desatualizada: o original mudou depois da tradução (hash_original diferente)");
  }
  if (frontMatter.perguntas.length !== secao.perguntas.length) {
    resultado.falhas.push(`perguntas: ${secao.perguntas.length} no original, ${frontMatter.perguntas.length} na tradução`);
  }

  const doOriginal = extrairEstrutura(original);
  const daTraducao = extrairEstrutura(corpo);

  compararBlocosDeCodigo(doOriginal.blocosDeCodigo, daTraducao.blocosDeCodigo, resultado.falhas);
  if (doOriginal.imagens.join("\n") !== daTraducao.imagens.join("\n")) {
    resultado.falhas.push(`imagens diferentes do original (ordem ou arquivos): ${doOriginal.imagens.length} x ${daTraducao.imagens.length}`);
  }
  const links = diferencaDeConjunto(doOriginal.links, daTraducao.links);
  if (links.faltando.length > 0) resultado.falhas.push(`links faltando: ${links.faltando.join(", ")}`);
  if (links.sobrando.length > 0) resultado.falhas.push(`links a mais: ${links.sobrando.join(", ")}`);
  if (doOriginal.titulos !== daTraducao.titulos) {
    resultado.falhas.push(`títulos: ${doOriginal.titulos} no original, ${daTraducao.titulos} na tradução`);
  }
  if (doOriginal.linhasPorTabela.join(",") !== daTraducao.linhasPorTabela.join(",")) {
    resultado.falhas.push(
      `tabelas (linhas por tabela): [${doOriginal.linhasPorTabela.join(", ")}] no original, [${daTraducao.linhasPorTabela.join(", ")}] na tradução`,
    );
  }

  const inline = diferencaDeConjunto(doOriginal.codigoInline, daTraducao.codigoInline);
  if (inline.faltando.length > 0) resultado.avisos.push(`código inline ausente na tradução: ${inline.faltando.map((item) => `\`${item}\``).join(", ")}`);
  if (inline.sobrando.length > 0) resultado.avisos.push(`código inline a mais na tradução: ${inline.sobrando.map((item) => `\`${item}\``).join(", ")}`);

  return resultado;
}

async function modulosPedidos(argumentos: string[]): Promise<Modulo[]> {
  if (argumentos.length > 0) {
    return Promise.all(
      argumentos.map((argumento) => {
        const [plataforma, modulo] = argumento.split("/");
        if (!plataforma || !modulo) throw new Error(`Use plataforma/modulo, por exemplo htb/web-requests (recebido: "${argumento}").`);
        return carregarModulo(plataforma, modulo);
      }),
    );
  }
  const plataformas = await listarPlataformas();
  return (await Promise.all(plataformas.map(listarModulos))).flat();
}

async function principal(): Promise<void> {
  const argumentos = process.argv.slice(2);
  const exigirCompleta = argumentos.includes("--exigir-completa");
  const modulos = await modulosPedidos(argumentos.filter((argumento) => !argumento.startsWith("--")));

  let totalDeFalhas = 0;
  for (const modulo of modulos) {
    console.log(`\n${modulo.plataforma}/${modulo.slug} - ${modulo.titulo}`);
    for (const secao of modulo.secoes) {
      const resultado = await verificarSecao(modulo, secao);
      const rotulo = `  ${String(secao.ordem).padStart(2, "0")} ${secao.slug}`;
      if (resultado.pendente) {
        console.log(`${rotulo}: pendente (sem tradução)`);
        if (exigirCompleta) totalDeFalhas += 1;
        continue;
      }
      console.log(`${rotulo}: ${resultado.falhas.length === 0 ? "ok" : "FALHOU"}`);
      resultado.falhas.forEach((falha) => console.log(`      ✗ ${falha}`));
      resultado.avisos.forEach((aviso) => console.log(`      ! ${aviso}`));
      totalDeFalhas += resultado.falhas.length;
    }
  }

  console.log(totalDeFalhas === 0 ? "\nNenhuma divergência encontrada." : `\n${totalDeFalhas} divergência(s) encontrada(s).`);
  if (totalDeFalhas > 0) process.exitCode = 1;
}

principal().catch((erro: unknown) => {
  console.error(`Falha na verificação: ${erro instanceof Error ? erro.message : String(erro)}`);
  process.exitCode = 1;
});
