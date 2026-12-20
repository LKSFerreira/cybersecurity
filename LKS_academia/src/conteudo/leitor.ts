/**
 * Leitura do conteúdo extraído e traduzido, a partir de `LKS_academia/conteudo/`.
 *
 * Só roda no servidor (usa `node:fs`). Todo segmento de caminho vindo da URL é
 * validado como slug antes de tocar o disco, para que `../` nunca escape da
 * pasta de conteúdo.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse as interpretarYaml } from "yaml";
import {
  esquemaFrontMatterTraducao,
  esquemaModulo,
  type FrontMatterTraducao,
  type Modulo,
  type Secao,
  type SituacaoDaTraducao,
} from "./tipos";

export const RAIZ_DO_CONTEUDO = path.join(process.cwd(), "conteudo");
const PADRAO_DE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PADRAO_DE_FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export type Traducao = {
  frontMatter: FrontMatterTraducao;
  corpo: string;
};

export type SecaoCarregada = {
  modulo: Modulo;
  secao: Secao;
  anterior: Secao | null;
  proxima: Secao | null;
  original: string;
  traducao: Traducao | null;
  situacao: SituacaoDaTraducao;
};

export class ErroDeConteudo extends Error {}

function exigirSlug(valor: string, descricao: string): string {
  if (!PADRAO_DE_SLUG.test(valor)) {
    throw new ErroDeConteudo(`Valor inválido para ${descricao}: "${valor}" não é um slug.`);
  }
  return valor;
}

function indicaArquivoAusente(erro: unknown): boolean {
  return erro instanceof Error && "code" in erro && erro.code === "ENOENT";
}

/** Nome do arquivo de uma seção, igual em `en/` e `pt-BR/`: `03-slug.md`. */
export function nomeDoArquivoDaSecao(secao: Secao): string {
  return `${String(secao.ordem).padStart(2, "0")}-${secao.slug}.md`;
}

export function pastaDoModulo(plataforma: string, modulo: string): string {
  return path.join(
    RAIZ_DO_CONTEUDO,
    exigirSlug(plataforma, "plataforma"),
    exigirSlug(modulo, "módulo"),
  );
}

async function listarSubpastas(pasta: string): Promise<string[]> {
  try {
    const entradas = await readdir(pasta, { withFileTypes: true });
    return entradas
      .filter((entrada) => entrada.isDirectory() && PADRAO_DE_SLUG.test(entrada.name))
      .map((entrada) => entrada.name)
      .sort();
  } catch (erro) {
    if (indicaArquivoAusente(erro)) return [];
    throw erro;
  }
}

export async function listarPlataformas(): Promise<string[]> {
  return listarSubpastas(RAIZ_DO_CONTEUDO);
}

export async function carregarModulo(plataforma: string, modulo: string): Promise<Modulo> {
  const caminho = path.join(pastaDoModulo(plataforma, modulo), "modulo.json");
  const bruto: unknown = JSON.parse(await readFile(caminho, "utf-8"));
  const resultado = esquemaModulo.safeParse(bruto);
  if (!resultado.success) {
    throw new ErroDeConteudo(
      `modulo.json inválido em ${plataforma}/${modulo}: ${resultado.error.message}`,
    );
  }
  return resultado.data;
}

/** Para as páginas: `null` vira 404; um `modulo.json` quebrado continua sendo erro visível. */
export async function carregarModuloSeExistir(plataforma: string, modulo: string): Promise<Modulo | null> {
  if (!PADRAO_DE_SLUG.test(plataforma) || !PADRAO_DE_SLUG.test(modulo)) return null;
  try {
    return await carregarModulo(plataforma, modulo);
  } catch (erro) {
    if (indicaArquivoAusente(erro)) return null;
    throw erro;
  }
}

export async function listarModulos(plataforma: string): Promise<Modulo[]> {
  const pastas = await listarSubpastas(path.join(RAIZ_DO_CONTEUDO, exigirSlug(plataforma, "plataforma")));
  return Promise.all(pastas.map((modulo) => carregarModulo(plataforma, modulo)));
}

/** Separa o front matter YAML do corpo Markdown e valida contra o contrato. */
export function interpretarTraducao(texto: string, origem: string): Traducao {
  const encontrado = PADRAO_DE_FRONT_MATTER.exec(texto);
  if (!encontrado) {
    throw new ErroDeConteudo(`Tradução sem front matter: ${origem}`);
  }
  const resultado = esquemaFrontMatterTraducao.safeParse(interpretarYaml(encontrado[1]));
  if (!resultado.success) {
    throw new ErroDeConteudo(`Front matter inválido em ${origem}: ${resultado.error.message}`);
  }
  return { frontMatter: resultado.data, corpo: texto.slice(encontrado[0].length) };
}

async function lerSeExistir(caminho: string): Promise<string | null> {
  try {
    return await readFile(caminho, "utf-8");
  } catch (erro) {
    if (indicaArquivoAusente(erro)) return null;
    throw erro;
  }
}

export async function lerTraducao(
  plataforma: string,
  modulo: string,
  secao: Secao,
): Promise<Traducao | null> {
  const caminho = path.join(pastaDoModulo(plataforma, modulo), "pt-BR", nomeDoArquivoDaSecao(secao));
  const texto = await lerSeExistir(caminho);
  return texto === null ? null : interpretarTraducao(texto, caminho);
}

export function situacaoDaTraducao(secao: Secao, traducao: Traducao | null): SituacaoDaTraducao {
  if (traducao === null) return "pendente";
  return traducao.frontMatter.hash_original === secao.hash_original ? "traduzida" : "desatualizada";
}

export async function carregarSecao(
  plataforma: string,
  moduloSlug: string,
  secaoSlug: string,
): Promise<SecaoCarregada | null> {
  const modulo = await carregarModuloSeExistir(plataforma, moduloSlug);
  if (modulo === null) return null;
  const indice = modulo.secoes.findIndex((secao) => secao.slug === secaoSlug);
  if (indice === -1) return null;

  const secao = modulo.secoes[indice];
  const pasta = pastaDoModulo(plataforma, moduloSlug);
  const original = await readFile(path.join(pasta, "en", nomeDoArquivoDaSecao(secao)), "utf-8");
  const traducao = await lerTraducao(plataforma, moduloSlug, secao);

  return {
    modulo,
    secao,
    anterior: modulo.secoes[indice - 1] ?? null,
    proxima: modulo.secoes[indice + 1] ?? null,
    original,
    traducao,
    situacao: situacaoDaTraducao(secao, traducao),
  };
}
