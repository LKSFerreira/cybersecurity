/**
 * Contrato de conteúdo da LKS Academia.
 *
 * O app lê somente este formato; o extrator é o único que conhece o HTML da
 * plataforma. Se o site do HTB mudar, muda o extrator, não o app.
 * Todo dado vindo do disco passa por estes esquemas antes de ser usado.
 */
import { z } from "zod";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

export const esquemaSecao = z.object({
  ordem: z.number().int().positive(),
  id: z.string().min(1),
  slug: z.string().regex(SLUG),
  titulo: z.string().min(1),
  url: z.url(),
  perguntas: z.array(z.string().min(1)),
  tem_laboratorio: z.boolean(),
  hash_original: z.string().min(1),
});

export const esquemaModulo = z.object({
  plataforma: z.string().regex(SLUG),
  id: z.string().min(1),
  slug: z.string().regex(SLUG),
  titulo: z.string().min(1),
  url: z.url(),
  gratuito: z.boolean(),
  evidencia_gratuito: z.string().min(1),
  extraido_em: z.string().regex(DATA_ISO),
  secoes: z.array(esquemaSecao).min(1),
});

/** Front matter obrigatório de cada arquivo em `pt-BR/`. */
export const esquemaFrontMatterTraducao = z.object({
  titulo: z.string().min(1),
  secao_id: z.string().min(1),
  hash_original: z.string().min(1),
  traduzido_em: z.string().regex(DATA_ISO),
  perguntas: z.array(z.string().min(1)),
});

export type Secao = z.infer<typeof esquemaSecao>;
export type Modulo = z.infer<typeof esquemaModulo>;
export type FrontMatterTraducao = z.infer<typeof esquemaFrontMatterTraducao>;

export const ESTADOS_DE_PROGRESSO = ["em_andamento", "concluida"] as const;
export type EstadoDeProgresso = (typeof ESTADOS_DE_PROGRESSO)[number];

export const esquemaRegistroDeProgresso = z.object({
  estado: z.enum(ESTADOS_DE_PROGRESSO),
  atualizado_em: z.iso.datetime(),
  sincronizada_htb_em: z.iso.datetime().nullable(),
});

export const esquemaProgresso = z.object({
  versao: z.literal(1),
  secoes: z.record(z.string(), esquemaRegistroDeProgresso),
});

export type RegistroDeProgresso = z.infer<typeof esquemaRegistroDeProgresso>;
export type Progresso = z.infer<typeof esquemaProgresso>;

/** Situação da tradução de uma seção em relação ao original extraído. */
export type SituacaoDaTraducao = "traduzida" | "desatualizada" | "pendente";

/** Chave estável de uma seção no arquivo de progresso: `plataforma/modulo/secao`. */
export function chaveDaSecao(plataforma: string, modulo: string, secao: string): string {
  return `${plataforma}/${modulo}/${secao}`;
}
