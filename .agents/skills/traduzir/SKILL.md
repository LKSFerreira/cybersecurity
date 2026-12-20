---
name: traduzir
alias: traduz_modulo
description: Translates an extracted LKS Academia module (LKS_academia/conteudo/<plataforma>/<modulo>/en/) into pt-BR section by section, following .agents/rules/traducao.md, then runs the integrity verifier. Use with /traduzir, "traduz o módulo", "traduz a seção".
tags: [traducao, academia, htb, conteudo, ptbr]
triggers: ["/traduzir", "traduz o módulo", "traduz a seção", "traduzir módulo", "atualiza a tradução"]
---

# Purpose

Produce or refresh the `pt-BR/` translation of one module of the LKS Academia study app, so the learner can study it in Portuguese with the original one click away.

**Use when:** the user asks to translate a module or a section, or the app shows a section as "só em inglês" or "tradução desatualizada".

**Do not use when:** the content has not been extracted yet (there is no `modulo.json`): extraction comes first. Never translate content pasted from a source that is not in `LKS_academia/conteudo/`.

## Language Boundary (Mandatory)

Instructions are in English for agent control. The translation, the report to the user and any note are in `pt-BR`.

# Arguments

`/traduzir <plataforma>/<modulo> [secao-slug ...]`, for example `/traduzir htb/web-requests` or `/traduzir htb/web-requests http-headers`. With no section, translate every section that is **pending** or **outdated**, in module order.

# Execution Workflow

```
- [ ] 1. Read the rules
- [ ] 2. Find what needs translating
- [ ] 3. Translate one section at a time
- [ ] 4. Verify
- [ ] 5. Glossary and report
```

## 1. Read the rules
Read `.agents/rules/traducao.md` and check `.metadocs/learning/glossario.md` for terms already explained (do not re-explain them on first use if the glossary already covers them; still keep the English term).

## 2. Find what needs translating
Run from `LKS_academia/`: `npm run conteudo:verificar -- <plataforma>/<modulo>`. Sections reported as `pendente` or with `desatualizada` are the work list. Read `modulo.json` for each section's `id`, `hash_original` and `perguntas`.

## 3. Translate one section at a time
For each section, read `en/NN-slug.md` **whole** and write `pt-BR/NN-slug.md` with the front matter from `.agents/rules/traducao.md` section 4, copying `hash_original` from `modulo.json`. Never translate from memory of the platform: only the file on disk is the source. Long modules are translated across several turns if needed; finish and save each section before starting the next, so a compacted context never loses work.

## 4. Verify
Run `npm run conteudo:verificar -- <plataforma>/<modulo>` again. Every translated section must report `ok`. Fix every `✗` before finishing; read every `!` warning and fix it unless the extra or missing inline code is a deliberate term explanation.

## 5. Glossary and report
Add new terms to `.metadocs/learning/glossario.md`. Report in `pt-BR`: sections translated, verifier result, terms added, and anything ambiguous that the learner should double-check against the original.

# Rules and Constraints

- **NEVER** change code blocks, commands, flags, URLs or image paths (`.agents/rules/traducao.md`, section 1).
- **NEVER** answer the section's questions; translate them only.
- **NEVER** commit anything under `LKS_academia/conteudo/` other than `conteudo/exemplo/`: real platform content is gitignored and stays private.
