import type { APIRoute } from 'astro';
import { discoveryApi } from '../../lib/agents/discovery';
import { jsonResponse } from '../../lib/agents/http';
import { oauthAuthorizationServerMetadata, publicAccessToken } from '../../lib/agents/oauth';

const { grant_types_supported, scopes_supported } = oauthAuthorizationServerMetadata;

export const GET: APIRoute = () =>
	jsonResponse({ status: 'ok', token_endpoint: true, grant_types_supported, scopes_supported });

export const POST: APIRoute = () =>
	jsonResponse({
		access_token: publicAccessToken,
		token_type: 'Bearer',
		expires_in: 3600,
		scope: discoveryApi.scope,
		note: 'This token grants no private access; public discovery endpoints are available without authentication.',
	});
