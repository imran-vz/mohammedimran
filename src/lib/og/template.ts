/**
 * OG image SVG composer.
 *
 * Paper background, the site mark and wordmark, a name or page title, and the
 * dithered dunes from the site's backdrop along the bottom.
 * Three variants: default (1200×630), square (1080×1080), story (1080×1920).
 */
import { siteMeta } from '../../config/siteMeta';
import { experience } from '../experience';
import { BG, FONT_MONO, INK, MUTED, OG_CARD } from './constants';
import { atkinson, cellsToPath, duneTones } from './dunes';

interface OgInput {
	variant: OgVariant;
	/** The site mark as an SVG document (public/favicon.svg). */
	mark: string;
	title?: string;
	subtitle?: string;
}

/** Side of one dither cell in pixels; big enough to survive a feed's downscaling. */
export const OG_CELL = 3;

interface Frame {
	w: number;
	h: number;
	pad: number;
	/** Baseline of the name or the first title line. */
	headline: number;
	nameSize: number;
	titleSize: number;
	roleSize: number;
	subSize: number;
	/** Dune height in cells per ridge unit. */
	duneUnit: number;
}

export const OG_FRAMES = {
	default: {
		...OG_CARD,
		pad: 64,
		headline: 232,
		nameSize: 116,
		titleSize: 50,
		roleSize: 34,
		subSize: 23,
		duneUnit: 210,
	},
	square: {
		w: 1080,
		h: 1080,
		pad: 80,
		headline: 400,
		nameSize: 132,
		titleSize: 58,
		roleSize: 36,
		subSize: 26,
		duneUnit: 330,
	},
	story: {
		w: 1080,
		h: 1920,
		pad: 88,
		headline: 760,
		nameSize: 148,
		titleSize: 64,
		roleSize: 40,
		subSize: 28,
		duneUnit: 520,
	},
} satisfies Record<string, Frame>;

export type OgVariant = keyof typeof OG_FRAMES;

const escapeXml = (text: string) =>
	text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c] ?? c);

function wrap(text: string, maxChars: number, maxLines: number): string[] {
	const words = text.split(/\s+/);
	const lines: string[] = [];
	let line = '';
	for (const word of words) {
		const next = line ? `${line} ${word}` : word;
		if (next.length > maxChars && line) {
			lines.push(line);
			line = word;
			if (lines.length === maxLines) break;
		} else {
			line = next;
		}
	}
	if (line && lines.length < maxLines) lines.push(line);
	const used = lines.join(' ').length;
	if (used < text.length && lines.length) {
		lines[lines.length - 1] = `${lines[lines.length - 1].replace(/[.,;:\s]+$/, '')}…`;
	}
	return lines;
}

function mono(x: number, y: number, size: number, weight: 400 | 700, fill: string, text: string, extra = ''): string {
	return `<text x="${x}" y="${y}" font-family="${FONT_MONO}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${escapeXml(text)}</text>`;
}

/** Everything except the background and the dunes, so an animation can redraw the dunes under it. */
export function buildOgOverlay({ variant, mark, title, subtitle }: OgInput): string {
	const F = OG_FRAMES[variant];
	const top = F.pad - 12;
	const parts = [
		mark.replace('<svg ', `<svg x="${F.pad}" y="${top}" width="48" height="48" `),
		mono(F.pad + 64, top + 33, 22, 700, INK, siteMeta.host.toUpperCase(), 'letter-spacing="1"'),
		mono(
			F.w - F.pad,
			top + 33,
			20,
			400,
			MUTED,
			`${siteMeta.location.locality}, ${siteMeta.location.country}`,
			'text-anchor="end"',
		),
	];

	let cursor = F.headline;
	if (title) {
		// Space Mono advances 0.6em per character
		const maxChars = Math.floor((F.w - F.pad * 2) / (F.titleSize * 0.6));
		cursor -= F.nameSize - F.titleSize * 1.4;
		for (const line of wrap(title, maxChars, variant === 'default' ? 2 : 5)) {
			parts.push(mono(F.pad, cursor, F.titleSize, 700, INK, line, 'letter-spacing="-1"'));
			cursor += F.titleSize * 1.22;
		}
		cursor -= F.titleSize * 0.4;
	} else {
		parts.push(mono(F.pad - 6, cursor, F.nameSize, 700, INK, siteMeta.brandShort, 'letter-spacing="-4"'));
		cursor += F.roleSize * 1.76;
		parts.push(mono(F.pad, cursor, F.roleSize, 700, INK, experience.profile.displayHeadline));
		cursor += F.subSize * 1.9;
	}

	const sub = subtitle ?? (title ? undefined : siteMeta.coreStack.join(' · '));
	if (sub) parts.push(mono(F.pad, cursor, F.subSize, 400, MUTED, sub));

	return parts.join('\n');
}

export function buildOgSvg(input: OgInput): string {
	const F = OG_FRAMES[input.variant];
	const cols = F.w / OG_CELL;
	const rows = F.h / OG_CELL;
	const cells = atkinson(duneTones({ cols, rows, unit: F.duneUnit }), cols, rows);

	return `<svg xmlns="http://www.w3.org/2000/svg" width="${F.w}" height="${F.h}" viewBox="0 0 ${F.w} ${F.h}">
<rect width="${F.w}" height="${F.h}" fill="${BG}" />
<path fill="${INK}" shape-rendering="crispEdges" d="${cellsToPath(cells, cols, rows, OG_CELL)}" />
${buildOgOverlay(input)}
</svg>`;
}
