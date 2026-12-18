import { sitePages } from '../../config/navigation';
import { absoluteUrl, siteMeta } from '../../config/siteMeta';
import { hirePages, hirePageUrl } from '../../data/hire-pages';
import { allProjects } from '../../data/projects';
import { skillLevels } from '../../data/skills';
import { blogPostUrl, getPosts } from '../blog';
import { experience, formatDateRange, getPrimaryTimeline } from '../experience';
import { pageSummaries } from './discovery';
import type { SearchDocument } from './search';

const { profile } = experience;
const upperFirst = (text: string) => text[0].toUpperCase() + text.slice(1);

/** Every page and project that does not come from the blog collection. */
const staticSearchDocuments: SearchDocument[] = [
	{
		title: `${siteMeta.fullName} (preferred: ${siteMeta.brandShort})`,
		url: absoluteUrl(sitePages.home.href),
		text: `${siteMeta.defaultDescription} ${profile.supportingHeadline} ${getPrimaryTimeline()
			.map((entry) => `${entry.role} at ${entry.company} (${formatDateRange(entry)}). ${entry.shortDescription ?? ''}`)
			.join(' ')} Technologies: ${Object.values(profile.resumeSkills).flat().join(', ')}.`,
	},
	{
		title: sitePages.skills.label,
		url: absoluteUrl(sitePages.skills.href),
		text: `${upperFirst(pageSummaries.skills)}: ${skillLevels.flatMap((level) => level.skills).join(', ')}.`,
	},
	{
		title: sitePages.hire.label,
		url: absoluteUrl(sitePages.hire.href),
		text: `${upperFirst(pageSummaries.hire)}. Contact: ${siteMeta.email}. ${hirePages.map((page) => page.title).join(', ')}.`,
	},
	...hirePages.map((page) => ({
		title: page.title,
		url: hirePageUrl(page),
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
	const posts = await getPosts();
	return [
		...staticSearchDocuments,
		...posts.map((post) => ({
			title: post.data.title,
			url: blogPostUrl(post),
			text: `${post.data.description} Topics: ${post.data.tags.join(', ')}.`,
		})),
	];
}
