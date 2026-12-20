---
titulo: Roadmap
atualizado_em: 2026-12-16
---

# Roadmap

Mapa do estudo: trilhas paralelas (HTB, THM, Hacker101, CTF, ferramentas), cada uma com seu próprio progresso. Não ordena qual trilha vem antes da outra, isso é escolha do momento. Ao concluir um item, marque aqui e registre em `HISTORY.md` (`.agents/skills/feat/`).

## Onde paramos

> Atualizado em 2026-12-16: reposição do ambiente de agentes (`AGENTS.md`, `.agents/`, `.metadocs/`) a partir do template multiagente, adaptado ao estudo de segurança. O estado das trilhas abaixo foi reconstruído a partir dos arquivos existentes no repositório, não de memória; os itens marcados `[x]` têm evidência direta (arquivo de resumo/conclusão/quiz presente). **Confirme ou corrija na próxima sessão qual trilha está realmente ativa agora**, já que isso não está registrado em nenhum arquivo.
- **Situação:** IP-0001 (LKS Academia, Milestone 7) em execução: app, tradução e base do extrator prontos e verificados em 2026-12-17.
- **Próximo passo exato:** o usuário cria `LKS_academia/.env`, roda `npm run htb:login` e `npm run htb:descobrir`; o agente lê a descoberta e escreve `mapear` e `extrair`.
- **Bloqueios:** `LKS_academia/.env` ainda não existe.

## Milestone 1 - HTB Academy (módulos)

**Contexto:** conteúdo teórico do Hack The Box Academy, em `HTB/conteudo/`.

**Pronto quando:** cada módulo tem todas as suas lições, terminando em um resumo/conclusão.

- [x] 01 - Web Requests (`HTB/conteudo/01 - Web Requests/`, 9 lições; sem lição de conclusão explícita, confirme se o módulo real do HTB tem mais lições)
- [x] 02 - JavaScript Deobfuscation (`HTB/conteudo/02 - JavaScript Deobfuscation/`, 12 lições, termina em `11 - Summary.md`)
- [x] 03 - Getting Started (`HTB/conteudo/03 - Getting Started/`, 12 lições, termina em `11 - Privilege Escalation.md`; a lição 10 está cifrada em `.gpg`)
- [ ] Próximo módulo HTB Academy (a definir)

## Milestone 2 - HTB Machines (labs)

**Contexto:** máquinas resolvidas em `HTB/labs/`, organizadas por tier de dificuldade.

**Pronto quando:** a máquina tem write-up salvo com metodologia e flag.

- [x] Tier 0: meow, fawn, dancing, redeemer (`HTB/labs/tier_0/`)
- [x] Tier 1: appointment, sequel, crocodile, respoonder (`HTB/labs/tier_1/`); "three" está com o write-up cifrado em `.gpg`
- [ ] Tier 2 em diante (ainda não iniciado)

## Milestone 3 - TryHackMe

**Contexto:** trilha de conteúdo em `THM/conteudo/`.

**Pronto quando:** cada módulo tem todas as suas lições, terminando em conclusão/quiz.

- [x] 01 - Careers in Cyber (termina em `09 - Quiz.md`)
- [x] 02 - Security Principles (termina em `09 - Conclusion.md`)
- [x] 03 - Web Application Security (3 lições, sem conclusão explícita; confirme se o módulo real tem mais)
- [x] 04 - Governance & Regulation (termina em `08 - Conclusion.md`)
- [x] 05 - Cyber Kill Chain (termina em `10 - Conclusion.md`)
- [x] 06 - Linux Fundamentals Part 1 (termina apontando para a Parte 2)
- [x] 07 - Python Basics (10 lições, sem conclusão explícita; confirme se o módulo real tem mais)
- [ ] 08 - Common Attacks (em andamento: só `01 - Introduction.md` e `02 - Social Engineering.md` presentes)

## Milestone 4 - Hacker101

**Contexto:** CTFs e desafios do Hacker101, em `Hacker101/`.

**Pronto quando:** o desafio tem write-up com a vulnerabilidade encontrada e a flag/relatório.

- [x] A little something to get you started
- [x] BugDB v1 e v2
- [x] Micro-CMS v1
- [x] Petshop Pro
- [x] Postbook
- [ ] Próximo desafio Hacker101 (a definir)

## Milestone 5 - CTF events

**Contexto:** preparação e participação em CTFs pontuais, registradas em `CTF.md` (hoje cobre o "4º CTF - Hackers do Bem"). `check_ctf.sh` e `first-checklist.md`, na raiz, apoiam essa preparação.

**Pronto quando:** o evento tem o ambiente verificado e, se já ocorreu, um resumo do que foi resolvido.

- [x] Guia de preparação de ambiente WSL/Kali para CTF (`CTF.md`)
- [ ] Resultado do evento em si (a confirmar com o usuário se já ocorreu)

## Milestone 6 - LKS_tools

**Contexto:** ferramentas próprias em `LKS_tools/`: cliente de força bruta HTTP (`main.py`, hoje na v8.5 segundo o cabeçalho do arquivo), servidor Flask de teste local (`login_server.py`), launcher (`laucher_main.py`) e script auxiliar (`run_bruteforce.py`).

**Pronto quando:** definido caso a caso via `/plan` (`.agents/skills/plan/`), já que isso é esforço de ferramenta, não de trilha de estudo.

- [ ] Nenhum esforço de ferramenta planejado no momento desta reorganização.

## Milestone 7 - LKS Academia

**Contexto:** extração do conteúdo gratuito do HTB Academy, tradução para pt-BR e app de estudo local em Next.js, em `LKS_academia/`. Plano: `.metadocs/implementation_plan/IP-0001_academia_htb_traduzida_ptbr.md`.

**Pronto quando:** um módulo gratuito do HTB pode ser extraído, traduzido, verificado e estudado de ponta a ponta no app.

- [x] Fase 0: fundação (regra TypeScript, projeto Next.js, contrato de conteúdo)
- [x] Fase 1: app de estudo sobre módulo de exemplo
- [ ] Fase 2: extrator; prontos: login semiautomático, descoberta, conversor HTML para Markdown e gravação; faltam: mapear e extrair, que dependem da descoberta no site real
- [x] Fase 3: tradução (guia `.agents/rules/traducao.md`, `/traduzir`, verificador de integridade)
- [ ] Fase 4: sincronização de progresso com o HTB (suspensa: a AUP 11.3 trata envio automatizado de conclusão como trapaça; o link direto para a seção substitui)
