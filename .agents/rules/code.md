---
trigger: always_on
---

## Code and Writing Standards

### Language Boundary (Mandatory)

- English is used in this repository's agent instructions only. It MUST NOT change the language of project output.
- Unless the user explicitly requests another language, agents MUST produce all natural-language output in Brazilian Portuguese (`pt-BR`), including responses, write-ups, summaries, documentation, code comments, error messages, and user-facing text.
- Use Brazilian Portuguese for domain-specific names in `LKS_tools/` or any new tool. English is allowed only for established industry conventions (`wordlists/`, `requirements.txt`), conventional actions (`commit`, `push`, `get`, `set`), or technical terms whose Portuguese equivalent would be unclear (`endpoint`, `payload`, `shell`, `exploit`, `wordlist`).

1. **Clean Code:**
   - Keep functions small and limited to one responsibility.
   - Use _guard clauses_ to prevent deep nesting.
   - Optimize code for readability: tools in this repository are read and reused by the author across sessions, often months apart.

2. **Naming:**
   - **No abbreviations:** do not use one- or two-letter variable names (`p`, `u`, `l`, `evt`, `req`). This matters doubly in security tooling, where `u`/`p` for "usuário"/"senha" invites a careless leak into a log line.
   - Use expressive, descriptive names everywhere, including lambda and loop variables (`for usuario in usuarios`, not `for u in usuarios`).
   - **No planning codes in names:** never use a letter-and-number code tied to a plan or stage (`IP-0003`, `S1`, `onda_2`) in a file, folder, function, variable, or constant name. If a plan's identifier needs to be referenced, cite it in a comment or in `.metadocs/`, never bake it into the running code's identifiers.
   - **Exception:** historical documents in `.metadocs/` (`implemented/`, `HISTORY.md`) may cite a plan's `IP-NNNN` identifier as a label, since that is exactly what it is there for.

3. **Encoding and Diacritics:**
   - **Required encoding:** UTF-8.
   - Preserve native Portuguese diacritics in documentation, comments, user-facing text, and error messages.
   - **Never degrade** Portuguese words to unaccented forms (`acao`, `configuracao`, `nao`) when UTF-8 is normally supported.
   - **Authorial fidelity:** when correcting the user's own notes or write-ups, limit changes to spelling, punctuation, and grammar. Never change their meaning, intent, or the way they describe what they did on a machine or CTF.

4. **Punctuation:**
   - **Em-dash (U+2014) is forbidden** in any repository file: code, documentation, rules, skills, and commit messages.
   - To separate two items, use a hyphen: `Tier 0 - Máquinas introdutórias`.
   - To introduce an example, use a colon: `Comando: nmap -sC -sV -p- 10.10.10.10`.

5. **Paths in Documentation and Comments:**
   - Absolute local paths (`file:///`, drive paths like `c:/Users/...`) are forbidden in Markdown links and comments across the repository. Always use paths relative to the file containing the link, or relative to the repository root in prose.
   - This applies to write-ups too: a link to another note in `HTB/`, `THM/`, or `Hacker101/` must be relative, so it still resolves on GitHub and on another machine.

6. **Readability and Maintainability:**
   - Prioritize structural readability and security in any script that is more than a one-off throwaway.
   - Do not write didactic comments that restate what a line does; use expressive names instead. Reserve comments for the reason a non-obvious choice was made (for example, why a request uses a specific header to blend in with a lab's expected traffic).
   - **Self-explanatory logs:** a log line from `LKS_tools` (or any future tool) must explain itself without reading the source: label values, do not print a bare number or status code.

7. **Error Handling:**
   - Avoid silent failures; never swallow exceptions, especially around network calls in offensive tooling, where a silently dropped connection error looks identical to "target is down".
   - Write clear error messages that support debugging, in `pt-BR` unless the user requests another language.

8. **Organization, Dead Code, and Documentation:**
   - Do not keep commented-out or dead code in a tool. Remove unused functions or flags once a script moves on from them.
   - Language-specific documentation requirements (typing, docstrings, commands) follow `/.agents/rules/python.md` for Python; a future language gets its own file the same way.

9. **No automated guard tests yet:**
   - Unlike a production template, this repository does not currently run a `pytest` suite that mechanically checks the rules above (em-dash, absolute paths, planning codes in names). Enforcement today is manual: the agent and the user check for it directly in each review. If a rule above gets broken repeatedly, that is a signal to add a small guard script under `.agents/rules/tests/`, not to relax the rule.
