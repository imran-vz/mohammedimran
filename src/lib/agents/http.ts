/** Any value that can be serialized to JSON. The contract for response bodies at our I/O boundary. */
export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export const corsHeaders = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
	'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, MCP-Protocol-Version',
};

const CACHE_AN_HOUR = 'public, max-age=3600';

const jsonHeaders = {
	...corsHeaders,
	'Cache-Control': CACHE_AN_HOUR,
	'Content-Type': 'application/json; charset=utf-8',
};

export const jsonResponse = (data: JsonValue, init: ResponseInit = {}) => {
	const headers = new Headers(jsonHeaders);
	for (const [name, value] of new Headers(init.headers)) headers.set(name, value);
	return new Response(JSON.stringify(data, null, 2), { ...init, headers });
};

/** A non-JSON discovery document, cached like the JSON ones. */
export const documentResponse = (body: string, contentType: string, headers: Record<string, string> = {}) =>
	new Response(body, { headers: { 'Cache-Control': CACHE_AN_HOUR, 'Content-Type': contentType, ...headers } });
