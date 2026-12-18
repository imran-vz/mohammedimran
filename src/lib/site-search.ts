/** One searchable page or resource of the site. */
export interface SearchDocument {
	title: string;
	url: string;
	/** Plain text the query is matched against, beyond the title. */
	text: string;
}

export interface SearchResult {
	document: SearchDocument;
	score: number;
}

const TITLE_WEIGHT = 3;
const MAX_RESULTS = 8;

const tokenize = (value: string) => value.toLowerCase().match(/[a-z0-9+#]+/g) ?? [];

/** How often a word may count per field, so one long page cannot outrank a focused one by repetition. */
const MAX_COUNT_PER_TERM = 3;

const countWord = (words: string[], term: string) =>
	Math.min(words.filter((word) => word === term).length, MAX_COUNT_PER_TERM);

/**
 * Keyword search over the site's pages. Query words match whole words only;
 * a match in the title counts three times as much as one in the text.
 * An empty query lists every document, so an agent can browse the index.
 */
export function searchDocuments(documents: SearchDocument[], query: string): SearchResult[] {
	const terms = [...new Set(tokenize(query))];
	if (terms.length === 0) return documents.map((document) => ({ document, score: 0 }));

	return documents
		.map((document) => {
			const titleWords = tokenize(document.title);
			const textWords = tokenize(document.text);
			const score = terms.reduce(
				(total, term) => total + countWord(titleWords, term) * TITLE_WEIGHT + countWord(textWords, term),
				0,
			);
			return { document, score };
		})
		.filter((result) => result.score > 0)
		.sort((a, b) => b.score - a.score)
		.slice(0, MAX_RESULTS);
}

const SNIPPET_LENGTH = 240;
const SNIPPET_LEAD = 60;

/** The part of the text around the first matching query word, or its opening when nothing matches. */
export function snippet(text: string, query: string): string {
	const lower = text.toLowerCase();
	const positions = tokenize(query)
		.map((term) => lower.search(new RegExp(`(?<![a-z0-9+#])${term.replace(/[+]/g, '\\+')}(?![a-z0-9+#])`)))
		.filter((index) => index >= 0);
	const from = positions.length > 0 ? Math.max(0, Math.min(...positions) - SNIPPET_LEAD) : 0;
	const cut = text.slice(from, from + SNIPPET_LENGTH).trim();
	return `${from > 0 ? '…' : ''}${cut}${from + SNIPPET_LENGTH < text.length ? '…' : ''}`;
}
