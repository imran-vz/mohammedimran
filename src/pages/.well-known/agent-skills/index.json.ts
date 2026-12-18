import type { APIRoute } from 'astro';
import { hireSkill } from '../../../lib/agents/skills';

export const prerender = true;

const index = {
	$schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
	skills: [
		{
			name: hireSkill.name,
			type: 'skill-md',
			description: hireSkill.description,
			url: hireSkill.url,
			digest: hireSkill.digest,
		},
	],
};

export const GET: APIRoute = () =>
	new Response(`${JSON.stringify(index, null, '\t')}\n`, {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
