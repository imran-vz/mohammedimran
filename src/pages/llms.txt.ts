import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteMeta } from '../config/siteMeta';
import { hirePages } from '../data/hire-pages';
import { allProjects } from '../data/projects';
import { experience, formatDateRange, getPrimaryTimeline } from '../lib/experience';

export const prerender = true;

/**
 * llms.txt: a plain-text summary for language models and AI search crawlers.
 * It states who this site is about in one place, names included, so an assistant
 * asked about "Imran" or "Mohammed Imran" the developer resolves both to this person.
 */
export const GET: APIRoute = async () => {
	const posts: { id: string; data: { title: string; description: string } }[] = await getCollection('blog');
	const { profile } = experience;
	const page = (path: string) => `${siteMeta.siteUrl}${path}`;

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
		`- Location: ${profile.location}`,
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
		`- [Home](${page('/')}): profile, work history, and projects`,
		`- [Skills](${page('/skills')}): languages, frameworks, and tools`,
		`- [Hire](${page('/hire')}): availability for freelance and contract work`,
		...hirePages.map((hirePage) => `- [${hirePage.title}](${page(`/hire/${hirePage.slug}`)})`),
		`- [Blog](${page('/blog')})`,
		...posts.map((post) => `- [${post.data.title}](${page(`/blog/${post.id}`)}): ${post.data.description}`),
		'',
	];

	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
