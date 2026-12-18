import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';
import { experience } from '../lib/experience';
import { allProjects } from './projects';

describe('images referenced from data', () => {
	it('exist in public/', () => {
		const paths = [
			...allProjects.map((project) => project.icon),
			...experience.experience.flatMap((entry) => [
				entry.logo,
				entry.parentCompanyLogo,
				...(entry.referenceLinks ?? []).map((link) => link.logo),
			]),
		].filter((path) => path !== undefined);

		expect(paths.filter((path) => !existsSync(`public${path}`))).toEqual([]);
	});
});
