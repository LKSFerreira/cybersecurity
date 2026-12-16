---
name: review
alias: revisao_codigo
description: Reviews code modifications in LKS_tools/ (or any script in this repository) systematically for bug detection, security vulnerabilities, and readability, before considering it finished.
tags: [review, code-review, quality, bugs, security]
triggers: ["revisa o código", "code review", "review", "analisa as mudanças", "revisão"]
---

# Purpose

Use this skill whenever reviewing a diff, a new script, or a change to an existing tool before treating it as finished.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All review findings, risk analyses, suggestions, dialogue, and code commentary MUST remain strictly in Brazilian Portuguese (`pt-BR`).

# Execution Workflow

1. **Map and Inspect Diffs:**
   - Read `git status`, `git diff --stat`, and detailed unified diffs across changed files.
   - Understand the intended objective from the related plan (if any) or from the conversation.

2. **Systematic Audit Categories:**
   - **Correctness & Edge Cases:** input validation, error handling for network/timeouts (relevant for HTTP tools such as `LKS_tools/main.py`), race conditions in threaded code, resource leaks (unclosed sessions/files).
   - **Security of the tool itself:** credential handling (never hardcode a real target's credentials or tokens; wordlists and sample targets are fine), unsafe deserialization, command injection if the script ever shells out, logging that could leak secrets into `*.log` files that are not gitignored.
   - **Performance:** obviously wasteful loops or requests when the script's purpose is speed (a brute-force tool's throughput matters).
   - **Architecture & Clean Code:** Single Responsibility Principle, guard clauses, pt-BR domain naming, absence of abbreviations (`.agents/rules/code.md`), and the Python conventions in `.agents/rules/python.md` when the file is Python.
   - **Test Coverage:** only applicable where the project actually defines automated tests; otherwise note how the change was manually verified (run against `login_server.py` or the documented target).

3. **Format Review Findings:**
   - Structure feedback in `pt-BR` prioritized strictly by severity:
     - 🔴 **Crítico / Bug:** blocks treating the change as done, security flaw, or crash.
     - 🟡 **Alerta / Risco:** potential edge-case failure.
     - 🔵 **Sugestão:** readability refinement.
     - ⚪ **Dúvida:** clarifying technical question.
   - Cite exact `file:line` locations for each finding.
   - If the code is clean, state that clearly.

4. **Order the Output:**
   - Findings first, ordered by severity.
   - Questions and assumptions after the findings.
   - A short summary only at the end.

# Rules and Constraints

- **No Premature Rewrites:** do not refactor during a review unless the user explicitly requests immediate fixes.
- **Objective Feedback:** distinguish objective bugs/security risks from subjective style preferences.
- **Language Invariant:** all review commentary MUST be in `pt-BR`.
