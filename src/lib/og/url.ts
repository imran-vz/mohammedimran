import { absoluteUrl } from '../../config/siteMeta';

/** The default OG card served at /og/default.png; a title and subtitle make a per-page card. */
export function ogImageUrl(card: { title?: string; subtitle?: string } = {}): string {
	const params = new URLSearchParams();
	if (card.title) params.set('title', card.title);
	if (card.subtitle) params.set('subtitle', card.subtitle);
	const query = params.toString();
	return absoluteUrl(`/og/default.png${query ? `?${query}` : ''}`);
}
