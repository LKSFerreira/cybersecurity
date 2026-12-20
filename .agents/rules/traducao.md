---
trigger: model_decision
description: How to translate extracted course content (LKS_academia/conteudo/<plataforma>/<modulo>/en/) into pt-BR. Read before running /traduzir or editing any file under a pt-BR/ folder of LKS_academia.
---

# Translation Rules (LKS Academia)

Control instructions are in English; the translation itself is Brazilian Portuguese (`pt-BR`).

The goal is a text a Brazilian learner reads as if it had been written in Portuguese by a security instructor: faithful in meaning, natural in phrasing, and **byte-identical** wherever the reader will copy something into a terminal. Machine translators fail exactly here (they translate commands, flags and headers, and render idioms word for word); this rule exists to avoid both failures.

## 1. Never translate (copy exactly as in the original)

| Element | Example |
| --- | --- |
| Fenced code blocks, including comments and output inside them | `curl -I http://TARGET` |
| Inline code | `` `-sV` ``, `` `/etc/passwd` `` |
| Commands, flags, tool names, file names, paths, URLs | `nmap`, `gobuster`, `id_rsa` |
| Protocol fields and keywords | `GET`, `POST`, `User-Agent`, `Set-Cookie`, `200 OK` |
| Product and platform names | Hack The Box, Pwnbox, Parrot OS, Burp Suite |
| Image targets and link URLs | `../imagens/x.png` stays; only the alt/link **text** is translated |

The verifier (`npm run conteudo:verificar`) fails on any change to code blocks, images, links, headings count, table rows or question count. It only warns on inline code, so inline code is checked by you, not by the tool.

## 2. Technical terms: keep, then explain once

- A consolidated English term stays in English when Brazilian practitioners use it that way (`payload`, `exploit`, `shell`, `reverse shell`, `endpoint`, `header`, `cookie`, `wordlist`, `fuzzing`, `brute force`).
- On its **first occurrence in the module**, add the Portuguese meaning in parentheses or italics: "o *payload* (a carga útil enviada ao alvo)". Do not repeat it in later sections.
- A term that has a natural Portuguese equivalent in common use is translated: *request* = requisição, *response* = resposta, *vulnerability* = vulnerabilidade, *privilege escalation* = escalação de privilégios.
- Acronyms keep the English acronym with the expansion on first use: "XSS (*Cross-Site Scripting*)".
- Every new term goes into `.metadocs/learning/glossario.md` (`.agents/rules/ensino.md`, rule 3), unless it is already there.

## 3. Meaning over words

- Translate the idea, not the word order. "Let's take a look at" = "Vamos ver"; "keep in mind" = "lembre que"; "out of the box" = "por padrão" or "sem configuração extra", depending on context.
- Keep the original's tone: second person (você) or first person plural (vamos), didactic, direct.
- Never add, drop, summarize or "improve" content. A translator's note, when unavoidable (a pun, a cultural reference), goes in italics prefixed with "*Nota de tradução:*" and is rare.
- Keep the same structure: same headings in the same order, same lists, same tables (translate header and cell text, not code inside cells).

## 4. File format

Each `pt-BR/NN-slug.md` mirrors its `en/NN-slug.md` and starts with the front matter defined in `LKS_academia/src/conteudo/tipos.ts`:

```yaml
---
titulo: Título traduzido da seção
secao_id: "<id da seção em modulo.json, sempre entre aspas>"
hash_original: <copiado de modulo.json, campo hash_original da seção>
traduzido_em: AAAA-MM-DD
perguntas:
  - Pergunta 1 traduzida, na mesma ordem do modulo.json
---
```

`hash_original` is what marks the translation as current: copy it from `modulo.json` at the moment of translating, never compute or invent it.

## 5. Questions

Translate each question in `modulo.json` (`perguntas`) into the front matter list, same order and count. Keep the answer format hints exactly (`Answer format: **_x.x.x_**` becomes "Formato da resposta: **_x.x.x_**", with the pattern untouched). Never answer the question.

## 6. Private content

Real platform content under `LKS_academia/conteudo/` (anything but `conteudo/exemplo/`) is gitignored on purpose and must never be committed, pasted into a public place, or moved out of that folder (`IP-0001`, review of 2026-12-17).
