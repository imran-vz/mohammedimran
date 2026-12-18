import type { APIRoute } from 'astro';
import { corsHeaders, jsonResponse } from '../../../lib/agents/http';
import { mcpServerCard } from '../../../lib/agents/mcp';

export const GET: APIRoute = () => jsonResponse(mcpServerCard);

export const OPTIONS: APIRoute = () => new Response(null, { headers: corsHeaders });
