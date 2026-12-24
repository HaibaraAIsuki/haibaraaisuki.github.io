import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import katex from 'katex';
import unlisted from './src/lib/unlisted.json' with { type: 'json' };

// Only parsed math nodes reach KaTeX. Code, including SV system tasks, stays literal.
const typeset = node => ({
  type: 'html',
  value: katex.renderToString(node.value, {
    displayMode: node.type === 'math', trust: false, throwOnError: true,
  }),
});

export default defineConfig({
  site: 'https://haibaraaisuki.github.io',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: url => !unlisted.includes(new URL(url).pathname) })],
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [{ name: 'codex-math', math: typeset, inlineMath: typeset }],
    }),
    shikiConfig: {
      theme: {
        name: 'midnight-cathedral', type: 'dark',
        colors: { 'editor.background': '#102548', 'editor.foreground': '#E8EDF2' },
        settings: [
          { settings: { background: '#102548', foreground: '#E8EDF2' } },
          { scope: ['keyword','storage','entity.name.type','support.type'], settings: { foreground: '#E5BE57' } },
          { scope: ['constant','entity.name.function','support.function'], settings: { foreground: '#F3D98B' } },
          { scope: ['string','variable.parameter'], settings: { foreground: '#F3E3B2' } },
          { scope: ['comment','punctuation.definition.comment'], settings: { foreground: '#A8B3C1' } },
        ],
      },
    },
  },
});
