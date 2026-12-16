---
name: plan
alias: planeja
description: Writes or audits a lightweight implementation plan for a larger effort inside this study repository, such as building or rewriting a tool in LKS_tools/, saving it to .metadocs/implementation_plan/ for user approval before any coding. Resumes context first via /sync. Use with /plan, "plano de implementação", "plano da ferramenta", "revisa o plano". Do not use before solving an HTB/THM machine or a CTF challenge: write that up directly in HTB/, THM/, Hacker101/, or CTF.md, no plan file needed.
tags: [plano, planejamento, ferramenta, metadocs, aprovação]
triggers: ["/plan", "plano de implementação", "plano da ferramenta", "faz o plano", "revisa o plano", "planeja a ferramenta"]
---

# Purpose

Act as a Senior Software Engineer helping plan a **larger, multi-step effort inside this repository**: building a new tool, substantially rewriting an existing one (for example `LKS_tools/main.py`), or any change whose scope is not obvious from a single conversation.

**This skill is deliberately rare in this repository.** Solving an HTB/THM machine, a Hacker101 CTF, or a challenge from `CTF.md` is **not** planned here: it is executed and written up directly (notes in `HTB/conteudo/` or `HTB/labs/`, `THM/conteudo/`, `Hacker101/`, or `CTF.md`), because the real planning for those is the attacker's own methodology (recon, enumeration, exploitation), which belongs in the write-up itself, not in a separate plan document.

**Use when:** the user asks to plan a new tool, a rewrite, or a structural change to `LKS_tools/` or to this agent setup itself.

**Do not use when:** solving a machine or challenge (write it up directly), executing an approved plan (`/executar`), closing a finished effort (`/feat`), or diagnosing an error in existing code (`/diag`).

**Analysis and documentation only:** do not edit code during planning. Only create/update the plan file and the (short) list in `.metadocs/implementation_plan/README.md`.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All user dialogue and the plan itself MUST remain strictly in Brazilian Portuguese (`pt-BR`), UTF-8, without em-dashes, and with paths relative to the repository root.

# Execution Workflow

```
- [ ] 1. Resume context (skill sync)
- [ ] 2. Confirm this effort actually needs a plan
- [ ] 3. Discovery in the real code
- [ ] 4. Group blocking questions into one turn
- [ ] 5. Write or audit the plan
- [ ] 6. Report and approval gate
```

## 1. Resume context
Follow `.agents/skills/sync/` first.

## 2. Confirm a plan is warranted
If the request is actually about solving a lab, a machine, or a CTF, say so and redirect to a direct write-up instead of creating a plan file. Only continue when the effort is a tool, a script, or a structural change with several moving parts.

## 3. Discovery (verify in the real code)
Never assume paths, function names, or current behavior from memory: open and cite the actual file (`file:line`), for example the current `LKS_tools/main.py` logic before proposing a rewrite.

## 4. Blocking questions
Group into one message at the start anything left open that requires a user decision. Ask in terms of what the user sees, with a concrete example, options with pros/cons, and your recommendation first (`.agents/rules/trabalho_com_o_fundador.md`).

## 5. Write or audit
**Numbering:** look at the existing files in `.metadocs/implementation_plan/` and `.metadocs/implemented/` and pick the next free `IP-NNNN` (four digits, never reused). There is no script for this: with the small number of plans this repository expects, a manual check of existing file names is enough.

**Name:** `IP-NNNN_assunto.md`, subject in `snake_case`, up to 7 words, saying what the plan is about (`IP-0001_reescreve_bruteforce_async.md`), never a temporary code.

Every plan uses the header from `.agents/rules/metadocs.md` and covers, briefly:
- **Scope:** exact deliverable and what is explicitly out of scope.
- **Current behavior:** what the tool does today, verified in the code.
- **Target design:** what changes, and why.
- **Steps:** a short ordered list, each leaving the tool runnable.
- **Verification:** how to confirm it still works (run it against `LKS_tools/login_server.py` or the documented target; there is no automated test suite today unless the plan introduces one).
- **Difficulty (`nivel_de_dificuldade`):** `facil`, `medio`, `dificil`, or `extremo`, with one justification line.

Add one line to `.metadocs/implementation_plan/README.md` with the plan's name and status; this repository does not need a prioritized queue with more than a couple of entries, so a flat list is enough.

**Auditing an existing plan:** check every premise against the current code, fix directly in the file.

## 6. Report and approval gate
Present in `pt-BR`: status (`pronto para execução` or `bloqueado por pendências`), plan path, a plain-language summary, and key decisions. End clearly with: *plano pronto para revisão; nada é implementado até aprovação.*

| User signal | Action |
| --- | --- |
| Requests edits to the plan | Edit the plan `.md`; still no code |
| "Aprovado" / "pode executar" | Execution runs via `/executar` |
| Silence | Do not assume approval |

# Rules and Constraints

- **FORBIDDEN** to implement before explicit approval.
- **FORBIDDEN** to write a plan without verifying premises against the real code.
- **NEVER** create a plan for solving a machine, room, or CTF: write it up directly instead.
- Committing the plan requires user authorization if it contains unapproved proposals (`.agents/rules/git.md`).
