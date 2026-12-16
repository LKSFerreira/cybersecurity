---
name: web
alias: busca_web
description: Guides real-time web research for official documentation, CVE details, exploit technique write-ups, and volatile technical facts needed while studying HTB/THM/CTF material or building tools.
tags: [web, research, search, documentation, cve, security]
triggers: ["pesquisa na web", "busca isso", "procura na internet", "web search", "web"]
---

# Purpose

Use this skill whenever answering a question that requires up-to-date documentation, a CVE's real details, an exploit technique's official write-up, a tool's current flags, or any volatile fact not reliably known from memory.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All search summaries, explanations, citations, and user interaction MUST remain strictly in Brazilian Portuguese (`pt-BR`).

# Execution Workflow

1. **Formulate Precise Search Queries:**
   - Use direct keywords, exact tool flag names, CVE identifiers, or exact error messages.
   - Target official domains where appropriate: `nvd.nist.gov` and `cve.org` for CVE details, the tool's own documentation (`nmap.org`, `hydra`'s repository, `docs.python.org`), vendor security advisories, and the HTB/THM/Hacker101 platform's own module page when citing something taught there.

2. **Evaluate and Prioritize Sources:**
   - **Primary:** official documentation, official GitHub repositories, CVE/NVD entries, vendor advisories, RFCs, package registries (PyPI).
   - **Secondary:** established security research write-ups (well-known blogs, conference talks), only when no primary source covers the detail.
   - Avoid unverified forum posts or random blog copy-paste of a payload as the sole source for anything claimed as fact; mark it as "pista" instead (`.agents/rules/trabalho_com_o_fundador.md`).

3. **Synthesize Findings:**
   - Summarize in `pt-BR` with direct markdown links to the sources actually read.
   - Clearly distinguish between a verified fact and an inference.
   - When the finding will be taught to the learner, follow `.agents/rules/ensino.md` (explain on first use, update the glossary).

# Rules and Constraints

- **Source Integrity:** never present an outdated or unverified workaround as the official current behavior of a tool or CVE.
- **Link Citations:** always include markdown links for sources consulted.
- **Language Invariant:** all synthesis and recommendations MUST be in `pt-BR`.
