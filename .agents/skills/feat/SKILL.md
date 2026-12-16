---
name: feat
alias: fecha_feature
description: Closes a completed learning milestone or tool delivery, promoting any open plan from .metadocs/implementation_plan/ to .metadocs/implemented/, and recording the result in HISTORY.md and ROADMAP.md.
tags: [entrega, documentação, conclusão, historico, roadmap]
triggers: ["/feat", "finaliza a entrega", "ferramenta pronta", "máquina concluída", "concluído"]
---

# Purpose

Use this skill whenever something is actually finished: a machine or CTF solved and written up, a THM room completed, or a tool in `LKS_tools/` built or rewritten. It records the result where `ROADMAP.md` and `HISTORY.md` expect it, and, if a plan existed, promotes it.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All documentation files (`.metadocs/`, `HISTORY.md`, `ROADMAP.md`), user dialogue, and summaries MUST remain strictly in Brazilian Portuguese (`pt-BR`).

# Execution Workflow

## Flow A: Closing a tool/plan effort (had a `/plan`)
1. Update the plan's header in `.metadocs/implementation_plan/IP-NNNN_<assunto>.md`: `status: implementado`, `atualizado_em`.
2. `git mv` it to `.metadocs/implemented/`, keeping the exact file name.
3. Remove its line from `.metadocs/implementation_plan/README.md`.
4. Add an entry to `HISTORY.md` with a relative link to the promoted plan.
5. Mark the corresponding task done (`[x]`) in `ROADMAP.md`, and update its "Onde paramos" to the next step.

## Flow B: Closing a learning milestone (no plan; the common case)
This is the normal path for a machine, a THM room, a Hacker101 challenge, or a CTF from `CTF.md`:
1. Confirm the write-up itself is already saved in its usual place (`HTB/labs/<tier>/`, `HTB/conteudo/`, `THM/conteudo/`, `Hacker101/`, or `CTF.md`) before closing anything here; this skill does not write the technical content, it only records that it is done.
2. Add one line to `HISTORY.md` with a relative link straight to that note (not to a plan, since none exists).
3. Mark the task done (`[x]`) in `ROADMAP.md` under the right milestone, and move "Onde paramos" to the next item in that track.
4. If any new term was taught along the way and is not yet in `.metadocs/learning/glossario.md`, add it now (`.agents/rules/ensino.md`, rule 9).

# Rules and Constraints (Guardrails)

- **No Duplicate Artifacts:** never leave a plan in both `implementation_plan/` and `implemented/`; `git mv` is mandatory.
- **File Naming:** `IP-NNNN_<assunto>.md` in lowercase `snake_case` when a plan exists.
- **Relative Links Only:** never use absolute OS paths in `HISTORY.md`, `ROADMAP.md`, or `.metadocs/`.
- **Do not invent completion:** only mark something done in `ROADMAP.md` when the underlying note or code genuinely exists and was verified, not just discussed.
- **Language:** all written content is `pt-BR`, without em-dashes.
