/**
 * Renders the animated version of the default OG image: the dunes rolling
 * slowly under the same text.
 *
 *   vpx scripts/generate-og-loop.ts
 *
 * Writes public/assets/brand/og-dunes.gif and og-dunes.mp4 (needs ffmpeg).
 * Outputs are committed; rerun only when the design changes.
 *
 * The still image uses error diffusion, which redraws every dot when anything
 * moves and so flickers in motion. Here each cell instead keeps one fixed
 * blue-noise threshold for the whole loop: a dot only changes when the tone
 * under it crosses that threshold, so the grain holds still and only the
 * ridges move.
 */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { blueNoise } from '../src/lib/og/blue-noise';
import { BG, FONT_MONO, INK } from '../src/lib/og/constants';
import { duneTones } from '../src/lib/og/dunes';
import { buildOgOverlay, OG_CELL, OG_FRAMES } from '../src/lib/og/template';

const FRAMES = 72;
const FPS = 12; // a six-second loop
const { w: WIDTH, h: HEIGHT, duneUnit } = OG_FRAMES.default;
const COLS = WIDTH / OG_CELL;
const ROWS = HEIGHT / OG_CELL;

const TILE = 128;
const thresholds = blueNoise(TILE);

const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
const ink = rgb(INK);
const paper = rgb(BG);

// the text never moves: rasterise it once and blend it over every frame
const overlaySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${buildOgOverlay({
	variant: 'default',
	mark: await readFile('public/favicon.svg', 'utf8'),
})}</svg>`;
const overlayPng = new Resvg(overlaySvg, {
	font: {
		fontFiles: ['SpaceMono-Regular', 'SpaceMono-Bold'].map((name) => `src/assets/og-fonts/${name}.ttf`),
		loadSystemFonts: false,
		defaultFontFamily: FONT_MONO,
	},
})
	.render()
	.asPng();
const overlay = await sharp(overlayPng).ensureAlpha().raw().toBuffer();

function renderFrame(turn: number): Buffer {
	const tones = duneTones({ cols: COLS, rows: ROWS, unit: duneUnit, turn, outline: true });
	const frame = Buffer.alloc(WIDTH * HEIGHT * 3);
	for (let y = 0; y < HEIGHT; y++) {
		const row = Math.floor(y / OG_CELL);
		for (let x = 0; x < WIDTH; x++) {
			const col = Math.floor(x / OG_CELL);
			const base = tones[row * COLS + col] > thresholds[(row % TILE) * TILE + (col % TILE)] ? ink : paper;
			const from = (y * WIDTH + x) * 4;
			const alpha = overlay[from + 3] / 255;
			const to = (y * WIDTH + x) * 3;
			for (let c = 0; c < 3; c++) frame[to + c] = base[c] * (1 - alpha) + overlay[from + c] * alpha;
		}
	}
	return frame;
}

const frames = Buffer.concat(Array.from({ length: FRAMES }, (_, f) => renderFrame((f / FRAMES) * Math.PI * 2)));

async function encode(name: string, inputFlags: string[], outputFlags: string[]) {
	const file = `public/assets/brand/${name}`;
	const rawVideo = ['-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${WIDTH}x${HEIGHT}`, '-framerate', String(FPS)];
	const ffmpeg = spawn(
		'ffmpeg',
		['-y', '-loglevel', 'error', ...inputFlags, ...rawVideo, '-i', 'pipe:0', ...outputFlags, file],
		{
			stdio: ['pipe', 'inherit', 'inherit'],
		},
	);
	ffmpeg.stdin.end(frames);
	const [code] = await once(ffmpeg, 'close');
	if (code !== 0) throw new Error(`ffmpeg failed writing ${file}`);
	console.log(`[og-loop] ${file}`);
}

await encode(
	'og-dunes.gif',
	[],
	['-vf', 'split[a][b];[a]palettegen=max_colors=8:stats_mode=full[p];[b][p]paletteuse=dither=none', '-loop', '0'],
);
// players do not loop a video the way they loop a GIF, so the file holds the loop twice
await encode(
	'og-dunes.mp4',
	[],
	[
		'-vf',
		'loop=loop=1:size=' + FRAMES,
		'-c:v',
		'libx264',
		'-pix_fmt',
		'yuv420p',
		'-crf',
		'21',
		'-movflags',
		'+faststart',
		'-an',
	],
);
