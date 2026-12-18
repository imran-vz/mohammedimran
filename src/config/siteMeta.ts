const siteUrl = 'https://imran.codes';

/** An absolute URL on this site for a root-relative path. */
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

export const siteMeta = {
	/** The preferred name: used for the brand, headings, and bylines. */
	brandShort: 'Imran',
	/** Full legal name, as it appears on LinkedIn and other first/last-name platforms. */
	fullName: 'Mohammed Imran',
	/** Handle shared across GitHub, GitLab, and LinkedIn. */
	handle: 'imran-vz',
	/** Portrait for the Person entity (public/imran.jpg, exported from src/assets/imran.png). */
	portraitUrl: absoluteUrl('/imran.jpg'),
	siteUrl,
	/** The bare domain, as it appears in user agents and image captions. */
	host: new URL(siteUrl).host,
	/** The site's name where it is the subject of a sentence or a title. */
	siteName: 'Imran.codes',
	logoUrl: absoluteUrl('/icons/android-chrome-512x512.png'),
	/** The default OG image with its dunes rolling: a six-second loop (scripts/generate-og-loop.ts). */
	ogLoopGif: absoluteUrl('/assets/brand/og-dunes.gif'),
	ogLoopVideo: absoluteUrl('/assets/brand/og-dunes.mp4'),
	email: 'mohammedimran86992@gmail.com',
	defaultTitle: 'Mohammed Imran | Full Stack Developer & Software Engineer',
	defaultDescription:
		'Mohammed Imran (preferred: Imran) is a senior full stack developer and software engineer in Bengaluru, India, with 5+ years of TypeScript, React, Go, and Python experience. Available for freelance and contract work.',
	jobTitle: 'Senior Full Stack Developer',
	/** The stack the person leads with, in order. */
	coreStack: ['React', 'TypeScript', 'Go', 'Rust'],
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
		/** The city's older name, which many people still search for. */
		alternateName: 'Bangalore',
		region: 'Karnataka',
		/** ISO 3166-2 code of the region. */
		regionCode: 'IN-KA',
		/** City centre, for the geo meta tags. */
		coordinates: { latitude: 12.9716, longitude: 77.5946 },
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

/** The `mailto:` link for the contact address. */
export const emailUrl = `mailto:${siteMeta.email}`;

/** The core stack as a phrase: "React, TypeScript, Go, and Rust". */
export const coreStackPhrase = new Intl.ListFormat('en').format(siteMeta.coreStack);
