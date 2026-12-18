import type { APIRoute } from 'astro';
import { siteMeta } from '../../config/siteMeta';
import { discoveryApi } from '../../lib/agents/discovery';
import { jsonResponse } from '../../lib/agents/http';
import { oauthAuthorizationServerMetadata, publicAccessToken } from '../../lib/agents/oauth';

const { agent_auth: agentAuth, scopes_supported } = oauthAuthorizationServerMetadata;

const registrationMetadata = {
	service: `${siteMeta.siteName} agent registration`,
	description:
		'Public read-only discovery resources are available without registration. This endpoint advertises the registration shape for future protected agent access.',
	register_uri: agentAuth.register_uri,
	identity_types_supported: agentAuth.identity_types_supported,
	credential_types_supported: agentAuth.credential_types_supported,
	scopes_supported,
};

export const GET: APIRoute = () => jsonResponse(registrationMetadata);

export const POST: APIRoute = () =>
	jsonResponse({
		...registrationMetadata,
		status: 'accepted',
		credential_type: agentAuth.credential_types_supported[0],
		access_token: publicAccessToken,
		token_type: 'Bearer',
		scope: discoveryApi.scope,
		note: 'This token is only a public-read-only discovery credential. No private APIs are exposed by this site.',
	});
