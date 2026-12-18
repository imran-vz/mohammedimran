import { describe, expect, it } from 'vite-plus/test';
import { searchDocuments, snippet } from './site-search';

const documents = [
	{ title: 'Hire a Go developer', url: '/hire/golang-developer', text: 'Backend APIs and CLI tools written in Go.' },
	{ title: 'Skills', url: '/skills', text: 'TypeScript, React, Go, Rust, and PostgreSQL.' },
	{ title: 'Blog', url: '/blog', text: 'Guides on Tauri and terminal interfaces.' },
];

describe('searchDocuments', () => {
	it('ranks a title match above a match in the text alone', () => {
		const results = searchDocuments(documents, 'go developer');

		expect(results.map((result) => result.document.url)).toEqual(['/hire/golang-developer', '/skills']);
	});

	it('matches whole words, not fragments inside longer words', () => {
		expect(searchDocuments(documents, 'cli').map((result) => result.document.url)).toEqual(['/hire/golang-developer']);
		expect(searchDocuments(documents, 'inter')).toEqual([]);
	});

	it('returns nothing when no document mentions the query', () => {
		expect(searchDocuments(documents, 'kubernetes')).toEqual([]);
	});

	it('lists every document for an empty query', () => {
		expect(searchDocuments(documents, '  ')).toHaveLength(documents.length);
	});
});

describe('snippet', () => {
	it('centres on the first matching word of a long text', () => {
		const text = `${'filler '.repeat(40)}the Tauri guide starts here ${'filler '.repeat(40)}`;

		const result = snippet(text, 'tauri');

		expect(result).toContain('Tauri guide');
		expect(result.startsWith('…')).toBe(true);
		expect(result.endsWith('…')).toBe(true);
	});

	it('returns a short text whole', () => {
		expect(snippet('Guides on Tauri.', 'rust')).toBe('Guides on Tauri.');
	});
});
