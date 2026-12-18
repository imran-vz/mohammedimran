import type { APIRoute } from 'astro';
import { absoluteUrl, siteMeta } from '../config/siteMeta';
import { discoveryApi, discoveryDocuments } from '../lib/agents/discovery';
import { documentResponse } from '../lib/agents/http';
import { oauthAuthorizationServerMetadata, oauthProtectedResourceMetadata } from '../lib/agents/oauth';

const { agent_auth: agentAuth } = oauthAuthorizationServerMetadata;

const authMarkdown = `# auth.md for ${siteMeta.siteName}

${siteMeta.siteName} publishes public, read-only portfolio and agent-discovery resources. The public site does not expose private user data APIs. Agent-facing discovery metadata is available without authentication, and OAuth metadata is published so agents can discover the expected authentication shape if protected resources are added later.

## Audience

AI agents, crawlers, and developer tools discovering Imran's portfolio, public project metadata, contact links, and agent-readiness resources.

## Discovery endpoints

${discoveryDocuments.map((document) => `- ${document.label}: ${absoluteUrl(document.path)}`).join('\n')}

## OAuth resource metadata

\`\`\`json
${JSON.stringify(oauthProtectedResourceMetadata, null, 2)}
\`\`\`

## Agent registration

Registration endpoint: ${agentAuth.register_uri}

Supported identity types:

${agentAuth.identity_types_supported.map((type) => `- ${type}`).join('\n')}

Supported credential types:

${agentAuth.credential_types_supported.map((type) => `- ${type} (sent as \`Authorization: Bearer <token>\`)`).join('\n')}

Supported scopes:

- ${discoveryApi.scope}: read public discovery and portfolio metadata

Claim URI: ${agentAuth.claim_uri}

Revocation URI: ${agentAuth.revocation_uri}

## Notes for agents

- Use the public discovery endpoints first; authentication is not required for public portfolio metadata.
- Send bearer tokens in the \`Authorization: Bearer <token>\` header when interacting with future protected resources.
- Do not submit private or sensitive data to the public discovery endpoints.

Issuer: ${siteMeta.siteUrl}
`;

export const GET: APIRoute = () => documentResponse(authMarkdown, 'text/markdown; charset=utf-8');
