import { absoluteUrl, siteMeta } from '../../config/siteMeta';
import { discoveryApi, discoveryPaths } from './discovery';

const scopesSupported = [discoveryApi.scope];

export const oauthAuthorizationServerMetadata = {
	issuer: siteMeta.siteUrl,
	authorization_endpoint: absoluteUrl(discoveryPaths.oauthAuthorize),
	token_endpoint: absoluteUrl(discoveryPaths.oauthToken),
	jwks_uri: absoluteUrl(discoveryPaths.jwks),
	registration_endpoint: absoluteUrl(discoveryPaths.agentRegister),
	service_documentation: absoluteUrl(discoveryPaths.authMd),
	resource: siteMeta.siteUrl,
	authorization_servers: [siteMeta.siteUrl],
	bearer_methods_supported: ['header'],
	grant_types_supported: ['client_credentials'],
	response_types_supported: ['token'],
	token_endpoint_auth_methods_supported: ['client_secret_basic', 'client_secret_post'],
	scopes_supported: scopesSupported,
	code_challenge_methods_supported: ['S256'],
	agent_auth: {
		skill: absoluteUrl(discoveryPaths.authMd),
		register_uri: absoluteUrl(discoveryPaths.agentRegister),
		identity_types_supported: ['anonymous'],
		supported_identity_types: ['anonymous'],
		credential_types_supported: ['access_token'],
		claim_uri: absoluteUrl(discoveryPaths.agentClaim),
		revocation_uri: absoluteUrl(discoveryPaths.agentRevoke),
		anonymous: {
			credential_types_supported: ['access_token'],
			claim_uri: absoluteUrl(discoveryPaths.agentClaim),
		},
		events_supported: ['credential.revoked'],
	},
};

export const oauthProtectedResourceMetadata = {
	resource: siteMeta.siteUrl,
	resource_name: `${siteMeta.siteName} public portfolio and agent discovery resources`,
	authorization_servers: [siteMeta.siteUrl],
	scopes_supported: scopesSupported,
	bearer_methods_supported: ['header'],
	resource_documentation: absoluteUrl(discoveryPaths.authMd),
};

/** The one credential this site issues: it grants nothing beyond what is already public. */
export const publicAccessToken = 'public-read-only-discovery-token';
