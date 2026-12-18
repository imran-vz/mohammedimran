import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/agents/http';

export const GET: APIRoute = () => jsonResponse({ keys: [] });
