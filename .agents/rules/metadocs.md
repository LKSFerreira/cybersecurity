---
trigger: model_decision
description: Mandatory metadata header for documents in .metadocs/, and the lifecycle of the rare lightweight plan this repository creates.
---

# Documentation Rules for `.metadocs/`

Control instructions are in English; documents written in `.metadocs/` are in Brazilian Portuguese (`pt-BR`).

This repository keeps `.metadocs/` deliberately small: it holds the learning glossary and, occasionally, a plan for a larger tool effort. It does **not** hold write-ups of machines or CTFs (those live in `HTB/`, `THM/`, `Hacker101/`, `CTF.md`, per `.agents/rules/ensino.md`), and it does not hold business-style decisions (`DEC`), since this is a study repository, not a product.

## 1. Mandatory metadata header

Every new document in `.metadocs/` starts with a YAML block (front matter) before the content.

```yaml
---
titulo: Nome curto do documento
tipo: plano
status: proposto
nivel_de_dificuldade: medio
criado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
implementado_em: null
responsaveis: [Nome]
relacionados: []
pendencias: []
---
```

- Dates use `AAAA-MM-DD`. A field without value is `null` or `[]`; it is never removed.
- Paths are relative to the repository root.
- `atualizado_em` changes on every relevant content change.

## 2. The only type used here: `plano`

| `tipo` | Folder | Use |
| --- | --- | --- |
| `plano` | `.metadocs/implementation_plan/` or `.metadocs/implemented/` | A larger tool build or rewrite (`.agents/skills/plan/`). Rare in this repository on purpose. |

If a future need justifies a new document type (for example, a runbook for a recurring lab setup), add it here with the same header convention rather than inventing an ad-hoc format.

## 3. Plan lifecycle

| `status` | Meaning | Folder |
| --- | --- | --- |
| `proposto` | Draft under review. | `implementation_plan/` |
| `aprovado` | Approved; not started. | `implementation_plan/` |
| `em_execucao` | In progress. | `implementation_plan/` |
| `implementado` | Done and verified by actually running it (`.agents/rules/workflow.md`). | `implemented/` |
| `descartado` | Abandoned before finishing; removed with `git rm` and a reason in the commit, never left on disk. | neither (removed) |

**Numbering and naming:** `IP-NNNN_assunto.md`, picking the next free number by looking at the existing files in both folders (no script needed at this volume; see `.agents/skills/plan/`). **Promoting** a plan is `git mv` to `implemented/`, keeping the exact name, done by `/feat`.

`.metadocs/implementation_plan/README.md` keeps a short flat list of any open plan, not a prioritized queue: this repository expects at most one or two plans open at a time.
