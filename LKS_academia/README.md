# LKS Academia

App local de estudo em pt-BR, a partir de módulos gratuitos do HTB Academy extraídos para uso pessoal e traduzidos com cuidado. Plano e decisões: `.metadocs/implementation_plan/IP-0001_academia_htb_traduzida_ptbr.md` (na raiz do repositório).

> **Conteúdo privado.** Tudo em `conteudo/` (exceto `conteudo/exemplo/`), `dados/`, `.env` e `.sessao/` é ignorado pelo git e nunca vai para o GitHub. A Política de Uso Aceitável do HTB proíbe acesso automatizado (6.1) e republicação do material (8.5); a extração é uma decisão pessoal do dono do repositório, com esse risco registrado no plano.

## Primeiro uso

```bash
cd LKS_academia
npm install
npx playwright install chromium
cp .env.example .env      # preencha HTB_EMAIL e HTB_SENHA
```

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o app em `http://localhost:3000`. |
| `npm run htb:login` | Abre o navegador com e-mail e senha preenchidos; você resolve a verificação, clica em "Sign in" e conclui o 2FA. A sessão fica em `.sessao/`. |
| `npm run htb:descobrir -- [url ...] [--visivel]` | Registra em `.sessao/descoberta/` o HTML, a captura de tela e as respostas JSON das páginas indicadas, para basear o extrator no site real. |
| `npm run conteudo:verificar -- [plataforma/modulo] [--exigir-completa]` | Confere cada tradução contra o original: código, imagens, links, títulos, tabelas e perguntas. |

A tradução é feita no Claude Code com `/traduzir <plataforma>/<modulo>` (`.agents/skills/traduzir/`), seguindo `.agents/rules/traducao.md`.

## Como o conteúdo é organizado

```
conteudo/<plataforma>/<modulo>/
  modulo.json        metadados e seções (contrato em src/conteudo/tipos.ts)
  en/NN-slug.md      original extraído
  pt-BR/NN-slug.md   tradução, com front matter
  imagens/           imagens baixadas
dados/progresso.json progresso local de estudo
```

O app só conhece esse formato. O extrator (`extrator/`) é a única parte que conhece o site do HTB.
