---
trigger: always_on
description: Version-control, commit, and pull-request rules for this study repository.
---

# Git Rules

## Workflow: direct commits on `main`

This is a personal study repository. Unlike a production codebase, it does not use short-lived feature branches or mandatory review before merging: write-ups, notes, and tool changes are committed directly on `main`, as the existing history already shows. There is no trunk-based branching requirement here. If the user ever wants to try a branch for a specific larger effort, that is a deliberate exception, not the default.

## Authorization

- **Criterion: the impact if the user does not review the change.** The user reviews through the modified files in the IDE; a commit takes the change out of that view.
  - **May commit without asking:** only what has no impact, such as a content correction approved in the conversation, a typo fix, or a corrected date.
  - **Leave uncommitted:** new write-ups, tool code, scripts, rules and skills (`.agents/`, `AGENTS.md`), and any change that needs alignment. The agent may suggest a checkpoint commit ("fechamos vários itens, um commit agora seria bom") and commits only with permission.
  - **Unapproved proposals stay uncommitted:** agent proposals the user has not explicitly approved stay out of commits, even inside documents.
  - **Ordering sentences do not authorize commits:** a phrase describing work order ("testa e depois commita") is not permission to commit. When in doubt, ask.
- Push, tag, and pull-request actions require an explicit user request.
- Never revert changes that may have been made by the user without clear approval.

## Commits

- Keep commits atomic: each commit represents one logical objective (one machine's write-up, one tool fix, one agent-setup change).
- **No co-authorship trailers:** commits and Pull Requests MUST NEVER include `Co-Authored-By`, "Generated with ...", or any equivalent AI attribution line. The message ends at the body.
- Do not use `git add .`, `git add -A`, or `git commit -a` when changes are heterogeneous (for example, a write-up and an unrelated tool fix in the same working tree).
- Commit messages follow `.agents/skills/commit/`.
- Pull-request text follows `.agents/skills/pr/`.
- Unless the user explicitly requests another language, write commit messages and pull-request text in Brazilian Portuguese (`pt-BR`). English in this file is instruction-only.

## Sensitive content

- Never commit real credentials, API keys, or VPN configuration files for an HTB/THM account. Wordlists, sample targets, and lab-scoped test credentials (such as the local `login_server.py` fixture) are fine, since they are not secrets.
- A `.md.gpg` file (an encrypted write-up, as already used for a couple of HTB notes) stays encrypted in the repository; never decrypt and commit its plaintext without the user explicitly asking for that specific file.
