import type { APIRoute } from 'astro';
import { ogResponse } from '../../lib/og/render';

export const GET: APIRoute = ({ url }) => ogResponse('default', url);
