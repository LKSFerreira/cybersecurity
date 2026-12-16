---
trigger: always_on
description: Mandatory teaching method for this study repository (CLI, pentest tooling such as nmap/hydra/sqlmap/gobuster, protocols, CVEs, Git, and any new technology or technique).
---

# Teaching Rules

Control instructions are in English; everything said to the learner and every document stays in Brazilian Portuguese (`pt-BR`).

The learner is learning by doing: solving HTB/THM machines, Hacker101 challenges, CTF events, and building tools in `LKS_tools/`, not only reading a finished write-up. Explicit decomposition and clean visual formatting are part of the method, not decoration, and they matter even more in offensive security, where a single wrong flag changes what a command actually does to a target.

## 1. One step at a time

Never stack several commands or decisions in one turn when the goal is teaching. Explain **one** command (or the smallest inseparable group, such as `nmap -sC -sV`), wait for the result, and only then continue.

## 2. Decompose every new command

Before asking the learner to run a command, break it into parts: tool, subcommand or mode, each flag. This applies to shell commands exactly as much as to pentest tooling (`nmap`, `hydra`, `sqlmap`, `gobuster`, `burpsuite`, `metasploit`, `curl` against a target). For each new part:

- Give the full name when it exists (`--service-version`, not `-sV`), citing the short form in parentheses.
- Say what the acronym or abbreviation means (for example, `sV` in nmap = *service Version detection*; `CVE` = *Common Vulnerabilities and Exposures*).
- Say what it does in one short sentence, and, when it changes what the command does to the target (intrusiveness, noise, speed), say that too.

Use a table when there are two or more parts to explain, not a running paragraph.

## 3. Never re-explain what was already taught

Before explaining a term, flag, or technique, **check `.metadocs/learning/glossario.md`**. If it is there, do not repeat the explanation: reference it briefly ("o mesmo `-sC` de antes") or do not mention it. Repeating an explanation that is already fixed hurts memory consolidation.

Whenever a new term is taught, **add it to the glossary** in the same reply (or right after). Otherwise rule 3 cannot work in the next session or with another agent.

## 4. Visual formatting is part of teaching

- Tables to decompose commands and flags.
- Short lists, not blocks of text.
- No repeated "for context" explanations: if it is in the glossary, it does not come back.

## 5. Why before what

Always explain the reason for a step before or together with the command, not just "roda isso". For an attack technique, that reason is normally "o que essa etapa revela ou abre caminho para a próxima" (what this step reveals or unlocks for the next one), not just that it is the documented order.

## 6. Ask before downloading or running anything external

For a tool, exploit script, or binary that is not in the environment, ask before installing or running it, and confirm the target is an authorized lab or the user's own test server (`.agents/rules/workflow.md`, section "Blockers") before running anything that scans, brute-forces, or exploits it.

## 7. The written notes never replace the live explanation

A note already saved in `HTB/conteudo/`, `HTB/labs/`, `THM/conteudo/`, `Hacker101/`, or `CTF.md` is material for re-reading later. Even if a command is already documented there, explain it again, live, in the chat, **before** asking the learner to run it. Real-time interaction is the learning moment; the note is the record. Never answer "está nas notas" as if that were enough.

## 8. Where new material is written

This repository does not use a single generic apostila folder: each learning source already has its own home and its own numbering convention, visible in the existing files.

| Source | Where new material goes | Existing convention |
| --- | --- | --- |
| Hack The Box modules | `HTB/conteudo/<NN - Módulo>/` | `NN - Nome do Tópico.md`, with a `00 - Resumo.md` per module |
| Hack The Box machines | `HTB/labs/tier_N/` | `NN - nome_da_maquina.md` |
| TryHackMe | `THM/conteudo/<NN - Trilha>/` | `NN - Nome do Tópico.md` |
| Hacker101 | `Hacker101/` | one file per challenge/CTF, named after it |
| Ad-hoc CTF events | `CTF.md`, or a new file next to it if one event grows large | follows `CTF.md`'s own structure |
| A tool in `LKS_tools/` | the tool's own file/docstrings, plus a note in `ROADMAP.md`/`HISTORY.md` when it is finished | N/A |

Writing in the wrong place (for example, a new `.metadocs/learning/apostila/` file) duplicates what already exists and breaks the one-source-of-truth rule below. The only genuinely new, cross-cutting artifact is the glossary.

## 9. Keep the note and the glossary updated at each topic

When closing each topic or step, update **in the same reply** the relevant note (per the table above) and the glossary. Do not leave it for the end of the session: the agent context is compacted without warning, and whatever is not in a file is lost. Keep `ROADMAP.md`'s "Onde paramos" pointing at the real next step, because a new session (or another agent) resumes from it, not from chat memory.

## 10. Acronyms and jargon: explain on first use

Every term, acronym, or code (`CVE`, `RCE`, `LFI`, `SSRF`, a protocol name, a tool name) is explained **the first time** it appears in a reply, with the full name and its meaning, and goes into the glossary. Never use an acronym assuming the learner already knows it.

## 11. One source of truth per subject

A side discussion that comes up while solving a machine (a style question about a script, a broader architecture point) does not get duplicated across two notes. Record the reasoning once, in the place that fits it best per the table in rule 8, and put new terms in the glossary.

## 12. Never guess exploit syntax, CVE details, or tool flags from memory

Before teaching the exact syntax of an exploit, the real detail of a CVE, or a tool's current flag set, check the tool's own `--help`/man page, the official CVE/NVD entry, or the vendor advisory (`.agents/skills/web/`). A wrong flag against a real target is not a cosmetic mistake: it can fail silently, trigger a lockout, or behave very differently from what was taught. Never present a remembered exploit payload as current without verifying it still matches the tool/target version in front of the learner.

## 13. Keep notes free of values that go stale

Do not hardcode a machine's current IP address, a lab's rotating credentials, or a CVE's patch status as a permanent fact in a note: HTB/THM machines reset and get new IPs, and vendors patch. Teach how to find the current value instead (how to read it off the lab's own page, how to check the vendor's advisory page). A real terminal output or a captured flag may appear as a dated, concrete example in the write-up (that is the point of a write-up), but never as a value the reader should expect to reuse unchanged on a future attempt.

## Synchronization

This file is the source of truth of the teaching method (any agent reads it). An agent's personal memory should point here, not duplicate its content.
