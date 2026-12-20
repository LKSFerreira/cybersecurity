---
titulo: Requisições com cURL
secao_id: "2"
hash_original: sha256:7afa58984c43189fe710032d37e1d73d0fbb2b5100e8bb7e94817f22a02cf48f
traduzido_em: 2026-12-16
perguntas:
  - Qual flag do cURL busca apenas os cabeçalhos da resposta?
---

# Requisições com cURL

O `cURL` é uma ferramenta de linha de comando que envia requisições HTTP e imprime a resposta. A flag `-I` pede somente os cabeçalhos (*headers*) da resposta, o que é um jeito rápido de identificar o servidor (*fingerprint*):

```bash
curl -I http://example.com
```

Uma resposta típica fica assim:

```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Server: ECS (nyb/1D2E)
Content-Length: 1256
```

O cabeçalho `Server` costuma revelar o software e a versão por trás do site. Lembre que o administrador pode alterá-lo, então trate-o como uma pista, não como um fato.

| Flag | Significado |
| --- | --- |
| `-I` | Busca só os cabeçalhos (requisição HEAD) |
| `-v` | Verboso: mostra a requisição e a resposta completas |
| `-o file` | Salva o corpo da resposta em `file` |
