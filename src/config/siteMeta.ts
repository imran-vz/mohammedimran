export const siteMeta = {
	brandShort: 'Imran',
	brandLong: 'Imran',
	siteUrl: 'https://imran.codes',
	logoUrl: 'https://imran.codes/icons/android-chrome-512x512.png',
	ogImage: 'https://imran.codes/og/default.png',
	/** The default OG image with its dunes rolling: a six-second loop (scripts/generate-og-loop.ts). */
	ogLoopGif: 'https://imran.codes/assets/brand/og-dunes.gif',
	ogLoopVideo: 'https://imran.codes/assets/brand/og-dunes.mp4',
	email: 'mohammedimran86992@gmail.com',
	defaultTitle: 'Imran | Full Stack Developer for Hire in Bangalore | React, TypeScript, Go',
	defaultDescription:
		'Imran is a senior full stack developer for hire in Bangalore/Bengaluru with 5+ years of React, TypeScript, Go, and Rust experience. Available for freelance and contract work.',
	social: {
		twitter: '@imran_vzz',
		twitterUrl: 'https://www.twitter.com/imran_vzz',
		github: 'https://github.com/imran-vz',
		linkedin: 'https://www.linkedin.com/in/imran-vz/',
	},
	location: {
		locality: 'Bengaluru',
		region: 'Karnataka',
		country: 'India',
	},
	alternateNames: [
		'Imran',
		'Imran Developer',
		'Imran Go Developer',
		'imran-vz',
		'Bangalore Full Stack Developer',
		'Bengaluru Full Stack Developer',
		'Developer for Hire in Bangalore',
		'Lead Developer Bangalore',
		'Software Developer Bangalore',
		'Remote Full Stack Developer',
		'Remote Lead Developer India',
	],
};

/** Build a per-page OG image URL. */
export function ogImageUrl(
	opts: { title?: string; subtitle?: string; variant?: 'default' | 'square' | 'story' } = {},
): string {
	const { title, subtitle, variant = 'default' } = opts;
	const params = new URLSearchParams();
	if (title) params.set('title', title);
	if (subtitle) params.set('subtitle', subtitle);
	const query = params.toString();
	return `${siteMeta.siteUrl}/og/${variant}.png${query ? `?${query}` : ''}`;
}
