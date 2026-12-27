import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import macros from './src/math-macros.json' with { type: 'json' };

const owner = process.env.GITHUB_REPOSITORY_OWNER; // set by GitHub Actions

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  integrations: [mdx()],
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { macros }]] }),
  },
});
