---
titulo: LKS Academia, extração e tradução do HTB Academy com app de estudo em pt-BR
tipo: plano
status: em_execucao
nivel_de_dificuldade: dificil
criado_em: 2026-12-16
atualizado_em: 2026-12-17
implementado_em: null
responsaveis: [Lucas Ferreira]
relacionados: [ROADMAP.md, .agents/rules/ensino.md]
pendencias:
  - Usuário cria LKS_academia/.env com HTB_EMAIL e HTB_SENHA antes da Fase 2 (o agente nunca lê esse arquivo).
  - Usuário roda npm run htb:descobrir uma vez, para o extrator ser escrito sobre a estrutura real do site.
  - Usuário confirma o critério de "módulo gratuito" depois que a Fase 2 mostrar o que a plataforma informa.
  - Fase 4 (sincronização) suspensa: ver "Revisão de 2026-12-17".
---

> **Revisão de 2026-12-17 (substitui as linhas correspondentes da tabela de decisões abaixo).**
> A Política de Uso Aceitável do HTB (AUP, em vigor desde 01/04/2026) foi lida na íntegra. Ela proíbe acesso e extração automatizados, inclusive por agente de IA (seção 6.1 e Regra 8), a reprodução do material de treinamento fora da plataforma sem autorização (8.5, que vale também para módulos gratuitos) e o envio automatizado de conclusão ou progresso (11.3 b e d). Penalidade possível: de advertência a banimento permanente (16.4).
> Decisão do usuário, ciente desse risco: manter a extração automatizada, só para uso pessoal, com o conteúdo do HTB **fora do git** (`LKS_academia/conteudo/htb/` ignorado, nunca enviado ao GitHub). Salvaguardas mantidas: nunca contornar captcha, 2FA ou limites de requisição; uma requisição por vez, com pausa; só módulos gratuitos que a conta já abre. A Fase 4 (marcar conclusão no HTB por automação) fica suspensa: o link direto para a seção substitui o botão.

# IP-0001: LKS Academia

## Ideia em uma frase

Estudar o conteúdo **gratuito** do HTB Academy em pt-BR, traduzido com cuidado (sem a tradução literal das ferramentas automáticas), num app local com estética cibernética, mantendo o progresso alinhado com a conta do HTB e levando para a plataforma original na etapa exata em que há laboratório prático.

## Por que

- Copiar e colar à mão deixa lacunas e cria inconsistência (seção esquecida, link de imagem quebrado, trecho fora de ordem). Exemplo real: o commit `57d962f` corrigiu imagens que apontavam para um endereço antigo.
- Tradutores automáticos traduzem o que não devem (comandos, flags, nomes de cabeçalho HTTP) e traduzem ao pé da letra o que muda o sentido.
- Teoria sem prática não basta: o app precisa levar ao laboratório real no ponto certo.

## Decisões já tomadas (2026-12-16)

| Tema | Decisão |
| --- | --- |
| Login no HTB | Usuário e senha em `LKS_academia/.env` (ignorado pelo git). O agente nunca abre esse arquivo; a ferramenta nunca escreve a senha em log ou tela. Se aparecer captcha ou 2FA, a ferramenta abre o navegador visível para o usuário concluir. A sessão fica salva em `LKS_academia/.sessao/` (ignorada pelo git) para não logar a cada uso. |
| Onde fica o conteúdo | Neste repositório, **somente módulos gratuitos e de acesso público**. A ferramenta recusa extrair módulo que não consiga provar que é gratuito (falha fechada). |
| Quem traduz | O agente, numa sessão do Claude Code, via skill `/traduzir`, seguindo um guia de tradução; um script confere a integridade do resultado. |
| Progresso no HTB | Botão explícito por seção ("Marcar concluída no HTB"). Nada acontece sozinho. Só é implementado depois de verificar os termos de uso do HTB e o usuário decidir. |
| Stack | Next.js (App Router) + React + TypeScript, com `npm`. O extrator também em TypeScript (Playwright), para ter uma única toolchain no projeto. |
| Execução | Local (`npm run dev`), não é publicado na internet: o app lê e grava arquivos do disco e usa a sessão do HTB. |

## Escopo

**Entra:**

1. Ferramenta de mapeamento e extração (CLI, guiada pelo usuário).
2. Fluxo de tradução (skill + guia + verificador de integridade).
3. App de estudo (navegação Plataforma > Módulo > Seção, leitura em pt-BR com o original em inglês ao lado sob demanda, progresso local, blocos de laboratório com link direto para a seção no HTB).
4. Sincronização de progresso por botão explícito (condicionada aos termos de uso).

**Fica de fora (por enquanto):**

