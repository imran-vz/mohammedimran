/**
 * Font files for OG image rendering.
 *
 * TTFs are inlined at build time (`?inline` -> base64 data URI) so they ride
 * inside the serverless bundle. resvg-js 2.6.2 ignores `fontBuffers`, so we
 * materialise them to a temp dir once and hand resvg real file paths.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import monoBoldData from '../../assets/og-fonts/SpaceMono-Bold.ttf?inline';
import monoData from '../../assets/og-fonts/SpaceMono-Regular.ttf?inline';

const toBuffer = (dataUri: string) => Buffer.from(dataUri.slice(dataUri.indexOf(',') + 1), 'base64');

const SOURCES: [string, string][] = [
	['SpaceMono-Regular.ttf', monoData],
	['SpaceMono-Bold.ttf', monoBoldData],
];

let cachedPaths: string[] | null = null;

export function getFontFiles(): string[] {
	if (cachedPaths) return cachedPaths;

	const dir = join(tmpdir(), 'imran-og-fonts');
	mkdirSync(dir, { recursive: true });

	cachedPaths = SOURCES.map(([name, data]) => {
		const path = join(dir, name);
		writeFileSync(path, toBuffer(data));
		return path;
	});

	return cachedPaths;
}
