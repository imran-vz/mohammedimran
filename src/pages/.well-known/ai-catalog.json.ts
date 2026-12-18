import type { APIRoute } from 'astro';
import { absoluteUrl, siteMeta } from '../../config/siteMeta';
import { agentTools, discoveryPaths } from '../../lib/agents/discovery';
import { type JsonValue, jsonResponse } from '../../lib/agents/http';
import { mcpServer } from '../../lib/agents/mcp';
import { hireSkill } from '../../lib/agents/skills';

/** Publisher part of every `urn:air:<publisher>:<name>` identifier: the bare domain. */
const publisher = siteMeta.host;

/**
 * ARD (Agentic Resource Discovery) catalog: one entry per agent-facing resource
 * this site offers, each with sample queries a registry can index it by.
 */
const aiCatalog: JsonValue = {
	specVersion: '1.0',
	host: {
		displayName: `${siteMeta.fullName} (${siteMeta.brandShort})`,
		identifier: publisher,
		documentationUrl: absoluteUrl(discoveryPaths.llmsTxt),
		logoUrl: siteMeta.logoUrl,
	},
	entries: [
		{
			identifier: `urn:air:${publisher}:portfolio/mcp`,
			displayName: mcpServer.displayName,
			type: 'application/mcp-server-card+json',
			url: absoluteUrl(discoveryPaths.mcpServerCard),
			description: mcpServer.description,
			capabilities: agentTools.map((tool) => tool.name),
			representativeQueries: [
				`who is ${siteMeta.fullName} the software developer`,
				`what projects has ${siteMeta.brandShort} built`,
				`how do I contact ${siteMeta.fullName}`,
			],
		},
		{
			identifier: `urn:air:${publisher}:portfolio/${hireSkill.name}:skill`,
			displayName: hireSkill.name,
			type: 'application/agent-skills+md',
			url: hireSkill.url,
			description: hireSkill.description,
			representativeQueries: [
				'find a senior full stack developer in Bengaluru for contract work',
				`is ${siteMeta.fullName} available for freelance React or Go work`,
			],
		},
		{
			identifier: `urn:air:${publisher}:portfolio/discovery-api`,
			displayName: 'Portfolio discovery API',
			type: 'application/vnd.oai.openapi+json',
			url: absoluteUrl(discoveryPaths.openapi),
			description: 'OpenAPI description of the read-only discovery documents this site serves.',
			representativeQueries: [
				`which agent discovery endpoints does ${publisher} expose`,
				`OpenAPI description for the ${publisher} portfolio`,
			],
		},
		{
			identifier: `urn:air:${publisher}:portfolio/profile`,
			displayName: `${siteMeta.fullName} profile summary`,
			type: 'text/plain',
			url: absoluteUrl(discoveryPaths.llmsTxt),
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
