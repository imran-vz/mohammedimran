import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/agents/http';
import { oauthAuthorizationServerMetadata } from '../../lib/agents/oauth';

const { agent_auth: agentAuth, scopes_supported } = oauthAuthorizationServerMetadata;

export const GET: APIRoute = () =>
	jsonResponse({
		status: 'ok',
		identity_type: agentAuth.identity_types_supported[0],
		credential_types_supported: agentAuth.credential_types_supported,
		scopes_supported,
	});

export const POST = GET;
