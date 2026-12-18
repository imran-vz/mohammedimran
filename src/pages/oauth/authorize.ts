import type { APIRoute } from 'astro';
import { absoluteUrl, siteMeta } from '../../config/siteMeta';
import { discoveryPaths } from '../../lib/agents/discovery';
import { documentResponse } from '../../lib/agents/http';
import { oauthAuthorizationServerMetadata } from '../../lib/agents/oauth';

export const GET: APIRoute = () =>
	documentResponse(
		`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>OAuth authorization</title></head><body><main><h1>OAuth authorization</h1><p>${siteMeta.siteName} currently exposes public read-only discovery resources. No interactive OAuth authorization is required for public metadata.</p><p>See <a href="${absoluteUrl(discoveryPaths.authMd)}">auth.md</a> and <a href="${absoluteUrl(discoveryPaths.oauthAuthorizationServer)}">OAuth metadata</a>.</p><pre>${JSON.stringify(oauthAuthorizationServerMetadata, null, 2)}</pre></main></body></html>`,
		'text/html; charset=utf-8',
	);
