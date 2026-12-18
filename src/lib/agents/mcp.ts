import { absoluteUrl, siteMeta } from '../../config/siteMeta';
import { agentToolDefinitions, agentTools, discoveryPaths } from './discovery';
import type { JsonValue } from './http';

export const mcpServer = {
	name: 'codes.imran/portfolio',
	displayName: `${siteMeta.siteName} Portfolio MCP`,
	version: '0.1.0',
	description:
		'Read-only MCP server exposing public portfolio metadata, project links, contact links, and site discovery documents.',
	protocolVersions: ['2025-06-18'],
};

export const serverInfo = { name: 'imran-codes-portfolio', version: mcpServer.version };

export const protocolVersion = mcpServer.protocolVersions[0];

const capabilities = {
	tools: { listChanged: false },
	resources: {},
	prompts: {},
};

const endpoint = absoluteUrl(discoveryPaths.mcp);

export const mcpServerCard = {
	$schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
	name: mcpServer.name,
	version: mcpServer.version,
	title: mcpServer.displayName,
	description: mcpServer.description,
	websiteUrl: absoluteUrl('/'),
	serverInfo,
	transport: { type: 'streamable-http', endpoint },
	transports: [{ type: 'streamable-http', url: endpoint, supportedProtocolVersions: mcpServer.protocolVersions }],
	remotes: [{ type: 'streamable-http', url: endpoint, supportedProtocolVersions: mcpServer.protocolVersions }],
	capabilities,
};

export type JsonRpcRequest = {
	jsonrpc?: string;
	id?: string | number | null;
	method?: string;
	params?: {
		/** Unparsed tool name from the client; compared against known tool ids before use. */
		name?: unknown;
	};
};

const success = (id: JsonRpcRequest['id'], result: JsonValue) => ({ jsonrpc: '2.0', id: id ?? null, result });

export const failure = (id: JsonRpcRequest['id'], code: number, message: string) => ({
	jsonrpc: '2.0',
	id: id ?? null,
	error: { code, message },
});

/** The JSON-RPC response to one request, or null for a notification. */
export function handleJsonRpc(request: JsonRpcRequest) {
	switch (request.method) {
		case 'initialize':
			return success(request.id, { protocolVersion, capabilities, serverInfo });
		case 'notifications/initialized':
			return null;
		case 'tools/list':
			return success(request.id, { tools: agentToolDefinitions });
		case 'tools/call': {
			const name = request.params?.name;
			const tool = agentTools.find((candidate) => candidate.name === name);
			if (!tool) return failure(request.id, -32602, `Unknown tool: ${String(name)}`);
			return success(request.id, { content: [{ type: 'text', text: JSON.stringify(tool.result, null, 2) }] });
		}
		case 'resources/list':
			return success(request.id, { resources: [] });
		case 'prompts/list':
			return success(request.id, { prompts: [] });
		case 'ping':
			return success(request.id, {});
		default:
			return failure(request.id, -32601, `Method not found: ${String(request.method)}`);
	}
}
