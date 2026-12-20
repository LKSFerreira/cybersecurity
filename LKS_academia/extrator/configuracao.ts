/**
 * Configuração compartilhada pelos comandos do extrator.
 *
 * Decisões que valem para todos os comandos (IP-0001, revisão de 2026-12-17):
 * uma requisição por vez, com pausa entre elas; nunca contornar captcha, 2FA ou
 * limite de requisições; credenciais e sessão nunca impressas nem versionadas.
 */
import { existsSync } from "node:fs";
import path from "node:path";

export const RAIZ_DO_PROJETO = process.cwd();
export const PASTA_DA_SESSAO = path.join(RAIZ_DO_PROJETO, ".sessao");
export const ARQUIVO_DA_SESSAO = path.join(PASTA_DA_SESSAO, "estado.json");
export const PASTA_DE_DESCOBERTA = path.join(PASTA_DA_SESSAO, "descoberta");
export const ARQUIVO_DE_CREDENCIAIS = path.join(RAIZ_DO_PROJETO, ".env");

export const URL_DO_ACADEMY = "https://academy.hackthebox.com";
/** Página que só abre com sessão válida; sem ela, o site redireciona para o login. */
export const URL_QUE_EXIGE_LOGIN = `${URL_DO_ACADEMY}/dashboard`;
export const HOST_DO_LOGIN = "account.hackthebox.com";

/** Pausa entre páginas: ritmo de leitura humana, nunca rajadas. */
export const PAUSA_ENTRE_PAGINAS_MS = 4000;
export const TEMPO_MAXIMO_PARA_LOGIN_MS = 5 * 60 * 1000;

export type Credenciais = { email: string; senha: string };

/**
 * Lê `HTB_EMAIL` e `HTB_SENHA` do `.env`. Os valores nunca são impressos; um
 * erro aqui só diz qual variável falta.
 */
export function lerCredenciais(): Credenciais {
  if (!existsSync(ARQUIVO_DE_CREDENCIAIS)) {
    throw new Error(
      "Arquivo LKS_academia/.env não encontrado. Copie .env.example para .env e preencha HTB_EMAIL e HTB_SENHA.",
    );
  }
  process.loadEnvFile(ARQUIVO_DE_CREDENCIAIS);
  const email = process.env.HTB_EMAIL?.trim();
  const senha = process.env.HTB_SENHA;
  if (!email) throw new Error("HTB_EMAIL está vazio no .env.");
  if (!senha) throw new Error("HTB_SENHA está vazio no .env.");
  return { email, senha };
}

export function pausar(milissegundos: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, milissegundos));
}
