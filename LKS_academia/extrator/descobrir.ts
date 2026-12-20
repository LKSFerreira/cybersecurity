/**
 * `npm run htb:descobrir -- [url ...]`: registra como o Academy monta as páginas.
 *
 * Roda uma vez, antes de escrever o mapeamento e a extração, para que os
 * seletores sejam baseados no site real e não em suposição. Para cada URL,
 * salva em `.sessao/descoberta/<data>/` (ignorado pelo git): o HTML
 * renderizado, uma captura de tela e as respostas JSON que a própria página
 * pediu ao servidor (a API interna que o site usa, se houver).
 *
 * Sem URL, visita a lista de módulos e o módulo 77 (Getting Started).
 * Com `--visivel`, abre o navegador com janela (útil se o Cloudflare barrar o
 * modo sem janela).
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Response } from "playwright";
import { PASTA_DE_DESCOBERTA, PAUSA_ENTRE_PAGINAS_MS, URL_DO_ACADEMY, pausar } from "./configuracao";
import { abrirNavegador, sessaoEstaAtiva } from "./navegador";

const URLS_PADRAO = [`${URL_DO_ACADEMY}/modules`, `${URL_DO_ACADEMY}/module/77`];
const LIMITE_DO_CORPO_JSON = 20_000;

type RespostaRegistrada = { url: string; status: number; corpo: string };

function nomeSeguro(endereco: string): string {
  return endereco.replace(/^https?:\/\//, "").replace(/[^a-zA-Z0-9]+/g, "_").slice(0, 80);
}

async function registrarSeForJson(resposta: Response, destino: RespostaRegistrada[]): Promise<void> {
  const tipo = resposta.headers()["content-type"] ?? "";
  if (!tipo.includes("application/json")) return;
  const corpo = await resposta.text().catch(() => "(corpo indisponível)");
  destino.push({ url: resposta.url(), status: resposta.status(), corpo: corpo.slice(0, LIMITE_DO_CORPO_JSON) });
}

async function principal(): Promise<void> {
  const argumentos = process.argv.slice(2);
  const visivel = argumentos.includes("--visivel");
  const informados = argumentos.filter((argumento) => argumento !== "--visivel");
  const enderecos = informados.length > 0 ? informados : URLS_PADRAO;
  const pasta = path.join(PASTA_DE_DESCOBERTA, new Date().toISOString().replace(/[:.]/g, "-"));
  await mkdir(pasta, { recursive: true });

  const { navegador, pagina } = await abrirNavegador({ visivel, usarSessaoSalva: true });
  try {
    if (!(await sessaoEstaAtiva(pagina))) {
      throw new Error("Sessão ausente ou expirada. Rode `npm run htb:login` primeiro.");
    }

    for (const endereco of enderecos) {
      await pausar(PAUSA_ENTRE_PAGINAS_MS);
      const respostas: RespostaRegistrada[] = [];
      const ouvinte = (resposta: Response) => void registrarSeForJson(resposta, respostas);
      pagina.on("response", ouvinte);

      await pagina.goto(endereco, { waitUntil: "networkidle", timeout: 90_000 });
      await pagina.waitForTimeout(2000);
      pagina.off("response", ouvinte);

      const prefixo = path.join(pasta, nomeSeguro(endereco));
      await writeFile(`${prefixo}.html`, await pagina.content(), "utf-8");
      await pagina.screenshot({ path: `${prefixo}.png`, fullPage: true });
      await writeFile(`${prefixo}.respostas.json`, JSON.stringify(respostas, null, 2), "utf-8");
      console.log(`Registrado: ${endereco} -> URL final ${pagina.url()} (${respostas.length} respostas JSON)`);
    }
    console.log(`Descoberta salva em ${path.relative(process.cwd(), pasta)}`);
  } finally {
    await navegador.close();
  }
}

principal().catch((erro: unknown) => {
  console.error(`Falha na descoberta: ${erro instanceof Error ? erro.message : String(erro)}`);
  process.exitCode = 1;
});
