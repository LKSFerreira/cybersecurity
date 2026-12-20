/**
 * Progresso de estudo local, em `LKS_academia/dados/progresso.json`.
 *
 * O arquivo é ignorado pelo git: é pessoal e cita módulos reais, que também
 * não são versionados. A escrita vai para um arquivo
 * temporário e depois é renomeada, para que uma queda no meio não corrompa o
 * progresso inteiro.
 */
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  esquemaProgresso,
  type EstadoDeProgresso,
  type Progresso,
  type RegistroDeProgresso,
} from "./tipos";

const PASTA_DE_DADOS = path.join(process.cwd(), "dados");
const ARQUIVO_DE_PROGRESSO = path.join(PASTA_DE_DADOS, "progresso.json");

function progressoVazio(): Progresso {
  return { versao: 1, secoes: {} };
}

export async function lerProgresso(): Promise<Progresso> {
  let texto: string;
  try {
    texto = await readFile(ARQUIVO_DE_PROGRESSO, "utf-8");
  } catch (erro) {
    if (erro instanceof Error && "code" in erro && erro.code === "ENOENT") return progressoVazio();
    throw erro;
  }
  const resultado = esquemaProgresso.safeParse(JSON.parse(texto));
  if (!resultado.success) {
    throw new Error(
      `dados/progresso.json está fora do formato esperado e não foi sobrescrito: ${resultado.error.message}`,
    );
  }
  return resultado.data;
}

async function gravarProgresso(progresso: Progresso): Promise<void> {
  await mkdir(PASTA_DE_DADOS, { recursive: true });
  const temporario = `${ARQUIVO_DE_PROGRESSO}.tmp`;
  await writeFile(temporario, `${JSON.stringify(progresso, null, 2)}\n`, "utf-8");
  await rename(temporario, ARQUIVO_DE_PROGRESSO);
}

/**
 * Registra o estado de uma seção. Uma seção já concluída não volta para
 * "em_andamento" só porque foi reaberta.
 */
export async function registrarEstado(
  chave: string,
  estado: EstadoDeProgresso,
): Promise<RegistroDeProgresso> {
  const progresso = await lerProgresso();
  const anterior = progresso.secoes[chave];
  if (anterior?.estado === "concluida" && estado === "em_andamento") return anterior;

  const registro: RegistroDeProgresso = {
    estado,
    atualizado_em: new Date().toISOString(),
    sincronizada_htb_em: anterior?.sincronizada_htb_em ?? null,
  };
  progresso.secoes[chave] = registro;
  await gravarProgresso(progresso);
  return registro;
}

/** Desfaz a conclusão de uma seção (o usuário quer revisá-la como pendente). */
export async function reabrirSecao(chave: string): Promise<RegistroDeProgresso | null> {
  const progresso = await lerProgresso();
  const anterior = progresso.secoes[chave];
  if (!anterior) return null;
  const registro: RegistroDeProgresso = {
    ...anterior,
    estado: "em_andamento",
    atualizado_em: new Date().toISOString(),
  };
  progresso.secoes[chave] = registro;
  await gravarProgresso(progresso);
  return registro;
}
