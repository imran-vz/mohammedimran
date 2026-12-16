/**
 * The dithered dunes along the bottom of every OG image: three ridges, each
 * darkest at its crest and thinning below it. Pure maths, shared by the PNG
 * endpoints and by scripts/generate-og-loop.ts.
 */

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** One ridge, far to near. Heights are fractions of `unit` above the bottom edge. */
interface Ridge {
	/** Mean crest height. */
	height: number;
	/** Ink density at the crest. */
	darkness: number;
	/** Distance below the crest over which the ink thins. */
	fall: number;
	/** Sine waves that draw the crest: whole cycles across the width, so the strip tiles and loops. */
	waves: { cycles: number; phase: number; amplitude: number; drift: 1 | -1 }[];
}

const RIDGES: Ridge[] = [
	{
		height: 0.4,
		darkness: 0.3,
		fall: 0.3,
		waves: [
			{ cycles: 1, phase: 0.4, amplitude: 0.05, drift: 1 },
			{ cycles: 3, phase: 1.9, amplitude: 0.014, drift: -1 },
		],
	},
	{
		height: 0.28,
		darkness: 0.46,
		fall: 0.3,
		waves: [
			{ cycles: 2, phase: 2.2, amplitude: 0.04, drift: -1 },
			{ cycles: 5, phase: 0.3, amplitude: 0.008, drift: 1 },
		],
	},
	{
		height: 0.15,
		darkness: 0.66,
		fall: 0.34,
		waves: [
			{ cycles: 1, phase: 4.0, amplitude: 0.035, drift: 1 },
			{ cycles: 4, phase: 1.1, amplitude: 0.01, drift: -1 },
		],
	},
];

export interface DuneField {
	/** Grid size in dither cells. */
	cols: number;
	rows: number;
	/** Cells that one unit of ridge height spans; sets how tall the dunes stand. */
	unit: number;
	/** 0..2π; a full turn returns to the start, so an animation loops. */
	turn?: number;
	/**
	 * Ink the top cell of every ridge solid. Error diffusion draws that edge by
	 * itself; a fixed threshold needs it stated.
	 */
	outline?: boolean;
}

/** Ink density (0..1) for every cell, row by row. */
export function duneTones({ cols, rows, unit, turn = 0, outline = false }: DuneField): Float64Array {
	const tones = new Float64Array(cols * rows);
	const crests = RIDGES.map((ridge) =>
		Float64Array.from({ length: cols }, (_, x) =>
			ridge.waves.reduce(
				(sum, wave) =>
					sum + wave.amplitude * Math.sin((x / cols) * Math.PI * 2 * wave.cycles + wave.phase + turn * wave.drift),
				ridge.height,
			),
		),
	);
	for (let y = 0; y < rows; y++) {
		const above = (rows - y) / unit;
		for (let x = 0; x < cols; x++) {
			let tone = 0;
			// nearer ridges come later and cover the ones behind
			for (let r = 0; r < RIDGES.length; r++) {
				const depth = crests[r][x] - above;
				if (depth <= 0) continue;
				tone = RIDGES[r].darkness * (0.25 + 0.75 * clamp(1 - depth / RIDGES[r].fall) ** 1.5);
				if (outline && depth * unit <= 1) tone = 1;
			}
			tones[y * cols + x] = tone;
		}
	}
	return tones;
}

/**
 * Atkinson error diffusion: six neighbours each take an eighth of the error and
 * the rest is dropped, which keeps the light areas clean. Consumes `tones`.
 */
export function atkinson(tones: Float64Array, cols: number, rows: number): Uint8Array {
	const cells = new Uint8Array(cols * rows);
	const spread = [
		[1, 0],
		[2, 0],
		[-1, 1],
		[0, 1],
		[1, 1],
		[0, 2],
	];
	for (let y = 0; y < rows; y++) {
		for (let x = 0; x < cols; x++) {
			const i = y * cols + x;
			const on = tones[i] >= 0.5;
			cells[i] = on ? 1 : 0;
			const error = (tones[i] - (on ? 1 : 0)) / 8;
			for (const [dx, dy] of spread) {
				if (y + dy < rows) tones[(y + dy) * cols + ((x + dx + cols) % cols)] += error;
			}
		}
	}
	return cells;
}

/** SVG path data for the inked cells, one rectangle per horizontal run. */
export function cellsToPath(cells: Uint8Array, cols: number, rows: number, cell: number): string {
	let path = '';
	for (let y = 0; y < rows; y++) {
		let run = 0;
		for (let x = 0; x <= cols; x++) {
			if (x < cols && cells[y * cols + x]) {
				run++;
			} else if (run > 0) {
				path += `M${(x - run) * cell} ${y * cell}h${run * cell}v${cell}h-${run * cell}z`;
				run = 0;
			}
		}
	}
	return path;
}
