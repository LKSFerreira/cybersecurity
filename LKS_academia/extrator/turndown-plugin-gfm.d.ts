/** O pacote não publica tipos; declara só o que o extrator usa. */
declare module "turndown-plugin-gfm" {
  import type TurndownService from "turndown";

  export const gfm: TurndownService.Plugin;
}
