export const siteMeta = {
	/** The preferred name: used for the brand, headings, and bylines. */
	brandShort: 'Imran',
	brandLong: 'Imran',
	/** Full legal name, as it appears on LinkedIn and other first/last-name platforms. */
	fullName: 'Mohammed Imran',
	/** Handle shared across GitHub, GitLab, and LinkedIn. */
	handle: 'imran-vz',
	/** Portrait for the Person entity (public/imran.jpg, exported from src/assets/imran.png). */
	portraitUrl: 'https://imran.codes/imran.jpg',
	siteUrl: 'https://imran.codes',
	logoUrl: 'https://imran.codes/icons/android-chrome-512x512.png',
	ogImage: 'https://imran.codes/og/default.png',
	/** The default OG image with its dunes rolling: a six-second loop (scripts/generate-og-loop.ts). */
	ogLoopGif: 'https://imran.codes/assets/brand/og-dunes.gif',
	ogLoopVideo: 'https://imran.codes/assets/brand/og-dunes.mp4',
	email: 'mohammedimran86992@gmail.com',
	defaultTitle: 'Mohammed Imran | Full Stack Developer & Software Engineer',
	defaultDescription:
		'Mohammed Imran (preferred: Imran) is a senior full stack developer and software engineer in Bengaluru, India, with 5+ years of TypeScript, React, Go, and Python experience. Available for freelance and contract work.',
	jobTitle: 'Senior Full Stack Developer',
	social: {
		twitter: '@imran_vz',
		twitterUrl: 'https://x.com/imran_vz',
		github: 'https://github.com/imran-vz',
		linkedin: 'https://www.linkedin.com/in/imran-vz/',
		bluesky: 'https://bsky.app/profile/imran.codes',
		instagram: 'https://www.instagram.com/imran.vz',
	},
	location: {
		locality: 'Bengaluru',
		region: 'Karnataka',
		country: 'India',
	},
	/** Names only. Search engines read these as aliases of the person, so keywords do not belong here. */
	alternateNames: ['Imran', 'imran-vz'],
};

/** Every profile that belongs to the person: feeds `sameAs` and the `rel="me"` links. */
export const profileUrls = [
	siteMeta.social.github,
	siteMeta.social.linkedin,
	siteMeta.social.twitterUrl,
	siteMeta.social.bluesky,
	siteMeta.social.instagram,
];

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
