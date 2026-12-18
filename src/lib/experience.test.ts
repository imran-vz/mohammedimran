import { describe, expect, it } from 'vite-plus/test';
import { formatDateRange, getPrimaryTimeline, isCurrentRole } from './experience';

describe('formatDateRange', () => {
	it('formats a finished role as a month range', () => {
		expect(formatDateRange({ startDate: '2025-05', endDate: '2026-07' })).toBe('May 2025 — Jul 2026');
	});

	it('shows a current role as ongoing', () => {
		expect(formatDateRange({ startDate: '2026-11', endDate: null })).toBe('Nov 2026 — Present');
	});
});

describe('getPrimaryTimeline', () => {
	it('lists roles newest first with exactly one current role at the top', () => {
		const timeline = getPrimaryTimeline();
		const startDates = timeline.map((entry) => entry.startDate);

		expect(startDates).toEqual([...startDates].sort().reverse());
		expect(timeline.filter(isCurrentRole)).toEqual([timeline[0]]);
	});
});
