---
trigger: always_on
description: Standard workflow for this study repository, what counts as verification without an automated test suite, and runtime path checks.
---

# Study Workflow

Control instructions are in English; documentation and dialogue stay in Brazilian Portuguese (`pt-BR`).

## Principles

- Diagnose before editing: for a tool, read the current code; for a machine or challenge, read what was already tried before suggesting the next step.
- Plan only a larger effort (`.agents/skills/plan/`); a machine, room, or CTF challenge is executed and written up directly, not planned as a document first.
- Implement only the requested scope.
- Preserve existing changes that may have been made by the user, including partial write-ups and in-progress exploit scripts.

## Stages

1. **Discovery:** read applicable rules, `ROADMAP.md`'s "Onde paramos", and the affected files or notes.
2. **Plan (only for larger tool efforts):** define approach and risks via `/plan`.
3. **Execution:** apply small, cohesive changes, or advance the machine/challenge methodically (recon before enumeration before exploitation).
4. **Verification:** confirm the result actually happened, matching the moment (see below).
5. **Delivery:** summarize what changed or what was achieved, the exact command/step that proved it, and open items.

## What "verified" means here (no automated test suite)

This repository has no CI and no `pytest` suite today. "Verified" means one of these, and the report must say which:

| Context | What counts as verification |
| --- | --- |
| A tool in `LKS_tools/` (or a new one) | The script was actually run against its documented target (a lab, `login_server.py`, or a sample input) and produced the expected output. Paste or describe the real output, not the expected one. |
| A machine, room, or CTF challenge | The flag was captured, the shell was obtained, or the stated objective was reached. State exactly what was captured/obtained, not that the technique "should work". |
| A write-up or note edit | The commands documented in it were re-read against what was actually run in the session; a write-up is not "verified" just because it reads plausibly. |

**Never report "verified" without saying exactly what was run and what its real output was.** If the project ever adds an automated test suite for a tool, run it the same way any other stack would, following the moment-based table above as a model.

## Verify against the real target, not a guess

Before documenting a technique as working, confirm it against the actual lab, machine, or local test server (`login_server.py`), not a hypothetical. Cite the exact command used; without that, mark the finding as "a confirmar".

## Never edit a running shell script or tool mid-execution

A long-running brute-force or scan (`LKS_tools/main.py` against a target, for example) reads its own process state as it runs. Editing the script file while it is actively running against a target can corrupt the run or desynchronize logs. If a defect appears mid-run, note it, let the run finish or stop it, then edit.

## Blockers

Stop and align with the user when a task requires a decision only they can make, missing lab credentials or VPN access, an unavailable external service, or an unrequested destructive action (for example, running a scan or brute-force against a host that was not explicitly confirmed as an authorized lab or the user's own test server).
