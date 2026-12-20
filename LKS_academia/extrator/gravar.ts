/**
 * Gravação de um módulo extraído no formato do contrato de conteúdo:
 * `modulo.json`, `en/NN-slug.md` e `imagens/`.
 *
 * Reextrair o mesmo módulo só regrava o que mudou: uma seção cujo hash não
 * mudou não é reescrita, e uma imagem que já existe não é baixada de novo.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { APIRequestContext } from "playwright";
import { calcularHashDoOriginal } from "../src/conteudo/hash";
import { nomeDoArquivoDaSecao, pastaDoModulo } from "../src/conteudo/leitor";
import { esquemaModulo, type Modulo, type Secao } from "../src/conteudo/tipos";
import { PAUSA_ENTRE_PAGINAS_MS, pausar } from "./configuracao";
import type { ImagemEncontrada } from "./converter";

export type SecaoExtraida = Omit<Secao, "hash_original"> & { markdown: string; imagens: ImagemEncontrada[] };
export type ModuloExtraido = Omit<Modulo, "secoes" | "extraido_em"> & { secoes: SecaoExtraida[] };

export type ResumoDaGravacao = { secoesNovasOuAlteradas: string[]; secoesIguais: number; imagensBaixadas: number };

async function baixarImagens(
  requisicoes: APIRequestContext,
  imagens: ImagemEncontrada[],
  pastaDeImagens: string,
): Promise<number> {
  let baixadas = 0;
  for (const imagem of imagens) {
    const destino = path.join(pastaDeImagens, imagem.arquivo);
    if (existsSync(destino)) continue;
    await pausar(PAUSA_ENTRE_PAGINAS_MS / 4);
    const resposta = await requisicoes.get(imagem.urlOriginal);
    if (!resposta.ok()) {
      throw new Error(`Falha ao baixar a imagem ${imagem.urlOriginal}: HTTP ${resposta.status()}`);
    }
    await writeFile(destino, await resposta.body());
    baixadas += 1;
  }
  return baixadas;
}

export async function gravarModulo(extraido: ModuloExtraido, requisicoes: APIRequestContext): Promise<ResumoDaGravacao> {
  const pasta = pastaDoModulo(extraido.plataforma, extraido.slug);
  await Promise.all(["en", "pt-BR", "imagens"].map((subpasta) => mkdir(path.join(pasta, subpasta), { recursive: true })));

  const resumo: ResumoDaGravacao = { secoesNovasOuAlteradas: [], secoesIguais: 0, imagensBaixadas: 0 };
  const secoes: Secao[] = [];

  for (const { markdown, imagens, ...dadosDaSecao } of extraido.secoes) {
    const secao: Secao = { ...dadosDaSecao, hash_original: calcularHashDoOriginal(markdown) };
    secoes.push(secao);

    const arquivo = path.join(pasta, "en", nomeDoArquivoDaSecao(secao));
    const anterior = existsSync(arquivo) ? await readFile(arquivo, "utf-8") : null;
    if (anterior !== null && calcularHashDoOriginal(anterior) === secao.hash_original) {
      resumo.secoesIguais += 1;
    } else {
      await writeFile(arquivo, markdown, "utf-8");
      resumo.secoesNovasOuAlteradas.push(secao.slug);
    }
    resumo.imagensBaixadas += await baixarImagens(requisicoes, imagens, path.join(pasta, "imagens"));
  }

  const modulo = esquemaModulo.parse({
    ...extraido,
    extraido_em: new Date().toISOString().slice(0, 10),
    secoes,
  });
  await writeFile(path.join(pasta, "modulo.json"), `${JSON.stringify(modulo, null, 2)}\n`, "utf-8");
  return resumo;
}
