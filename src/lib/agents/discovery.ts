import { absoluteUrl, emailUrl, siteMeta } from '../../config/siteMeta';
import { allProjects } from '../../data/projects';
import type { JsonValue } from './http';

export const discoveryApi = {
	name: `${siteMeta.siteName} Agent Discovery API`,
	version: '0.1.0',
	scope: 'agent.discovery.read',
	description: `Read-only discovery metadata for ${siteMeta.siteName}, including portfolio links, skills, and agent-facing service documents.`,
};

/** Where each agent-facing document is served; the page files under src/pages/ must match. */
export const discoveryPaths = {
	apiCatalog: '/.well-known/api-catalog',
	aiCatalog: '/.well-known/ai-catalog.json',
	openapi: '/.well-known/openapi.json',
	oauthAuthorizationServer: '/.well-known/oauth-authorization-server',
	oauthProtectedResource: '/.well-known/oauth-protected-resource',
	jwks: '/.well-known/jwks.json',
	mcpServerCard: '/.well-known/mcp/server-card.json',
	agentSkills: '/.well-known/agent-skills/index.json',
	hireSkill: '/.well-known/agent-skills/hire-imran/SKILL.md',
	status: '/.well-known/status.json',
	search: '/.well-known/search',
	authMd: '/auth.md',
	llmsTxt: '/llms.txt',
	mcp: '/mcp',
	agentContext: '/agent-context.json',
	oauthAuthorize: '/oauth/authorize',
	oauthToken: '/oauth/token',
	agentRegister: '/agent/register',
	agentClaim: '/agent/claim',
	agentRevoke: '/agent/revoke',
} as const;

/** What each main page offers, for agents reading llms.txt or the site search. */
export const pageSummaries = {
	home: 'profile, work history, and projects',
	skills: 'languages, frameworks, and tools',
	hire: 'availability for freelance and contract work',
};

/** The discovery documents that /.well-known/status.json and /auth.md point agents to. */
export const discoveryDocuments = [
	{ key: 'api_catalog', label: 'API catalog', path: discoveryPaths.apiCatalog },
	{ key: 'openapi', label: 'OpenAPI description', path: discoveryPaths.openapi },
	{
		key: 'oauth_authorization_server',
		label: 'OAuth Authorization Server metadata',
		path: discoveryPaths.oauthAuthorizationServer,
	},
	{
		key: 'oauth_protected_resource',
		label: 'OAuth Protected Resource metadata',
		path: discoveryPaths.oauthProtectedResource,
	},
	{ key: 'mcp_server_card', label: 'MCP Server Card', path: discoveryPaths.mcpServerCard },
	{ key: 'agent_skills', label: 'Agent Skills index', path: discoveryPaths.agentSkills },
];

/** Where agents search the site, and how the endpoint is advertised on every page. */
export const agentSearch = {
	instructions:
		'Use this search API to find pages, projects, and work history on this site with keywords, instead of crawling individual pages. Results are returned in Markdown.',
	endpoint: `${absoluteUrl(discoveryPaths.search)}?q={query}`,
	method: 'GET',
	documentation: absoluteUrl(discoveryPaths.llmsTxt),
};

const siteSummary = {
	name: siteMeta.fullName,
	preferredName: siteMeta.brandShort,
	handle: siteMeta.handle,
	jobTitle: siteMeta.jobTitle,
	url: siteMeta.siteUrl,
	description: siteMeta.defaultDescription,
	location: siteMeta.location,
	availability: 'Available for freelance and contract engagements',
	specialties: [...siteMeta.coreStack, 'Full Stack Development'],
};

const contactLinks = {
	email: emailUrl,
	github: siteMeta.social.github,
	linkedin: siteMeta.social.linkedin,
	twitter: siteMeta.social.twitterUrl,
};

const publicProjects = allProjects.map((project) => ({
	name: project.name,
	description: project.description,
	technologies: project.tech,
	url: project.url,
}));

const readOnlyTool = {
	inputSchema: { type: 'object', properties: {}, additionalProperties: false },
	annotations: { readOnlyHint: true },
};

type AgentTool = typeof readOnlyTool & { name: string; title: string; description: string; result: JsonValue };

/** The tools agents can call, over MCP (/mcp) and in the page (WebMCP), each with the data it returns. */
export const agentTools: AgentTool[] = [
	{
		name: 'get_site_summary',
		title: 'Get site summary',
		description:
			'Return a concise summary of Imran, specialties, location, and availability from the public portfolio.',
		...readOnlyTool,
		result: siteSummary,
	},
	{
		name: 'list_projects',
		title: 'List projects',
		description: 'Return selected public projects with descriptions, technologies, and source URLs.',
		...readOnlyTool,
		result: publicProjects,
	},
	{
		name: 'get_contact_links',
		title: 'Get contact links',
		description: 'Return public contact and social links for Imran.',
		...readOnlyTool,
		result: contactLinks,
	},
];

/** The tools as agents see them: everything but the result. */
export const agentToolDefinitions = agentTools.map(({ result: _result, ...definition }) => definition);

/** What the in-page WebMCP tools return, keyed by tool name; served at /agent-context.json. */
export const agentToolResults = Object.fromEntries(agentTools.map((tool) => [tool.name, tool.result]));
