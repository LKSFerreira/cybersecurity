---
trigger: model_decision
description: Python rules for this repository's tools (LKS_tools/ and any future script), using pip, modern typing, and RST docstrings.
---

# Python Rules

This file defines the Python-specific rules for tools in this repository, currently `LKS_tools/`.

## Language Boundary

English in this file is instruction-only. Unless the user explicitly requests another language, produce documentation, code comments, error messages, and user-facing text in Brazilian Portuguese (`pt-BR`). Use pt-BR for domain-specific names, subject to the global rules in `.agents/rules/code.md`.

## 1: Dependency Management with `pip`

This repository's Python tools are small CLI scripts, not an installable package, so they use **`pip`** with a plain `requirements.txt`, as `LKS_tools/requirements.txt` already does.

**Standard Commands:**
```bash
# Criar e ativar um ambiente virtual (uma vez por máquina)
python -m venv .venv
.venv\Scripts\activate        # Windows
source .venv/bin/activate     # Linux/WSL

# Instalar as dependências já fixadas
pip install -r LKS_tools/requirements.txt

# Adicionar uma nova dependência
pip install <pacote>
# depois, acrescentar a linha correspondente em requirements.txt manualmente

# Rodar um script
python LKS_tools/main.py --help
```

**Do not** introduce `uv`, `Poetry`, or a `pyproject.toml` build backend without the user explicitly asking for it: a handful of CLI scripts does not need a packaging layer, and switching tooling silently would break the workflow the user already has (`.agents/skills/deps/`).

## 2: Code and Typing Standard (Type Hints)

- **Modern typing (Python 3.10+)**: use built-in types (`list`, `dict`, `tuple`) instead of importing them from `typing`.
- **Unions**: use the `|` operator (`str | None` instead of `Optional[str]`), matching the existing `Optional` import style only where the codebase has not been touched yet; when editing a function, modernize its signature.
- **Linting/formatting**: follow PEP 8. Ruff is a reasonable formatter/linter choice if one is ever added, but is not currently configured; do not assume it runs automatically.

## 3: Documentation Standard (Docstrings)

Write docstrings in the Sphinx-standard **ReStructuredText (RST)** format, in pt-BR unless the user requests another language. This repository has no FastAPI route or public HTTP contract to document separately: every docstring here targets the person maintaining the tool (usually the user, in a future session), so there is only one audience, not two.

**Required Structure:**
1. **Summary**: one sentence about what the function or class does.
2. **Details (optional)**: behavior and validations. Inline code with **double backticks** (``valor``).
3. **Example (optional, when it helps)**: a **literal block**: a line ending in `::` followed by indented lines. Do **not** use `.. code-block::`.
4. **Notes (optional)**: `.. note::` or `.. warning::`, the latter especially useful to flag anything that touches a real target (rate limits, how noisy a scan is).
5. **Typing**: type hints are required for arguments and return values.

**Literal block label:**

| Example of | Label |
| --- | --- |
| Python code | `Exemplo de uso::` |
| Terminal command | `Exemplo de execução::` |
| HTTP request made by the tool (e.g. the brute-force target) | `Exemplo de chamada::` |

- **Forbidden:** a bold label on its own line (`**Exemplo:**`) and the `.. code-block::` directive.

**Canonical template:**
```python
class GerenciadorDeTentativas:
    """Controla o ritmo e o log das tentativas de autenticação contra o alvo.

    Uma descrição mais longa pode explicar o contexto, por exemplo o motivo de
    um atraso entre tentativas.

    Exemplo de uso::

        gerenciador = GerenciadorDeTentativas(alvo="http://alvo.local/login")
        gerenciador.registrar_tentativa(usuario="admin", sucesso=False)

    .. warning::
       Use apenas contra um alvo autorizado (laboratório ou servidor de teste local).
    """

    def registrar_tentativa(
        self, usuario: str, sucesso: bool, detalhes: dict | None = None
    ) -> None:
        """Registra uma tentativa de autenticação no log da sessão.

        Exemplo de uso::

            gerenciador.registrar_tentativa("admin", False)

        .. note::
           Não grava a senha testada no log, apenas o usuário e o resultado.
        """
        ...
```
