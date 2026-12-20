import { z } from "zod";
import { lerProgresso, reabrirSecao, registrarEstado } from "@/conteudo/progresso";

const SLUG = "[a-z0-9]+(?:-[a-z0-9]+)*";
const esquemaDaRequisicao = z.object({
  chave: z.string().regex(new RegExp(`^${SLUG}/${SLUG}/${SLUG}$`)),
  acao: z.enum(["visitar", "concluir", "reabrir"]),
});

export async function GET() {
  return Response.json(await lerProgresso());
}

export async function POST(requisicao: Request) {
  const resultado = esquemaDaRequisicao.safeParse(await requisicao.json().catch(() => null));
  if (!resultado.success) {
    return Response.json(
      { erro: "Requisição inválida: esperado { chave: 'plataforma/modulo/secao', acao }." },
      { status: 400 },
    );
  }

  const { chave, acao } = resultado.data;
  if (acao === "reabrir") {
    return Response.json({ chave, registro: await reabrirSecao(chave) });
  }
  const estado = acao === "concluir" ? "concluida" : "em_andamento";
  return Response.json({ chave, registro: await registrarEstado(chave, estado) });
}
