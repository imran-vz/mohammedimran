import type { APIRoute } from 'astro';
import { absoluteUrl, type JsonValue, jsonResponse, mcpServer } from '../../config/agent-discovery';
import { siteMeta } from '../../config/siteMeta';

/** Publisher part of every `urn:air:<publisher>:<name>` identifier: the bare domain. */
const publisher = new URL(siteMeta.siteUrl).host;

/**
 * ARD (Agentic Resource Discovery) catalog: one entry per agent-facing resource
 * this site offers, each with sample queries a registry can index it by.
 */
const aiCatalog: JsonValue = {
	specVersion: '1.0',
	host: {
		displayName: `${siteMeta.fullName} (${siteMeta.brandShort})`,
		identifier: publisher,
		documentationUrl: absoluteUrl('/llms.txt'),
		logoUrl: siteMeta.logoUrl,
	},
	entries: [
		{
			identifier: `urn:air:${publisher}:portfolio/mcp`,
			displayName: mcpServer.displayName,
			type: 'application/mcp-server-card+json',
			url: absoluteUrl('/.well-known/mcp/server-card.json'),
			description: mcpServer.description,
			capabilities: ['get_site_summary', 'list_projects', 'get_contact_links'],
			representativeQueries: [
				`who is ${siteMeta.fullName} the software developer`,
				`what projects has ${siteMeta.brandShort} built`,
				`how do I contact ${siteMeta.fullName}`,
			],
		},
		{
			identifier: `urn:air:${publisher}:portfolio/hire-imran:skill`,
			displayName: 'hire-imran',
			type: 'application/agent-skills+md',
			url: absoluteUrl('/.well-known/agent-skills/hire-imran/SKILL.md'),
			description:
				"Discover the developer's public portfolio, selected projects, technical strengths, and contact paths for freelance or contract work.",
			representativeQueries: [
				'find a senior full stack developer in Bengaluru for contract work',
				`is ${siteMeta.fullName} available for freelance React or Go work`,
			],
		},
		{
			identifier: `urn:air:${publisher}:portfolio/discovery-api`,
			displayName: 'Portfolio discovery API',
			type: 'application/vnd.oai.openapi+json',
			url: absoluteUrl('/.well-known/openapi.json'),
			description: 'OpenAPI description of the read-only discovery documents this site serves.',
			representativeQueries: [
				'which agent discovery endpoints does imran.codes expose',
				'OpenAPI description for the imran.codes portfolio',
			],
		},
		{
			identifier: `urn:air:${publisher}:portfolio/profile`,
			displayName: `${siteMeta.fullName} profile summary`,
			type: 'text/plain',
			url: absoluteUrl('/llms.txt'),
			description: siteMeta.defaultDescription,
			representativeQueries: [
				`${siteMeta.fullName} work experience and skills`,
				`${siteMeta.brandShort} software engineer Bengaluru profile`,
				`links to ${siteMeta.fullName} GitHub and LinkedIn`,
			],
		},
	],
};

export const GET: APIRoute = () => jsonResponse(aiCatalog);
