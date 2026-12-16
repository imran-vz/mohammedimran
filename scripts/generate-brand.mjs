/**
 * Generates the site mark and the page backdrop.
 *
 *   node scripts/generate-brand.mjs
 *
 * Writes public/favicon.svg, the PNG icons in public/icons/, and
 * public/assets/brand/dither-dunes.png. Outputs are committed; rerun only
 * when the design changes.
 *
 * Both follow the dbunk and Utilify icons: a continuous tone is reduced to
 * one-bit cells on a shared grid, so every shade is a pattern and never a
 * partial alpha.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const INK = '#37352f';
const PAPER = '#fbfbfa';

const clamp = (v) => Math.min(1, Math.max(0, v));
const inRect = (u, v, x0, y0, x1, y1) => u >= x0 && u < x1 && v >= y0 && v < y1;

/** Ordered-dither ranks, built by the usual recursive doubling. */
function bayer(size) {
	let matrix = [[0]];
	while (matrix.length < size) {
		const n = matrix.length;
		const next = Array.from({ length: n * 2 }, () => Array(n * 2).fill(0));
		for (let y = 0; y < n; y++) {
			for (let x = 0; x < n; x++) {
				const v = matrix[y][x] * 4;
				next[y][x] = v;
				next[y][x + n] = v + 2;
				next[y + n][x] = v + 3;
				next[y + n][x + n] = v + 1;
			}
		}
		matrix = next;
	}
	return matrix;
}

// ── Mark: an IM monogram with the ink draining out of the letters ──────────
const GRID = 64;
const B4 = bayer(4);

/** Ink density in the unit tile. */
function monogram(u, v) {
	const letterI = inRect(u, v, 0.2, 0.3, 0.3, 0.7);
	let letterM = false;
	if (inRect(u, v, 0.37, 0.3, 0.8, 0.7)) {
		const x = (u - 0.37) / 0.43;
		const y = (v - 0.3) / 0.4;
		const stroke = 0.23;
		const leftArm = Math.abs(x - (0.115 + y * 0.6)) < 0.115;
		const rightArm = Math.abs(x - (0.885 - y * 0.6)) < 0.115;
		letterM = x < stroke || x > 1 - stroke || (y < 0.66 && (leftArm || rightArm));
	}
	if (!letterI && !letterM) return 0;
	return clamp(1.05 - ((v - 0.3) / 0.4) ** 1.4 * 0.85);
}

// each row as horizontal runs, so the path stays small
let cells = '';
let cellCount = 0;
for (let y = 0; y < GRID; y++) {
	let run = 0;
	for (let x = 0; x <= GRID; x++) {
		const tone = x < GRID ? monogram((x + 0.5) / GRID, (y + 0.5) / GRID) : 0;
		const on = tone > 0 && tone >= (B4[y % 4][x % 4] + 0.5) / 16;
		if (on) {
			run++;
			cellCount++;
		} else if (run > 0) {
			cells += `M${x - run} ${y}h${run}v1h-${run}z`;
			run = 0;
		}
	}
}

/** The tile outline dbunk uses: |x|^5 + |y|^5 = 1. */
function superellipse() {
	const points = [];
	for (let i = 0; i < 96; i++) {
		const a = (i / 96) * Math.PI * 2;
		const x = 32 + 32 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.4;
		const y = 32 + 32 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.4;
		points.push(`${+x.toFixed(2)} ${+y.toFixed(2)}`);
	}
	return `M${points.join('L')}z`;
}

const mark = (tile) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
	`<path fill="${INK}" d="${tile}"/>` +
	`<path fill="${PAPER}" shape-rendering="crispEdges" d="${cells}"/>` +
	`</svg>\n`;

await writeFile('public/favicon.svg', mark(superellipse()));

await mkdir('public/icons', { recursive: true });
const rounded = Buffer.from(mark(superellipse()));
const square = Buffer.from(mark('M0 0h64v64h-64z')); // full bleed: the OS applies its own mask
const pngs = {
	'favicon-32x32.png': [32, rounded],
	'apple-touch-icon.png': [180, square],
	'android-chrome-192x192.png': [192, square],
	'android-chrome-384x384.png': [384, square],
	'android-chrome-512x512.png': [512, square],
};
for (const [name, [size, svg]] of Object.entries(pngs)) {
	// rasterise at 1024px (16 px per cell), then scale down
	await sharp(svg, { density: 1152 }).resize(size, size).png().toFile(`public/icons/${name}`);
}

// ── Backdrop: three ridges under the header, Atkinson error-diffused ───────
const WIDTH = 720; // cells; the strip tiles horizontally
const HEIGHT = 230;
const CELL = 2; // CSS px per cell

const tone = new Float64Array(WIDTH * HEIGHT);
const wave = (x, cycles, phase, amplitude) => amplitude * Math.sin((x / WIDTH) * Math.PI * 2 * cycles + phase);
for (let y = 0; y < HEIGHT; y++) {
	for (let x = 0; x < WIDTH; x++) {
		const t = y / HEIGHT;
		let value = 0.5 * (1 - t) ** 2.2; // sky, fading down
		// [baseline, outline, darkness at the crest]; whole cycles only, so the strip tiles
		const ridges = [
			[0.34, wave(x, 1, 0.4, 0.07) + wave(x, 3, 1.9, 0.02), 0.3],
			[0.52, wave(x, 2, 2.2, 0.06) + wave(x, 5, 0.3, 0.012), 0.2],
			[0.7, wave(x, 1, 4.0, 0.05) + wave(x, 4, 1.1, 0.015), 0.12],
		];
		for (const [baseline, outline, darkness] of ridges) {
			const crest = baseline + outline;
			if (t > crest) value = darkness * clamp(1 - (t - crest) / 0.26) ** 1.5;
		}
		tone[y * WIDTH + x] = clamp(value);
	}
}

// Atkinson: six neighbours each take an eighth of the error; the rest is dropped, which keeps highlights clean
const pixels = Buffer.alloc(WIDTH * HEIGHT * 4);
const [inkR, inkG, inkB] = [1, 3, 5].map((i) => Number.parseInt(INK.slice(i, i + 2), 16));
let dotCount = 0;
for (let y = 0; y < HEIGHT; y++) {
	for (let x = 0; x < WIDTH; x++) {
		const i = y * WIDTH + x;
		const on = tone[i] >= 0.5;
		if (on) {
			pixels.set([inkR, inkG, inkB, 255], i * 4);
			dotCount++;
		}
		const error = (tone[i] - (on ? 1 : 0)) / 8;
		for (const [dx, dy] of [
			[1, 0],
			[2, 0],
			[-1, 1],
			[0, 1],
			[1, 1],
			[0, 2],
		]) {
			if (y + dy < HEIGHT) tone[(y + dy) * WIDTH + ((x + dx + WIDTH) % WIDTH)] += error;
		}
	}
}

await mkdir('public/assets/brand', { recursive: true });
await sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 4 } })
	.resize(WIDTH * CELL, HEIGHT * CELL, { kernel: 'nearest' })
	.png({ palette: true, colours: 2, compressionLevel: 9 })
	.toFile('public/assets/brand/dither-dunes.png');

console.log(`[brand] mark: ${cellCount} cells; dunes: ${dotCount} dots, ${WIDTH * CELL}×${HEIGHT * CELL}px`);
