import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { BlocoDeCodigo } from "./bloco-de-codigo";

const PREFIXO_DE_IMAGEM_LOCAL = "../imagens/";

type Propriedades = {
  texto: string;
  plataforma: string;
  modulo: string;
};

/**
 * Renderiza o Markdown de uma seção. Imagens locais (`../imagens/x.png`,
 * caminho que também funciona na pré-visualização do GitHub) passam a ser
 * servidas pela rota `/api/imagem`.
 */
export function Markdown({ texto, plataforma, modulo }: Propriedades) {
  return (
    <div className="leitura">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          [rehypeHighlight, { detect: false, aliases: { bash: ["shell-session", "shell", "console", "sh"] } }],
        ]}
        components={{
          // eslint-disable-next-line @typescript-eslint/no-unused-vars -- `node` é a árvore interna do Markdown e não deve ir para o cliente
          pre: ({ node, ...propriedadesDoPre }) => <BlocoDeCodigo {...propriedadesDoPre} />,
          img: ({ src, alt }) => {
            const endereco =
              typeof src === "string" && src.startsWith(PREFIXO_DE_IMAGEM_LOCAL)
                ? `/api/imagem/${plataforma}/${modulo}/${src.slice(PREFIXO_DE_IMAGEM_LOCAL.length)}`
                : src;
            // eslint-disable-next-line @next/next/no-img-element -- imagens de conteúdo com tamanho desconhecido
            return <img src={endereco} alt={alt ?? ""} loading="lazy" />;
          },
          a: ({ href, children }) => {
            const externo = typeof href === "string" && /^https?:\/\//.test(href);
            return (
              <a href={href} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            );
          },
        }}
      >
        {texto}
      </ReactMarkdown>
    </div>
  );
}
