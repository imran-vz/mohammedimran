export interface Project {
	name: string;
	description: string;
	tech: string[];
	url: string;
	/** Logo under public/, shown on the home page cards. */
	icon?: string;
	/** Release stage, shown as a chip while the project is not yet stable. */
	stage?: string;
}

export const allProjects: Project[] = [
	{
		name: 'dbunk',
		description:
			"Native database client for macOS built with Rust and GPUI (Zed's UI framework): browse data, run SQL, and inspect and change schemas across seven database engines from one fast, keyboard-friendly window.",
		tech: ['Rust', 'GPUI', 'PostgreSQL', 'MySQL', 'SQLite'],
		url: 'https://dbunk.imran.codes',
		icon: '/assets/brand/projects/dbunk.webp',
		stage: 'pre-alpha',
	},
	{
		name: 'Utilify',
		description:
			'macOS menu-bar utilities built with Rust and Rune: live network rates and storage, a speed test, keep awake, fan control with sensor curves, and a CyberChef-style data workbench.',
		tech: ['Rust', 'Rune', 'macOS', 'IOKit'],
		url: 'https://utilify.imran.codes',
		icon: '/assets/brand/projects/utilify.webp',
	},
	{
		name: 'Seer',
		description:
			"Native Mac app built with Rust and GPUI that shows the codecs and streams inside your media files, plots their bitrate, and removes the tracks you don't need without re-encoding. It also bulk renames and batch re-encodes, with FFmpeg linked in-process.",
		tech: ['Rust', 'GPUI', 'FFmpeg', 'SQLite', 'macOS'],
		url: 'https://seer.imran.codes',
		icon: '/assets/brand/projects/seer.webp',
	},
	{
		name: 'gosqlit',
		description:
			'Terminal SQL client for PostgreSQL with encrypted credentials, schema browsing, a multi-line query editor, query cancellation, and paginated results.',
		tech: ['Go', 'Bubble Tea', 'PostgreSQL', 'pgx'],
		url: 'https://gosqlit.imran.codes',
	},
	{
		name: 'Cocoa Comaa',
		description:
			'Live ordering site for a Bengaluru dessert brand: custom cakes, postal brownies shipped across India, paid baking workshops, and online courses, with admin and manager panels behind it.',
		tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Razorpay', 'Better Auth'],
		url: 'https://cocoacomaa.com',
		icon: '/assets/brand/projects/cocoacomaa.webp',
	},
	{
		name: 'Cocoa Comaa Store',
		description:
			'Full-stack store operations app for ordering, inventory, manager workflows, admin reporting, and precomputed analytics with IST business-day rules.',
		tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle ORM'],
		url: 'https://github.com/imran-vz/cocoacomaastore',
	},
	{
		name: 'pi-observability',
		description:
			'Pi coding-agent extension with a configurable live footer, /obs TUI dashboard, and end-of-run TPS summary covering context usage, tokens, cost, and git stats.',
		tech: ['TypeScript', 'Pi Extension', 'TUI', 'Agent Tooling'],
		url: 'https://github.com/imran-vz/pi-observability',
		icon: '/assets/brand/projects/pi-observability.svg',
	},
	{
		name: 'Vegam',
		description:
			'Tauri desktop app for direct single-file transfer between macOS, Windows, and Linux computers using Iroh P2P networking with relay fallback and no cloud storage.',
		tech: ['Tauri', 'Rust', 'React', 'TypeScript', 'Iroh'],
		url: 'https://github.com/imran-vz/vegam',
	},
	{
		name: 'Prompter',
		description:
			'Native SwiftUI macOS teleprompter with real-time speech-to-text auto-scrolling, transcript alignment, themes, and keyboard shortcuts.',
		tech: ['Swift', 'SwiftUI', 'Apple Speech', 'WhisperKit'],
		url: 'https://github.com/imran-vz/prompter',
	},
	{
		name: 'pi-context-breakup',
		description:
			'Pi extension that breaks a session context window into system prompt, rules, tools, MCP, skills, user context, and messages with token percentages.',
		tech: ['TypeScript', 'Pi Extension', 'Token Analysis'],
		url: 'https://github.com/imran-vz/pi-context-breakup',
	},
];

export function getProject(name: string): Project {
	const project = allProjects.find((candidate) => candidate.name === name);
	if (!project) throw new Error(`Project "${name}" not found`);
	return project;
}

/** The home page's project cards, by group. */
export const showcaseGroups = [
	{ label: 'Client Work', projects: [getProject('Cocoa Comaa')] },
	{
		label: 'Apps & Tools',
		projects: [getProject('dbunk'), getProject('Seer'), getProject('Utilify'), getProject('pi-observability')],
	},
];
