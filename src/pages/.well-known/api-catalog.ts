import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/siteMeta';
import { discoveryApi, discoveryPaths } from '../../lib/agents/discovery';
import { documentResponse } from '../../lib/agents/http';

const apiCatalog = {
	linkset: [
		{
			anchor: absoluteUrl(discoveryPaths.apiCatalog),
			'service-desc': [
				{
					href: absoluteUrl(discoveryPaths.openapi),
					type: 'application/vnd.oai.openapi+json;version=3.1',
					title: `${discoveryApi.name} OpenAPI description`,
				},
			],
			'service-doc': [
				{
					href: absoluteUrl(discoveryPaths.authMd),
					type: 'text/markdown',
					title: 'Agent authentication and registration notes',
				},
			],
			status: [
				{
					href: absoluteUrl(discoveryPaths.status),
					type: 'application/json',
					title: 'Discovery metadata status',
				},
			],
		},
	],
};

const contentType = 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"; charset=utf-8';
const link = `<${absoluteUrl(discoveryPaths.apiCatalog)}>; rel="api-catalog"; type="application/linkset+json"`;

export const GET: APIRoute = () => documentResponse(JSON.stringify(apiCatalog, null, 2), contentType, { Link: link });

export const HEAD: APIRoute = () => documentResponse('', contentType, { Link: link });
