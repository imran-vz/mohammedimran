import type { APIRoute } from 'astro';
import { hireSkill } from '../../../../lib/agents/skills';

export const prerender = true;

export const GET: APIRoute = () =>
	new Response(hireSkill.markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
