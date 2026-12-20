import { createHash } from "node:crypto";

/**
 * Hash do Markdown original de uma seção, usado para saber se a tradução
 * ficou desatualizada. As quebras de linha são normalizadas antes, porque o
 * git no Windows pode trocar LF por CRLF no checkout e isso não é mudança de
 * conteúdo.
 */
export function calcularHashDoOriginal(markdown: string): string {
  const normalizado = markdown.replace(/\r\n/g, "\n").trimEnd();
  return `sha256:${createHash("sha256").update(normalizado, "utf-8").digest("hex")}`;
}
