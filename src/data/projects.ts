export interface Project {
	name: string;
	description: string;
	tech: string[];
	url: string;
}

export const allProjects: Project[] = [
	{
		name: 'dbunk',
		description:
			"Open-source native database client for macOS built with Rust and GPUI (Zed's UI framework) for browsing data, running SQL, and inspecting and changing schemas across seven database engines.",
		tech: ['Rust', 'GPUI', 'PostgreSQL', 'MySQL', 'SQLite', 'ClickHouse', 'Redis', 'SQL Server', 'Cassandra'],
		url: 'https://dbunk.imran.codes',
	},
	{
		name: 'Utilify',
		description:
			'Open-source macOS menu-bar utilities built with Rust and Rune: live network rates and storage, a speed test, keep awake, fan control with sensor curves, and a CyberChef-style data workbench.',
		tech: ['Rust', 'Rune', 'macOS', 'IOKit'],
		url: 'https://utilify.imran.codes',
	},
	{
		name: 'Seer',
		description:
			"Open-source native Mac app built with Rust and GPUI that shows the codecs and streams inside your media files, plots their bitrate, and removes the tracks you don't need without re-encoding. It also bulk renames and batch re-encodes, with FFmpeg linked in-process.",
		tech: ['Rust', 'GPUI', 'FFmpeg', 'SQLite', 'macOS'],
		url: 'https://seer.imran.codes',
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
			'Live ordering site for a Bengaluru dessert brand with custom cakes, postal brownies, paid baking workshops, online courses, and admin and manager panels.',
		tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Razorpay', 'Better Auth'],
		url: 'https://cocoacomaa.com',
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
			'Pi coding-agent extension with a live footer and /obs TUI dashboard for context usage, token counts, cost, TPS, runtime, and git stats.',
		tech: ['TypeScript', 'Pi Extension', 'TUI', 'Agent Tooling'],
		url: 'https://github.com/imran-vz/pi-observability',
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
