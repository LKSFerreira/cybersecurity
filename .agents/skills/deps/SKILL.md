---
name: deps
alias: dependencias
description: Manages packages, dependencies, runtimes, and lockfiles respecting project stack conventions and container boundaries.
tags: [dependencies, packages, npm, pip, uv, maven, install, update, lockfile]
triggers: ["instala dependência", "adiciona pacote", "atualiza deps", "deps", "dependências"]
---

# Purpose

Use this skill whenever adding, removing, upgrading, or troubleshooting dependencies and runtime packages across any supported programming language.

## Language Boundary (Mandatory)

Instructions in this file are in English solely for internal agent control. All user communication, explanations, commit messages, and dependency change documentation MUST remain strictly in Brazilian Portuguese (`pt-BR`).

# Prerequisites

1. Identify the package manager actually used by the affected tool, by inspecting its manifest:
   - Python (`LKS_tools/` and any future script-based tool): `pip` with `requirements.txt`, as already used in the project. Do not introduce `uv`, `Poetry`, or `pyproject.toml` without an explicit user request; a small collection of CLI scripts does not need a build backend.
   - Any other stack introduced later: follow its own standard manifest and lockfile convention.

# Execution Workflow

1. **Execute Package Modifications:**
   - For Python tools: `pip install <pacote>` in the active virtual environment, then add the exact pinned line to `requirements.txt` by hand (the project has no lockfile generator).
   - NEVER manually edit a lockfile when one exists; let the package manager regenerate it.

2. **Validate:**
   - Re-run the affected script or tool (`uv`/`pytest` equivalents do not apply here) to confirm the new dependency resolves and the tool still starts.

3. **Report Changes:**
   - Present a concise summary in `pt-BR` detailing added/updated packages, version pins, and what was run to validate.

# Rules and Constraints

- **Lockfile Integrity:** Never edit a lockfile manually; always let the package manager generate it deterministically, when one exists.
- **Scope Control:** Do not perform broad unrequested version upgrades (`major` bump) without explicit user authorization.
- **Do not change the dependency manager** (for example, migrating `LKS_tools` from `pip`/`requirements.txt` to `uv`) without the user explicitly asking for it.
