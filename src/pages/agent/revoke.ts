import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/agents/http';
import { oauthAuthorizationServerMetadata } from '../../lib/agents/oauth';

export const GET: APIRoute = () =>
	jsonResponse({
		status: 'ok',
		events_supported: oauthAuthorizationServerMetadata.agent_auth.events_supported,
	});

export const POST: APIRoute = () =>
	jsonResponse({
		status: 'revoked',
		note: 'Public read-only discovery credentials carry no private access on this site.',
	});
