/**
 * Conversão do HTML de uma seção para o Markdown do contrato de conteúdo.
 *
 * Blocos de código preservam o texto exato e a linguagem; imagens passam a
 * apontar para `../imagens/<arquivo>` (o mesmo caminho que o app e a
 * pré-visualização do GitHub entendem) e a lista de imagens volta para quem
 * chamou baixá-las.
 */
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

export type ImagemEncontrada = { urlOriginal: string; arquivo: string };
export type SecaoConvertida = { markdown: string; imagens: ImagemEncontrada[] };

const EXTENSOES_DE_IMAGEM = /\.(png|jpe?g|gif|webp|svg)$/i;

function nomeDeArquivoDaImagem(endereco: URL, usados: Set<string>): string {
  const original = decodeURIComponent(endereco.pathname.split("/").pop() ?? "imagem");
  const extensao = EXTENSOES_DE_IMAGEM.exec(original)?.[0].toLowerCase() ?? ".png";
  const base =
    original
      .replace(EXTENSOES_DE_IMAGEM, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "imagem";

  let candidato = `${base}${extensao}`;
  for (let repeticao = 2; usados.has(candidato); repeticao += 1) {
    candidato = `${base}-${repeticao}${extensao}`;
  }
  usados.add(candidato);
  return candidato;
}

function linguagemDoBloco(elemento: HTMLElement): string {
  const codigo = elemento.querySelector("code");
  const classes = `${elemento.className} ${codigo?.className ?? ""}`;
  return /(?:language|lang)-([a-z0-9+#-]+)/i.exec(classes)?.[1]?.toLowerCase() ?? "";
}

export function converterHtmlParaMarkdown(html: string, urlDaPagina: string): SecaoConvertida {
  const imagens: ImagemEncontrada[] = [];
  const arquivosUsados = new Set<string>();
  const arquivoPorUrl = new Map<string, string>();

  const conversor = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
    emDelimiter: "*",
  });
  conversor.use(gfm);

  conversor.addRule("blocoDeCodigo", {
    filter: (no) => no.nodeName === "PRE",
    replacement: (_conteudo, no) => {
      const elemento = no as HTMLElement;
      const texto = (elemento.textContent ?? "").replace(/\n+$/, "");
      const cerca = texto.includes("```") ? "````" : "```";
      return `\n\n${cerca}${linguagemDoBloco(elemento)}\n${texto}\n${cerca}\n\n`;
    },
  });

  conversor.addRule("imagemLocal", {
    filter: "img",
    replacement: (_conteudo, no) => {
      const elemento = no as HTMLElement;
      const fonte = elemento.getAttribute("src") ?? elemento.getAttribute("data-src");
      if (!fonte || fonte.startsWith("data:")) return "";
      const endereco = new URL(fonte, urlDaPagina);
      const chave = endereco.href;
      let arquivo = arquivoPorUrl.get(chave);
      if (!arquivo) {
        arquivo = nomeDeArquivoDaImagem(endereco, arquivosUsados);
        arquivoPorUrl.set(chave, arquivo);
        imagens.push({ urlOriginal: chave, arquivo });
      }
      const descricao = (elemento.getAttribute("alt") ?? "").replace(/[[\]]/g, "");
      return `![${descricao}](../imagens/${arquivo})`;
    },
  });

  const markdown = conversor
    .turndown(html)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { markdown: `${markdown}\n`, imagens };
}
