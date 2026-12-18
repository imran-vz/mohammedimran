import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { defineConfig, sharpImageService } from 'astro/config';
import { siteMeta } from './src/config/siteMeta';

/** Shell sessions and plain text are meant for copying, so only source code gets line numbers. */
const unnumberedLanguages = new Set(['bash', 'sh', 'shell', 'zsh', 'fish', 'console', 'terminal', 'text', 'plaintext']);

export default defineConfig({
	output: 'server',
	image: { service: sharpImageService() },
	adapter: vercel(),
	build: { inlineStylesheets: 'always' },
	site: siteMeta.siteUrl,
	trailingSlash: 'never',
	markdown: {
		shikiConfig: {
			theme: 'github-light',
			transformers: [
				{
					pre(node) {
						if (!unnumberedLanguages.has(this.options.lang)) this.addClassToHast(node, 'line-numbers');
					},
				},
			],
		},
	},
	integrations: [
		sitemap({
			changefreq: 'always',
			lastmod: new Date(),
			// a dev-only page (404 in production) that Astro still lists because it is server-rendered
			filter: (page) => new URL(page).pathname !== '/og-preview',
		}),
	],
});
