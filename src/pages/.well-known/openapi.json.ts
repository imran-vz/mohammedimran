import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/siteMeta';
import { discoveryApi, discoveryPaths } from '../../lib/agents/discovery';
import { jsonResponse } from '../../lib/agents/http';

const openApiDocument = {
	openapi: '3.1.0',
	info: {
		title: discoveryApi.name,
		version: discoveryApi.version,
		description: discoveryApi.description,
	},
	servers: [{ url: absoluteUrl('/') }],
	paths: {
		[discoveryPaths.apiCatalog]: {
			get: {
				summary: 'API catalog',
				description: 'RFC 9727 API catalog using RFC 9264 Linkset JSON.',
				responses: {
					'200': {
						description: 'Linkset API catalog',
						content: {
							'application/linkset+json': {
								schema: { type: 'object' },
							},
						},
					},
				},
			},
		},
		[discoveryPaths.oauthAuthorizationServer]: {
			get: {
				summary: 'OAuth authorization server metadata',
				responses: { '200': { description: 'OAuth metadata document' } },
			},
		},
		[discoveryPaths.oauthProtectedResource]: {
			get: {
				summary: 'OAuth protected resource metadata',
				responses: { '200': { description: 'Protected resource metadata document' } },
			},
		},
		[discoveryPaths.agentSkills]: {
			get: {
				summary: 'Agent Skills discovery index',
				responses: { '200': { description: 'Agent Skills index' } },
			},
		},
		[discoveryPaths.mcpServerCard]: {
			get: {
				summary: 'MCP Server Card',
				responses: { '200': { description: 'MCP Server Card metadata' } },
			},
		},
		[discoveryPaths.mcp]: {
			post: {
				summary: 'MCP Streamable HTTP endpoint',
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { type: 'object' },
						},
					},
				},
				responses: { '200': { description: 'JSON-RPC response' } },
			},
		},
		[discoveryPaths.authMd]: {
			get: {
				summary: 'Auth.md agent registration instructions',
				responses: { '200': { description: 'Markdown registration instructions' } },
			},
		},
	},
};

export const GET: APIRoute = () =>
	jsonResponse(openApiDocument, {
		headers: {
			'Content-Type': 'application/vnd.oai.openapi+json; charset=utf-8',
		},
	});
