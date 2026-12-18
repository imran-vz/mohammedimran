import type { APIRoute } from 'astro';
import { agentToolDefinitions } from '../lib/agents/discovery';
import { corsHeaders, jsonResponse } from '../lib/agents/http';
import { failure, handleJsonRpc, type JsonRpcRequest, protocolVersion, serverInfo } from '../lib/agents/mcp';

export const GET: APIRoute = () =>
	jsonResponse({ ...serverInfo, transport: 'streamable-http', protocolVersion, tools: agentToolDefinitions });

export const OPTIONS: APIRoute = () => new Response(null, { headers: corsHeaders });

export const POST: APIRoute = async ({ request }) => {
	let payload: JsonRpcRequest | JsonRpcRequest[];

	try {
		// SAFETY: every JsonRpcRequest field is optional and read defensively in handleJsonRpc,
		// so any JSON body shape is answered; null/undefined fall back to {} because property
		// access would throw on them.
		payload = ((await request.json()) ?? {}) as JsonRpcRequest | JsonRpcRequest[];
	} catch {
		return jsonResponse(failure(null, -32700, 'Parse error'), { status: 400 });
	}

	const result = Array.isArray(payload) ? payload.map(handleJsonRpc).filter(Boolean) : handleJsonRpc(payload);

	if (result === null) {
		return new Response(null, { status: 202, headers: corsHeaders });
	}

	return jsonResponse(result);
};
