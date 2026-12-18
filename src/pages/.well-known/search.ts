import type { APIRoute } from 'astro';
import { corsHeaders } from '../../config/agent-discovery';
import { loadSearchDocuments } from '../../config/site-search';
import { searchDocuments, snippet } from '../../lib/site-search';

export const prerender = false;

/**
 * Search for Agents: `GET /.well-known/search?q=...` answers with matching pages
 * as Markdown, so an agent can query the site instead of crawling it.
 */
export const GET: APIRoute = async ({ url }) => {
	const query = (url.searchParams.get('q') ?? '').trim();
	const documents = await loadSearchDocuments();
	const results = searchDocuments(documents, query);

	const lines = [
		`# Search results for: ${query}`,
		'',
		results.length > 0 ? `${results.length} result${results.length === 1 ? '' : 's'}.` : 'No results.',
		'',
		...results.flatMap(({ document }) => [
			`## [${document.title}](${document.url})`,
			'',
			snippet(document.text, query),
			'',
		]),
	];

	return new Response(lines.join('\n'), {
		headers: {
			...corsHeaders,
			'Accept-Query': 'q',
			'Cache-Control': 'public, max-age=300',
			'Content-Type': 'text/markdown; charset=utf-8',
		},
	});
};