- Módulos pagos, em qualquer hipótese.
- Responder as perguntas dos exercícios pelo app e enviar ao HTB: as perguntas aparecem traduzidas, a resposta é dada na própria plataforma.
- Reproduzir laboratórios localmente.
- Outras plataformas (THM, Hacker101). O formato de conteúdo é pensado para aceitar outra plataforma depois, mas só o HTB é implementado.
- Migrar ou apagar as notas manuais de `HTB/conteudo/`. Elas continuam onde estão; quando um módulo estiver completo no app, o usuário decide o que fazer com a versão manual.

## Estado atual (verificado)

- Não existe nenhum código para isso: a ideia nunca saiu do papel.
- `HTB/conteudo/` tem três módulos traduzidos à mão (Web Requests, JavaScript Deobfuscation, Getting Started). O diff do commit `57d962f` mostra que as imagens do módulo Getting Started estão em `cdn.services-k8s.prod.aws.htb.systems/content/modules/77/`, ou seja, o módulo tem o identificador `77` na plataforma.
- Ambiente: Node `v26.15.0`, npm `11.21.3`; `pnpm` e `gh` não instalados.
- O repositório usa Python apenas em `LKS_tools/`; não há regra para TypeScript em `.agents/rules/`.

## Desenho

### Estrutura de pastas

```
LKS_academia/
  package.json             um único projeto npm: app Next.js + scripts do extrator
  .env.example             modelo com HTB_EMAIL e HTB_SENHA vazios
  .env                     ignorado pelo git, criado pelo usuário
  .sessao/                 ignorado pelo git, sessão salva do navegador
  extrator/                CLI (TypeScript, Playwright)
  conteudo/
    htb/
      <slug-do-modulo>/
        modulo.json        metadados e lista de seções
        en/NN-slug.md      texto original extraído
        pt-BR/NN-slug.md   tradução
        imagens/           imagens baixadas
  dados/progresso.json     progresso de estudo local
  src/                     app Next.js
```

### Contrato de conteúdo

O app depende só deste formato, nunca do HTML do HTB. O extrator é o único que conhece a plataforma; se o HTB mudar o site, só o extrator muda.

`modulo.json`:

```json
{
  "plataforma": "htb",
  "id": "77",
  "slug": "getting-started",
  "titulo": "Getting Started",
  "url": "https://academy.hackthebox.com/...",
  "gratuito": true,
  "evidencia_gratuito": "texto ou campo da plataforma que comprova",
  "extraido_em": "AAAA-MM-DD",
  "secoes": [
    {
      "ordem": 1,
      "id": "...",
      "slug": "...",
      "titulo": "...",
      "url": "https://academy.hackthebox.com/...",
      "perguntas": ["texto original de cada pergunta"],
      "tem_laboratorio": true,
      "hash_original": "sha256 do markdown em en/, para detectar mudança na plataforma"
    }
  ]
}
```

Cada `pt-BR/NN-slug.md` começa com front matter (`titulo`, `secao_id`, `hash_original` traduzido, `traduzido_em`) para saber se a tradução está desatualizada em relação ao original.

### Parte 1: extrator (CLI)

| Comando | O que faz |
| --- | --- |
| `npm run htb:login` | Entra com o `.env`; se houver captcha/2FA, abre o navegador visível para o usuário concluir; salva a sessão. |
| `npm run htb:mapear` | Lista os módulos visíveis na conta: id, título, gratuito ou não (com a evidência), progresso no HTB. Não baixa conteúdo. |
| `npm run htb:extrair -- <id>` | Extrai um módulo escolhido pelo usuário: recusa se não for comprovadamente gratuito; converte HTML em Markdown; baixa imagens; grava `modulo.json` e `en/`. Requisições sequenciais com pausa entre elas, sem paralelismo. Reexecutar só regrava o que mudou (comparando `hash_original`). |

Interação guiada: o extrator nunca decide sozinho o que baixar; o usuário escolhe o módulo pelo id depois de ver o mapa.

### Parte 2: tradução

- `.agents/rules/traducao.md`: guia de tradução. Nunca traduzir blocos de código, comandos, flags, saída de terminal, nomes de ferramentas, cabeçalhos e métodos HTTP, nomes de arquivos e URLs. Termos técnicos consagrados ficam em inglês com explicação na primeira ocorrência (conforme `.agents/rules/ensino.md`), registrados em `.metadocs/learning/glossario.md`. Tom didático, sem ao pé da letra.
- `.agents/skills/traduzir/SKILL.md`: `/traduzir <modulo> [secao]` traduz seção por seção de `en/` para `pt-BR/`, só o que está faltando ou desatualizado.
- `npm run conteudo:verificar -- <modulo>`: verificador de integridade, compara `en/` e `pt-BR/` de cada seção: mesmos blocos de código, idênticos e na mesma ordem; mesmas imagens; mesmas URLs; mesmo número de títulos; mesmo número de perguntas; front matter presente e com hash atual. Qualquer divergência falha com a seção e o motivo.

