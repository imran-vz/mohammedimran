/**
 * Post-build step: Markdown content negotiation for prerendered pages.
 *
 * Pages are served as static files from Vercel's edge, so no server code runs
 * for them. To keep `Accept: text/markdown` working, this writes a Markdown
 * copy of every prerendered page into the static output and adds a routing
 * rule (evaluated before the filesystem) that serves it when asked for.
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import TurndownService from 'turndown';

const OUTPUT_DIR = '.vercel/output';
const STATIC_DIR = join(OUTPUT_DIR, 'static');
const MARKDOWN_DIR = '_md';
const ACCEPTS_MARKDOWN = [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }];

const turndown = new TurndownService({ bulletListMarker: '-', codeBlockStyle: 'fenced', headingStyle: 'atx' });
turndown.remove(['script', 'style', 'noscript', 'svg', 'template']);
turndown.addRule('skipHiddenContent', {
	filter: (node) => node.nodeType === 1 && (node.hasAttribute('hidden') || node.getAttribute('aria-hidden') === 'true'),
	replacement: () => '',
});
turndown.addRule('spaceSeparatedSpans', {
	filter: 'span',
	replacement: (content) => (content.trim() ? `${content} ` : ''),
});

const extractContentHtml = (html) =>
	html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html;

// Advertises the site search to agents reading the Markdown copy; mirrors the agent:* meta tags in SiteHead.astro.
const agentMeta = (html, name) => html.match(new RegExp(`<meta name="agent:${name}" content="([^"]*)"`))?.[1];
const agentFrontMatter = (html) => {
	const entries = ['instructions', 'endpoint', 'method', 'documentation']
		.map((name) => [name, agentMeta(html, name)])
		.filter(([, value]) => value);
	if (entries.length === 0) return '';
	return `---\nagent:\n${entries.map(([name, value]) => `  ${name}: ${JSON.stringify(value)}`).join('\n')}\n---\n\n`;
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function findPages(dir) {
	const pages = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory() && entry.name !== MARKDOWN_DIR) pages.push(...(await findPages(path)));
		else if (entry.name === 'index.html') pages.push(path);
	}
	return pages;
}

const routes = [];
for (const file of await findPages(STATIC_DIR)) {
	// "blog/my-post" for static/blog/my-post/index.html, "" for the home page
	const pagePath = relative(STATIC_DIR, dirname(file)).split(sep).join('/');
	const html = await readFile(file, 'utf8');
	const markdown = `${agentFrontMatter(html)}${turndown.turndown(extractContentHtml(html)).trim()}\n`;
	const target = `${MARKDOWN_DIR}/${pagePath || 'index'}.md`;

	await mkdir(dirname(join(STATIC_DIR, target)), { recursive: true });
	await writeFile(join(STATIC_DIR, target), markdown);

	const src = `^/${escapeRegex(pagePath)}$`;
	routes.push(
		// both representations share a URL, so caches must key on Accept
		{ src, headers: { vary: 'Accept' }, continue: true },
		{
			src,
			has: ACCEPTS_MARKDOWN,
			dest: `/${target}`,
			headers: {
				'content-type': 'text/markdown; charset=utf-8',
				'x-markdown-tokens': String(markdown.match(/\S+/g)?.length ?? 0),
			},
		},
	);
}

const configPath = join(OUTPUT_DIR, 'config.json');
const config = JSON.parse(await readFile(configPath, 'utf8'));
const filesystemIndex = config.routes.findIndex((route) => route.handle === 'filesystem');
if (filesystemIndex === -1) throw new Error(`No filesystem handle found in ${configPath}`);
config.routes.splice(filesystemIndex, 0, ...routes);
await writeFile(configPath, JSON.stringify(config, null, '\t'));

console.log(`[markdown-variants] wrote ${routes.length / 2} Markdown pages`);
