/**
 * `npm run htb:login`: login semiautomático no HTB.
 *
 * Preenche e-mail e senha a partir do `.env` num navegador visível. A
 * verificação anti-robô (Cloudflare Turnstile), o clique em "Sign in" e o 2FA
 * ficam com o usuário: a ferramenta nunca tenta resolver nem contornar esses
 * desafios. Quando o login termina, a sessão é salva para os outros comandos.
 */
import { HOST_DO_LOGIN, TEMPO_MAXIMO_PARA_LOGIN_MS, URL_QUE_EXIGE_LOGIN, lerCredenciais } from "./configuracao";
import { abrirNavegador, recusarCookiesOpcionais, salvarSessao, sessaoEstaAtiva } from "./navegador";

async function principal(): Promise<void> {
  const credenciais = lerCredenciais();
  const { navegador, contexto, pagina } = await abrirNavegador({ visivel: true, usarSessaoSalva: false });

  try {
    await pagina.goto(URL_QUE_EXIGE_LOGIN, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await pagina.waitForTimeout(2000);
    await recusarCookiesOpcionais(pagina);

    await pagina.locator("#loginEmail").fill(credenciais.email);
    await pagina.locator("#loginPassword").fill(credenciais.senha);

    console.log("E-mail e senha preenchidos na janela do navegador.");
    console.log("Agora é com você: resolva a verificação (se aparecer), clique em \"Sign in\" e conclua o 2FA, se houver.");
    console.log(`Aguardando até ${TEMPO_MAXIMO_PARA_LOGIN_MS / 60_000} minutos...`);

    await pagina.waitForURL((endereco) => endereco.host !== HOST_DO_LOGIN, { timeout: TEMPO_MAXIMO_PARA_LOGIN_MS });

    if (!(await sessaoEstaAtiva(pagina))) {
      throw new Error("O login parece ter terminado, mas o Academy ainda redireciona para a tela de login. Tente de novo.");
    }
    await salvarSessao(contexto);
    console.log("Login concluído. Sessão salva em LKS_academia/.sessao/ (ignorada pelo git).");
  } finally {
    await navegador.close();
  }
}

principal().catch((erro: unknown) => {
  console.error(`Falha no login: ${erro instanceof Error ? erro.message : String(erro)}`);
  process.exitCode = 1;
});
