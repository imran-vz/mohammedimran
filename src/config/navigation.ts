import { emailUrl, siteMeta } from './siteMeta';

interface NavLink {
	href: string;
	label: string;
}

/** The site's top-level pages; their paths come from the files in src/pages. */
export const sitePages = {
	home: { href: '/', label: 'Home' },
	hire: { href: '/hire', label: 'Hire' },
	skills: { href: '/skills', label: 'Skills' },
	blog: { href: '/blog', label: 'Blog' },
} satisfies Record<string, NavLink>;

const githubLink: NavLink = { href: siteMeta.social.github, label: 'GitHub' };

/** The site's own sections plus GitHub: the header nav, the footer's Navigate column and the navigation schema. */
export const navLinks: NavLink[] = [sitePages.hire, sitePages.skills, sitePages.blog, githubLink];

export const contactLink: NavLink = { href: emailUrl, label: 'Contact' };

/** The footer's Connect column. */
export const connectLinks: NavLink[] = [
	githubLink,
	{ href: siteMeta.social.linkedin, label: 'LinkedIn' },
	{ href: emailUrl, label: 'Email' },
];

/** Attributes that open off-site links in a new tab. */
export const linkTarget = (href?: string) =>
	href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
