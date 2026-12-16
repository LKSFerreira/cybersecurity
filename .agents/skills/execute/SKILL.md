---
name: execute
alias: executa_plano
description: Executes an approved lightweight plan from .metadocs/implementation_plan/ end-to-end, with baseline capture, targeted verification, and a per-step execution log inside the plan, stopping for user review and commit approval at the end. Resumes repository context first via /sync. Use with /executar, "executa o plano", "segue o plano", "pode seguir", "implementa o IP-NNNN".
tags: [execução, implementação, plano aprovado, evidências]
triggers: ["/executar", "executa o plano", "segue o plano", "pode seguir", "continua", "implementa o plano"]
---

# Purpose

Execute an **approved** plan from `/plan`: a tool build or rewrite inside this repository. Deliver working, readable code, verified by actually running it, with every step backed by evidence.

**Use when:** the user approved a plan and asks to execute it, or calls `/executar` alone to resume where work stopped.

**Do not use when:** writing or reviewing a plan (`/plan`), closing a finished effort (`/feat`), or investigating an ad-hoc bug outside a plan (`/diag`). There is no plan to execute when solving a machine or CTF: that work does not go through this skill.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All user dialogue, execution logs inside the plan, and reports MUST remain strictly in Brazilian Portuguese (`pt-BR`).

# Task Selection

1. **With explicit user instruction:** follow it.
2. **Without instruction** (`/executar`, "continua", "pode seguir"): pick the next step from the plan pointed to by `ROADMAP.md`'s "Onde paramos" or the single open plan in `.metadocs/implementation_plan/`.

For a small plan, execute it in one pass unless the user asks to stop partway. For a plan with distinct steps, stop after a meaningful chunk and ask for review before continuing, exactly like a normal development session.

# Execution Workflow

```
- [ ] 1. Resume context (skill sync)
- [ ] 2. Verify approval and clean tree
- [ ] 3. Group blocking questions into one turn
- [ ] 4. Baseline: confirm current behavior before editing
- [ ] 5. Implement, verifying what changed
- [ ] 6. Record execution in the plan
- [ ] 7. Report in two layers and stop for review and commit
```

## 1. Resume context
Follow `.agents/skills/sync/`.

## 2. Approval and clean tree
Only execute a plan approved by the user. Without approval, stop and ask before editing anything. Check `git status`: this repository usually commits directly on `main` (`.agents/rules/git.md`), so before starting, confirm there is no unrelated uncommitted work that the new changes would get mixed into.

## 3. Blocking questions
Combine into a single message anything left open that would block implementation, with options and a recommendation first (`.agents/rules/trabalho_com_o_fundador.md`).

## 4. Baseline
Before editing, run the tool as it exists today (for example `python LKS_tools/main.py --help`, or start `login_server.py` and hit it once) and note the actual current behavior, so the report can later show a real before/after.

## 5. Implement
- **Closed scope:** stick to the plan. Findings outside scope go to the report only.
- **Verify every edit:** check encoding, diacritics, and unintended matches on bulk replacements.
- **Verification method for this repository:** there is usually no automated test suite. Verification means running the script or tool end-to-end against its documented target (a lab, `login_server.py`, or a sample input) and confirming the output matches what the plan promised. If the plan adds automated tests, run them as the project's standard going forward.
- **Uncovered product decisions:** stop and ask with a real example, options, and recommendation first.

## 6. Record execution
At the end, add to the plan file, right under the relevant step: what was done, deviations from the plan and why, non-obvious pitfalls found in the code (`file:line`), and the exact command used to verify, with its output or a path to saved output.

## 7. Report and stop
Deliver the report in two layers (`.agents/rules/trabalho_com_o_fundador.md`):
1. **In plain words:** what changed, why, and a real before/after example.
2. **Technical layer:** files touched, decisions made, verification run and its result, open items.

Stop and ask the user for review and commit authorization (`.agents/rules/git.md`). On the final step, promote the plan with `/feat`.

# Rules and Constraints

- **Never** execute an unapproved plan or silently drop approved scope.
- **Never** commit, push, tag, or open a PR without explicit authorization.
- **Never** claim something works without having actually run it.
