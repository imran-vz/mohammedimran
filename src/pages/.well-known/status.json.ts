import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/siteMeta';
import { discoveryApi, discoveryDocuments } from '../../lib/agents/discovery';
import { jsonResponse } from '../../lib/agents/http';

export const GET: APIRoute = () =>
	jsonResponse({
		status: 'ok',
		service: discoveryApi.name,
		version: discoveryApi.version,
		resources: Object.fromEntries(discoveryDocuments.map((document) => [document.key, absoluteUrl(document.path)])),
	});
