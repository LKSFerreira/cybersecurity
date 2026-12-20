/**
 * Abertura do navegador com a sessão salva do HTB.
 *
 * A sessão (cookies e armazenamento local) fica em `.sessao/estado.json`,
 * ignorado pelo git. Quem tem esse arquivo está logado na conta: ele nunca é
 * impresso, copiado ou enviado a lugar nenhum.
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright";
import { ARQUIVO_DA_SESSAO, HOST_DO_LOGIN, PASTA_DA_SESSAO, URL_QUE_EXIGE_LOGIN } from "./configuracao";

export type NavegadorAberto = {
  navegador: Browser;
  contexto: BrowserContext;
  pagina: Page;
};

export async function abrirNavegador(opcoes: { visivel: boolean; usarSessaoSalva: boolean }): Promise<NavegadorAberto> {
  const navegador = await chromium.launch({ headless: !opcoes.visivel });
  const contexto = await navegador.newContext({
    storageState: opcoes.usarSessaoSalva && existsSync(ARQUIVO_DA_SESSAO) ? ARQUIVO_DA_SESSAO : undefined,
    locale: "en-US",
    viewport: { width: 1366, height: 900 },
  });
  const pagina = await contexto.newPage();
  return { navegador, contexto, pagina };
}

export async function salvarSessao(contexto: BrowserContext): Promise<void> {
  await mkdir(PASTA_DA_SESSAO, { recursive: true });
  await contexto.storageState({ path: ARQUIVO_DA_SESSAO });
}

/** Abre uma página que exige login e confere se o site não mandou para a tela de login. */
export async function sessaoEstaAtiva(pagina: Page): Promise<boolean> {
  await pagina.goto(URL_QUE_EXIGE_LOGIN, { waitUntil: "domcontentloaded", timeout: 60_000 });
  return new URL(pagina.url()).host !== HOST_DO_LOGIN;
}

/** Recusa o banner de cookies (só os necessários), se ele aparecer. */
export async function recusarCookiesOpcionais(pagina: Page): Promise<void> {
  const botao = pagina.locator("#CybotCookiebotDialogBodyButtonDecline");
  if (await botao.isVisible().catch(() => false)) await botao.click();
}
