---
name: sync
alias: sincroniza_contexto
description: Resumes repository context autonomously without relying on pasted chat summaries. Reads progress in ROADMAP.md, git log and git status since the last recorded date, the learning glossary, and any active lightweight plan in .metadocs/implementation_plan/, then returns a verified summary with any drift. Use at the start of a new chat, with /sync, "onde paramos", "retoma o contexto", "status do estudo", and as the first step of /plan and /executar.
tags: [context, synchronization, audit, status, roadmap, onboarding]
triggers: ["/sync", "novo chat", "sincroniza", "onde paramos", "retoma o contexto", "retomar", "status do estudo", "contexto"]
---

# Purpose

A new session's context comes from the **repository**, never from memory or pasted text from a previous chat. This repository has no single apostila folder: the learning record already lives split by source (`HTB/`, `THM/`, `Hacker101/`, `CTF.md`), each organized by its own platform/module convention. What this skill reconstructs is: where the study stopped, what is already explained (glossary), and whether any lightweight plan is open for a larger effort (a new tool, a rewrite).

**Use when:** starting a new chat, when the user asks where work stopped, and always as step 1 of `/plan` and `/executar`.

**Do not use when:** writing/revising a plan (`/plan`), executing an approved plan (`/executar`), or diagnosing a bug in a tool (`/diag`).

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All status reports, audit summaries, drift lists, and user dialogue MUST remain strictly in Brazilian Portuguese (`pt-BR`).

# Task Selection

Determine the task from these two sources in order:

1. **User gave an explicit instruction** (before or when calling `/sync`): follow the user's instruction and gather context for **that** task (a machine, a THM room, a CTF, a tool in `LKS_tools/`, an open plan). If the instruction contradicts recorded state (for example, an unapproved plan or an uncommitted prior step), state the contradiction in one line and follow the instruction unless there is data-loss risk.
2. **User gave no extra instruction** (`/sync`, "onde paramos", "continua"): the task is the exact next step recorded in `ROADMAP.md`'s "Onde paramos" section, or, if there is an active plan in `.metadocs/implementation_plan/`, its own next step.

If the next step depends on user action (review, commit, plan approval), state that clearly in one line with what is needed to proceed.

# Execution Workflow

## 1. Rules
Read `AGENTS.md` and the rules marked "always" (`code.md`, `workflow.md`, `trabalho_com_o_fundador.md`, `git.md`, `ensino.md`). Load `python.md` when the task touches `LKS_tools/` or another script, and `metadocs.md` when writing in `.metadocs/`.

## 2. Where work stopped
- Read `ROADMAP.md`'s "Onde paramos" section (trilha ativa, situação, próximo passo exato, bloqueios).
- Check `.metadocs/implementation_plan/README.md`: if it lists an open plan (rare; only for larger efforts such as a new tool), read that plan's header (`status`, `nivel_de_dificuldade`, `pendencias`) and any `"Execução da Parte N"` records already written in it.
- Read `HISTORY.md` for the most recent entries, to know what was just closed.

## 3. Git state
Run:
```bash
git log -n 15 --oneline
git status --short
git branch --show-current
```
When "Onde paramos" has a date `AAAA-MM-DD`, also check `git log --oneline --since="<AAAA-MM-DD>"`. Commits after that date or unexplained uncommitted files count as **drift** and must be highlighted. This project commits mostly directly on `main` (`.agents/rules/git.md`), so drift here usually means "finished work not yet reflected in `ROADMAP.md`/`HISTORY.md`", not an unmerged branch.

## 4. Learning record
- Read `.metadocs/learning/glossario.md` to know which terms are already explained; do not re-explain them from scratch (`.agents/rules/ensino.md`, rule 3).
- If the active task is inside `HTB/`, `THM/`, or `Hacker101/`, check whether that platform/module already has notes for the current topic before assuming nothing was written.

## 5. Local environment (when applicable)
If the task involves `LKS_tools/login_server.py` or a lab VPN, confirm whether that process or connection is expected to be running; do not assume it from memory.

## 6. Summary report
Present a concise summary in `pt-BR`:
- **Onde paramos:** confirmed state with commits/dates.
- **A tarefa:** user instruction or exact next step from `ROADMAP.md`/the open plan.
- **Divergências:** differences between repository reality and docs (or "Nenhuma").
- **Em aberto:** unanswered questions and proposed defaults, if any.

When called from `/plan` or `/executar`, keep the summary short and continue directly into the calling skill. When called alone without extra instructions, either state what user action is awaited or continue into the next step if appropriate.

# Rules and Constraints

- **Read-Only by Default:** Do not modify files during synchronization unless the user explicitly asks for an immediate fix.
- **No Hallucinated Progress:** Report only what is proven by files and Git.
- **Pasted context is a lead, not truth:** Verify every claim from pasted previous chats against the steps above and report discrepancies.
