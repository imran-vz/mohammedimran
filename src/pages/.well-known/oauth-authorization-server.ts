import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/agents/http';
import { oauthAuthorizationServerMetadata } from '../../lib/agents/oauth';

export const GET: APIRoute = () => jsonResponse(oauthAuthorizationServerMetadata);
