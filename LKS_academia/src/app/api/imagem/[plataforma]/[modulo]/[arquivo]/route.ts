/**
 * Serve as imagens baixadas pelo extrator, que ficam fora de `public/`
 * (em `conteudo/<plataforma>/<modulo>/imagens/`) para que o conteúdo de cada
 * módulo fique junto numa pasta só.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ErroDeConteudo, pastaDoModulo } from "@/conteudo/leitor";

const PADRAO_DE_ARQUIVO = /^[A-Za-z0-9][A-Za-z0-9._-]*\.(png|jpe?g|gif|webp|svg)$/;
const TIPOS_POR_EXTENSAO: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
};

export async function GET(
  _requisicao: Request,
  contexto: RouteContext<"/api/imagem/[plataforma]/[modulo]/[arquivo]">,
) {
  const { plataforma, modulo, arquivo } = await contexto.params;
  const extensao = PADRAO_DE_ARQUIVO.exec(arquivo)?.[1];
  if (!extensao || arquivo.includes("..")) {
    return new Response("Nome de imagem inválido.", { status: 400 });
  }

  try {
    const caminho = path.join(pastaDoModulo(plataforma, modulo), "imagens", arquivo);
    const conteudo = await readFile(caminho);
    return new Response(conteudo, {
      headers: {
        "Content-Type": TIPOS_POR_EXTENSAO[extensao.toLowerCase()],
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
      },
    });
  } catch (erro) {
    if (erro instanceof ErroDeConteudo) return new Response(erro.message, { status: 400 });
    if (erro instanceof Error && "code" in erro && erro.code === "ENOENT") {
      return new Response(`Imagem não encontrada: ${plataforma}/${modulo}/${arquivo}`, { status: 404 });
    }
    throw erro;
  }
}
