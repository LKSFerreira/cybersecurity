# Requests with cURL

`cURL` is a command-line tool that sends HTTP requests and prints the response. The `-I` flag asks only for the response headers, which is a quick way to fingerprint a server:

```bash
curl -I http://example.com
```

A typical answer looks like this:

```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Server: ECS (nyb/1D2E)
Content-Length: 1256
```

The `Server` header often leaks the software and version behind the site. Keep in mind that it can be changed by the administrator, so treat it as a lead, not a fact.

| Flag | Meaning |
| --- | --- |
| `-I` | Fetch headers only (HEAD request) |
| `-v` | Verbose: show the full request and response |
| `-o file` | Save the body to `file` |
