---
name: pr
alias: cria_pr
description: Generates a clear, structured Pull Request description for a change in this study repository, with a short didactic summary of what was learned, strictly following the repository template.
tags: [git, pull-request, pr, changelog]
triggers: ["abre o pr", "cria o pull request", "texto do pr", "pr", "pull request"]
---

# Purpose

Use this skill whenever requested to compose a Pull Request (PR) description, whether for this repository (if it ever receives a collaborator) or for a fix contributed to someone else's repository.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All PR descriptions, summaries, and dialogue MUST remain strictly in Brazilian Portuguese (`pt-BR`), unless the target repository explicitly requires English (state that explicitly if so).

# Prerequisites

1. Review the actual commits and `git diff` of the branch to understand the full scope of changes.
2. Identify what was learned or discovered while doing it, when relevant: this is a study repository, and a PR here is also a short teaching artifact, not only a changelog.

# Execution Workflow

1. **Gather Context:** map affected files and group changes logically (a write-up, a tool fix, an agent-setup change).
2. **Load Template:** use `resources/pr_template.md`.
3. **Populate Content:** replace every bracket placeholder with accurate, concrete text in `pt-BR`, following the Link Formatting Guardrails below.
4. **Deliver Output:** present the finalized PR text inside a Markdown code block.

# Critical Link Formatting Guardrails (NON-NEGOTIABLE)

1. **NO ABSOLUTE PATHS:** never use `file:///` or local OS paths (`c:/Users/...`).
2. **NO NESTED/SMART LINKS:** never wrap a markdown link in extra brackets.
3. **STANDARD RELATIVE LINKS ONLY:** `[LKS_tools/main.py](LKS_tools/main.py)`, never `file:///c:/Users/...`.

# Style Rules

- **Language:** `pt-BR`, without em-dashes, unless stated otherwise above.
- **No Co-Authorship:** never include `Co-Authored-By` or AI-attribution lines.
- **Honest scope:** describe exactly what changed; do not inflate a small fix into an architectural overhaul.
