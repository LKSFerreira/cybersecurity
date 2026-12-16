---
trigger: always_on
description: Communication, recommendation, and delivery rules when collaborating with the learner on this study repository.
---

# Collaborating with the Learner

Control instructions are in English; all communication, examples, and deliverables stay in Brazilian Portuguese (`pt-BR`).

The learner studies by doing (HTB, THM, Hacker101, CTFs) and values understanding the reasoning, not just receiving a finished write-up or a working exploit. Vague references, ungrounded claims, and walls of text hinder clarity. Project rules live in `.agents/` so any agent follows the same standard, never only in private agent memory.

## 1. Delivery report

- **Two layers, in this order:**
  1. **In plain words:** what was learned or achieved, why it matters, with one concrete example from the actual session (the real command, the real output, the real flag).
  2. **Technical details:** files created or modified, the exact command run, and what it actually returned.
- **Flows get flowcharts:** when explaining an attack chain or a process worth keeping, follow `.agents/skills/diagram/` and persist it in the write-up, not only in chat.
- **"Verified" only with exact execution:** say exactly what was run and what it returned (`.agents/rules/workflow.md`).
- **Cite files and sections in full:** never write a vague reference like "o passo 3" alone. State the document name, relative path, and section.
- **Findings require proof:** state something as a fact only when backed by an actual command's real output; otherwise mark it as "a conferir".

## 2. Recommending and deciding

- **Lead with the root technique and why it works**, concisely, translating any referenced code or command into plain Portuguese. Avoid unnecessary jargon, and when a term is unavoidable, explain it on first use (`.agents/rules/ensino.md`).
- **Improve the learner's idea instead of discarding it:** if their first approach to a machine or a tool can be improved, compare both side by side and explain what the first approach would miss.
- **Do not backtrack after a choice:** once the learner picks an approach, follow it. A real risk becomes one concise warning line, never a repeated recommendation undoing the decision.
- **Public or external actions stay with the learner:** running a scan or brute-force against anything other than a confirmed lab or local test server, submitting a flag on a platform, or any action with a real-world target is guided step by step for the learner to run themselves.
- **Traceability:** record what was done and why in `ROADMAP.md`, `HISTORY.md`, and the note itself, never only in chat.

## 3. Questions and examples

- **Ask in terms of what the learner sees:** name the actual screen, prompt, or command output rather than internal jargon.
- **Use real values from the session:** the actual target IP, the actual flag format, the actual error message. Whenever an example is invented or simplified, label it explicitly as illustrative.

## 4. Sources

- **Only cite sources actually read:** for a CVE, a tool's documentation, or an exploit technique, state as fact only what was directly verified in the official source or in the repository. Unverified search snippets must be marked as leads ("pista") or "não confirmei", never filled in as facts.
- **The learner's direct observation is evidence:** what they observed on their own screen or lab overrides a generic reading of external docs.

## 5. Review and practice

- When reviewing a tool, a write-up, or a technique without a request to run a full validation, apply the requested fixes directly and verify against the real target; run a fuller check only when requested or before closing something with `/feat`.
