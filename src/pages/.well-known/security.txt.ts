import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/agent-discovery';

export const prerender = true;

/** RFC 9116 caps the validity of a security.txt at one year; each deploy renews it. */
const VALID_FOR_DAYS = 330;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Same contact as the security.txt Cloudflare serves on the proxied subdomains, which name this file as canonical. */
const SECURITY_CONTACT = 'imran@imran.codes';

/** security.txt (RFC 9116): where to report a security problem with this site. */
export const GET: APIRoute = () => {
	const expires = new Date(Date.now() + VALID_FOR_DAYS * MS_PER_DAY).toISOString();
	const lines = [
		`Contact: mailto:${SECURITY_CONTACT}`,
		`Expires: ${expires}`,
		'Preferred-Languages: en',
		`Canonical: ${absoluteUrl('/.well-known/security.txt')}`,
		'',
	];
	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