### Parte 3: app de estudo

- Tela inicial: plataformas (por enquanto só HTB), cada uma com seus módulos e o progresso de cada um.
- Tela do módulo: lista de seções com estado (não iniciada, lida, concluída), indicação de laboratório e de tradução pendente.
- Tela da seção: texto em pt-BR, código com destaque de sintaxe e botão de copiar, alternância para ver o original em inglês lado a lado, perguntas traduzidas com link "Responder no HTB" para a seção exata, bloco "Laboratório" quando a seção tiver alvo/Pwnbox, navegação anterior/próxima, botão "Concluir seção".
- Progresso local em `dados/progresso.json`, gravado por uma rota do próprio Next.js.
- Estética: tema escuro neon (ciano e magenta sobre quase preto), fonte monoespaçada nos títulos, grade e brilho sutis, sem prejudicar a leitura de textos longos (corpo do texto com contraste alto e largura de linha confortável).

### Parte 4: sincronização com o HTB

- Antes de qualquer código: ler os termos de uso do HTB sobre automação e extração, e apresentar ao usuário o trecho relevante. O usuário decide se segue.
- Se seguir: botão "Marcar concluída no HTB" na seção, que chama uma rota local que usa a sessão salva para marcar a seção na conta. Seções com perguntas só podem ser concluídas respondendo no HTB; nelas o botão vira um aviso com o link.

## Etapas

Cada fase deixa algo executável. A ordem coloca o app antes do extrator para que a falta do `.env` não trave o trabalho: o app é construído sobre o contrato de conteúdo com um módulo de exemplo fictício.

1. **Fase 0, fundação:** regra `.agents/rules/typescript.md` (e a linha correspondente em `AGENTS.md`); projeto `LKS_academia/` criado com Next.js; `.gitignore` cobrindo `.env`, `.sessao/`, `node_modules/`, `.next/`; `.env.example`; tipos do contrato de conteúdo em TypeScript; módulo de exemplo fictício em `conteudo/exemplo/`.
2. **Fase 1, app de estudo:** telas, renderização de Markdown, progresso local, estética. Verificação: navegar pelo módulo de exemplo no navegador, concluir seções e ver o progresso persistir após reiniciar o servidor.
3. **Fase 2, extrator:** verificar termos de uso sobre extração; login; descoberta real da estrutura do HTB Academy (páginas ou API interna que o próprio site usa); `mapear`; `extrair` com a trava de gratuidade. Ponto de checagem com o usuário: confirmar o critério de gratuidade com base no que o mapa mostrar. Verificação: extrair um módulo gratuito (sugestão: Web Requests) e comparar seção a seção com o site.
4. **Fase 3, tradução:** guia, skill, verificador. Verificação: traduzir o primeiro módulo extraído, rodar o verificador sem divergências, estudar uma seção no app.
5. **Fase 4, sincronização:** relatório dos termos de uso; se aprovado, botão e rota. Verificação: marcar uma seção sem perguntas e confirmar no site do HTB.

## Verificação geral

Não há suíte de testes automatizada. "Funciona" significa: o comando ou a tela foi executado de verdade contra o alvo real (o site do HTB para o extrator e a sincronização, o navegador para o app) e o resultado foi conferido, conforme `.agents/rules/workflow.md`. O verificador de integridade da tradução é a única checagem mecânica, porque inconsistência de conteúdo é justamente o problema que motivou o projeto.

## Riscos

- **Mudanças no site do HTB** quebram o extrator. Mitigação: o contrato isola o app; o extrator é pequeno e o `hash_original` mostra o que mudou.
- **Termos de uso:** automação e extração podem ser restritas pelo HTB, com risco para a conta. Mitigação: verificação dos termos antes das Fases 2 e 4, ritmo lento de requisições, nenhuma ação sem comando do usuário.
- **Direitos autorais:** mesmo conteúdo gratuito continua sendo do HTB. A decisão do usuário é versionar só o gratuito; a trava de gratuidade e a evidência gravada em `modulo.json` sustentam essa decisão.
- **Credenciais:** `.env` e `.sessao/` nunca são commitados (`.agents/rules/git.md`, conteúdo sensível); a ferramenta não imprime a senha nem o conteúdo dos cookies.

## Nível de dificuldade

`dificil`: três subsistemas novos, autenticação e extração de uma plataforma cuja estrutura interna ainda precisa ser descoberta, e um verificador de tradução que precisa ser rigoroso sem dar falso alarme.
