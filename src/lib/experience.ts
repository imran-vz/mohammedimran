import experienceData from '../data/experience.json';

interface WorkExperience {
	company: string;
	brandName?: string;
	legalName?: string;
	parentCompany?: string;
	role: string;
	employmentType?: string;
	locationType?: string | null;
	/** `YYYY-MM`. */
	startDate: string;
	/** `YYYY-MM`, or null while the role is ongoing. */
	endDate: string | null;
	companyUrl?: string | null;
	logo?: string;
	parentCompanyLogo?: string;
	acquisition?: { acquirer: string };
	showInPrimaryTimeline?: boolean;
	shortDescription?: string;
	achievementBullets?: string[];
	technologies?: string[];
	referenceLinks?: { label: string; url: string; logo?: string }[];
}

interface ExperienceData {
	profile: {
		displayHeadline: string;
		supportingHeadline: string;
		personalNote: string;
		resumeSkills: {
			languages: string[];
			frontend: string[];
			backendAi: string[];
			infrastructureIot: string[];
			databasesTools: string[];
		};
	};
	experience: WorkExperience[];
}

export const experience: ExperienceData = experienceData;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthYear(date: string): string {
	const [year, month] = date.split('-');
	return `${MONTHS[Number(month) - 1]} ${year}`;
}

export function isCurrentRole(entry: Pick<WorkExperience, 'endDate'>): boolean {
	return entry.endDate === null;
}

export function formatDateRange(entry: Pick<WorkExperience, 'startDate' | 'endDate'>): string {
	const start = formatMonthYear(entry.startDate);
	return `${start} — ${entry.endDate === null ? 'Present' : formatMonthYear(entry.endDate)}`;
}

export function getDisplayCompanyName(entry: WorkExperience): string {
	return entry.brandName ?? entry.company;
}

export function getPrimaryTimeline(): WorkExperience[] {
	return experience.experience
		.filter((entry) => entry.showInPrimaryTimeline)
		.sort((a, b) => b.startDate.localeCompare(a.startDate));
}
