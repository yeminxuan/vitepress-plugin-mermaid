import MarkdownIt from 'markdown-it'
import type { Token, Options, Renderer, } from "markdown-it"
import type { PluginOption } from 'vite';
export const MermaidMarkdown = (md: MarkdownIt, pluginOptions: PluginOption) => {
  const fence = md.renderer.rules.fence?.bind(md.renderer.rules);
  if (fence) {
    md.renderer.rules.fence = (tokens: Token[], index: number, options: Options, env: any, self: Renderer): string => {
      const token = tokens[index];

      if (token.info.trim() === "mermaid") {
        try {
          const key = index;
          const cssClass = pluginOptions?.class || 'mermaid';
          return `
      <Mermaid id="mermaid-${key}" class="${cssClass}" graph="${encodeURIComponent(
            token.content
          )}"></Mermaid>
`;
        } catch (err) {
          return `<pre>${err}</pre>`;
        }
      }

      // //Allow to write fences to highlight mermaid code itself (Shiki's default is also mermaid)
      if (token.info.trim() === "mmd") {
        tokens[index].info = "mermaid";
      }

      return fence(tokens, index, options, env, self)
    };
  }

};
