import type { APIRoute } from 'astro';
import { contactLinks, publicProjects, siteSummary } from '../config/agent-discovery';

export const prerender = true;

/**
 * Data behind the in-page WebMCP tools. Kept out of the HTML so every page
 * stays small; the browser only fetches it when an agent actually calls a tool.
 */
export const GET: APIRoute = () =>
	new Response(JSON.stringify({ siteSummary, publicProjects, contactLinks }), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
