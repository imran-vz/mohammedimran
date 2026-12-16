import { describe, expect, it } from 'vite-plus/test';
import { experience, formatDateRange, getPrimaryTimeline, getShowcaseProjectsByGroup } from './experience';

describe('formatDateRange', () => {
	it('formats a finished role as a month range', () => {
		expect(formatDateRange({ startDate: '2025-05', endDate: '2026-07', current: false })).toBe('May 2025 — Jul 2026');
	});

	it('shows a current role as ongoing', () => {
		expect(formatDateRange({ startDate: '2026-11', endDate: null, current: true })).toBe('Nov 2026 — Present');
	});
});

describe('getPrimaryTimeline', () => {
	it('lists roles newest first with exactly one current role at the top', () => {
		const timeline = getPrimaryTimeline();
		const startDates = timeline.map((entry) => entry.startDate);

		expect(startDates).toEqual([...startDates].sort().reverse());
		expect(timeline.filter((entry) => entry.current)).toEqual([timeline[0]]);
	});
});

describe('showcase projects', () => {
	it('places every project in a declared group', () => {
		const grouped = experience.showcaseProjectGroups.flatMap((group) => getShowcaseProjectsByGroup(group.id));

		expect(grouped).toHaveLength(experience.showcaseProjects.length);
	});

	it('references icons that exist in public/', async () => {
		const { existsSync } = await import('node:fs');
		const missing = experience.showcaseProjects.filter(
			(project) => project.icon && !existsSync(`public${project.icon}`),
		);

		expect(missing).toEqual([]);
	});
});
