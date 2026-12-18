import { getCollection } from 'astro:content';
import { hirePages } from '../data/hire-pages';
import { allProjects } from '../data/projects';
import { experience, formatDateRange, getPrimaryTimeline } from '../lib/experience';
import type { SearchDocument } from '../lib/site-search';
import { absoluteUrl } from './agent-discovery';
import { siteMeta } from './siteMeta';

/** Where agents search the site, and how the endpoint is advertised on every page. */
export const agentSearch = {
	endpoint: `${absoluteUrl('/.well-known/search')}?q={query}`,
	method: 'GET',
	instructions:
		'Use this search API to find pages, projects, and work history on this site with keywords, instead of crawling individual pages. Results are returned in Markdown.',
	documentation: absoluteUrl('/llms.txt'),
};

const { profile } = experience;
const skills = Object.values(profile.resumeSkills).flat().join(', ');

/** Every page and project that does not come from the blog collection. */
const staticSearchDocuments: SearchDocument[] = [
	{
		title: `${siteMeta.fullName} (preferred: ${siteMeta.brandShort})`,
		url: absoluteUrl('/'),
		text: `${siteMeta.defaultDescription} ${profile.supportingHeadline} ${getPrimaryTimeline()
			.map((entry) => `${entry.role} at ${entry.company} (${formatDateRange(entry)}). ${entry.shortDescription ?? ''}`)
			.join(' ')}`,
	},
	{ title: 'Skills', url: absoluteUrl('/skills'), text: `Languages, frameworks, and tools: ${skills}.` },
	{
		title: 'Hire',
		url: absoluteUrl('/hire'),
		text: `Availability for freelance and contract work. Contact: ${siteMeta.email}. ${hirePages.map((page) => page.title).join(', ')}.`,
	},
	...hirePages.map((page) => ({
		title: page.title,
		url: absoluteUrl(`/hire/${page.slug}`),
		text: `${page.metaDescription} ${page.intro} Skills: ${page.skills.join(', ')}.`,
	})),
	...allProjects.map((project) => ({
		title: `${project.name} (project)`,
		url: project.url,
		text: `${project.description} Built with ${project.tech.join(', ')}.`,
	})),
];

/** Everything the site search covers: the static pages and projects plus every blog post. */
export async function loadSearchDocuments(): Promise<SearchDocument[]> {
	const posts: { id: string; data: { title: string; description: string; tags: string[] } }[] =
		await getCollection('blog');
	return [
		...staticSearchDocuments,
		...posts.map((post) => ({
			title: post.data.title,
			url: absoluteUrl(`/blog/${post.id}`),
			text: `${post.data.description} Topics: ${post.data.tags.join(', ')}.`,
		})),
	];
}
