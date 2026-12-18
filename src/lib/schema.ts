import { navLinks, sitePages } from '../config/navigation';
import { absoluteUrl, profileUrls, siteMeta } from '../config/siteMeta';
import { getPrimaryTimeline, isCurrentRole } from './experience';

/** One node per entity: every page points at these ids so search engines merge them into a single person and site. */
export const personId = `${siteMeta.siteUrl}/#person`;
const websiteId = `${siteMeta.siteUrl}/#website`;

/** A reference to the Person node, with the name repeated for parsers that do not follow ids. */
export const personRef = { '@type': 'Person', '@id': personId, name: siteMeta.fullName, url: siteMeta.siteUrl };

const personKnowsAbout = [
	...siteMeta.coreStack,
	'Node.js',
	'PostgreSQL',
	'Next.js',
	'Tauri',
	'Full Stack Development',
	'Web Development',
	'Technical Leadership',
];

export function buildPersonSchema() {
	const currentRole = getPrimaryTimeline().find(isCurrentRole);
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': personId,
		name: siteMeta.fullName,
		alternateName: siteMeta.alternateNames,
		jobTitle: siteMeta.jobTitle,
		description: siteMeta.defaultDescription,
		url: siteMeta.siteUrl,
		image: siteMeta.portraitUrl,
		email: siteMeta.email,
		sameAs: profileUrls,
		knowsAbout: personKnowsAbout,
		...(currentRole && {
			worksFor: { '@type': 'Organization', name: currentRole.company, url: currentRole.companyUrl },
		}),
		address: {
			'@type': 'PostalAddress',
			addressLocality: siteMeta.location.locality,
			addressRegion: siteMeta.location.region,
			addressCountry: siteMeta.location.country,
		},
	};
}

export function buildWebsiteSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': websiteId,
		name: siteMeta.brandShort,
		alternateName: [siteMeta.fullName, siteMeta.host],
		url: siteMeta.siteUrl,
		description: siteMeta.defaultDescription,
		author: personRef,
		publisher: personRef,
	};
}

/** Marks the home page as the profile of the person, which is what lets a name search resolve to this site. */
export function buildProfilePageSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		'@id': `${siteMeta.siteUrl}/#profile`,
		url: siteMeta.siteUrl,
		name: siteMeta.defaultTitle,
		isPartOf: { '@id': websiteId },
		about: { '@id': personId },
		mainEntity: { '@id': personId },
	};
}

/** The trail from the home page, which is added first, down to the current page. */
export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [{ name: sitePages.home.label, url: siteMeta.siteUrl }, ...items].map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

export function buildFaqSchema(faq: { question: string; answer: string }[]) {
	if (faq.length === 0) return null;
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faq.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer,
			},
		})),
	};
}

interface ArticleSchemaProps {
	title: string;
	description: string;
	datePublished: string;
	dateModified?: string;
	tags: string[];
	canonicalUrl: string;
}

export function buildArticleSchema(props: ArticleSchemaProps) {
	return {
		'@context': 'https://schema.org',
		'@type': 'TechArticle',
		headline: props.title,
		description: props.description,
		datePublished: props.datePublished,
		...(props.dateModified && { dateModified: props.dateModified }),
		author: personRef,
		publisher: personRef,
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': props.canonicalUrl,
		},
		keywords: props.tags.join(', '),
		url: props.canonicalUrl,
	};
}

export function buildHowToSchema(title: string, description: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		name: title,
		description,
		author: personRef,
	};
}

const remote = { '@type': 'Place', name: 'Worldwide (Remote)' };

/** Where work is offered when a page targets local clients: the city under both its names, the country, and remote. */
export const localAreaServed = [
	{ '@type': 'City', name: siteMeta.location.locality },
	{ '@type': 'City', name: siteMeta.location.alternateName },
	{ '@type': 'Country', name: siteMeta.location.country },
	remote,
];

interface ServiceSchemaProps {
	title: string;
	description: string;
	canonicalUrl: string;
	skills: string[];
	local?: boolean;
}

export function buildServiceSchema(props: ServiceSchemaProps) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		name: `${siteMeta.brandShort} - ${props.title}`,
		description: props.description,
		url: props.canonicalUrl,
		provider: personRef,
		areaServed: props.local ? localAreaServed : remote,
		serviceType: props.skills.slice(0, 5),
	};
}

export function buildSiteNavigationSchema() {
	const items = [sitePages.home, ...navLinks];
	return {
		'@context': 'https://schema.org',
		'@type': 'SiteNavigationElement',
		name: `${siteMeta.brandShort} Site Navigation`,
		hasPart: items.map((item) => ({
			'@type': 'SiteNavigationElement',
			name: item.label,
			url: absoluteUrl(item.href),
		})),
	};
}
