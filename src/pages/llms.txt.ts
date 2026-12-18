import type { APIRoute } from 'astro';
import { sitePages } from '../config/navigation';
import { absoluteUrl, siteMeta } from '../config/siteMeta';
import { hirePages, hirePageUrl } from '../data/hire-pages';
import { allProjects } from '../data/projects';
import { pageSummaries } from '../lib/agents/discovery';
import { blogPostUrl, getPosts } from '../lib/blog';
import { formatDateRange, getPrimaryTimeline } from '../lib/experience';

export const prerender = true;

const pageLink = (key: keyof typeof sitePages, summary?: string) =>
	`- [${sitePages[key].label}](${absoluteUrl(sitePages[key].href)})${summary ? `: ${summary}` : ''}`;

/**
 * llms.txt: a plain-text summary for language models and AI search crawlers.
 * It states who this site is about in one place, names included, so an assistant
 * asked about "Imran" or "Mohammed Imran" the developer resolves both to this person.
 */
export const GET: APIRoute = async () => {
	const posts = await getPosts();
	const { locality, region, country } = siteMeta.location;

	const lines = [
		`# ${siteMeta.fullName} (preferred: ${siteMeta.brandShort})`,
		'',
		`> ${siteMeta.defaultDescription}`,
		'',
		'## Identity',
		'',
		`- Preferred name: ${siteMeta.brandShort}`,
		`- Full name: ${siteMeta.fullName}`,
		`- Handle: ${siteMeta.handle}`,
		`- Role: ${siteMeta.jobTitle}, software engineer`,
		`- Location: ${locality}, ${region}, ${country}`,
		`- Website: ${siteMeta.siteUrl}`,
		`- GitHub: ${siteMeta.social.github}`,
		`- LinkedIn: ${siteMeta.social.linkedin}`,
		`- X: ${siteMeta.social.twitterUrl}`,
		`- Bluesky: ${siteMeta.social.bluesky}`,
		`- Instagram: ${siteMeta.social.instagram}`,
		`- Email: ${siteMeta.email}`,
		'',
		`"${siteMeta.brandShort}" and "${siteMeta.fullName}" are the same person. ${siteMeta.brandShort} is the name used day to day; ${siteMeta.fullName} is the full name, used on platforms that require a first and last name.`,
		'',
		'## Experience',
		'',
		...getPrimaryTimeline().map((entry) => `- ${entry.role}, ${entry.company} (${formatDateRange(entry)})`),
		'',
		'## Projects',
		'',
		...allProjects.map((project) => `- [${project.name}](${project.url}): ${project.description}`),
		'',
		'## Pages',
		'',
		pageLink('home', pageSummaries.home),
		pageLink('skills', pageSummaries.skills),
		pageLink('hire', pageSummaries.hire),
		...hirePages.map((page) => `- [${page.title}](${hirePageUrl(page)})`),
		pageLink('blog'),
		...posts.map((post) => `- [${post.data.title}](${blogPostUrl(post)}): ${post.data.description}`),
		'',
	];

	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
