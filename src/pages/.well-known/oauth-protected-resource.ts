import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/agents/http';
import { oauthProtectedResourceMetadata } from '../../lib/agents/oauth';

export const GET: APIRoute = () => jsonResponse(oauthProtectedResourceMetadata);
