/**
 * Blue-noise threshold tile by void-and-cluster (Ulichney, 1993): ranks are
 * handed out so that, at every density, the dots sit as far apart as they can.
 */
export function blueNoise(size: number): Float64Array {
	const count = size * size;
	let seed = 7;
	const random = () => {
		seed = (seed * 1664525 + 1013904223) >>> 0;
		return seed / 4294967296;
	};
	const kernel: [number, number, number][] = [];
	for (let dy = -6; dy <= 6; dy++) {
		for (let dx = -6; dx <= 6; dx++) kernel.push([dx, dy, Math.exp(-(dx * dx + dy * dy) / 4.5)]);
	}
	const energy = new Float64Array(count);
	const on = new Uint8Array(count);
	const set = (i: number, value: 0 | 1) => {
		if (on[i] === value) return;
		on[i] = value;
		const x = i % size;
		const y = Math.floor(i / size);
		for (const [dx, dy, weight] of kernel) {
			energy[((y + dy + size) % size) * size + ((x + dx + size) % size)] += value ? weight : -weight;
		}
	};
	const pick = (wanted: 0 | 1) => {
		let best = -1;
		let bestEnergy = wanted ? -Infinity : Infinity;
		for (let i = 0; i < count; i++) {
			if (on[i] === wanted && (wanted ? energy[i] > bestEnergy : energy[i] < bestEnergy)) {
				bestEnergy = energy[i];
				best = i;
			}
		}
		return best;
	};
	const tightestCluster = () => pick(1);
	const largestVoid = () => pick(0);

	// start from random dots, then even them out
	const initial = Math.floor(count * 0.1);
	for (let placed = 0; placed < initial;) {
		const i = Math.floor(random() * count);
		if (!on[i]) {
			set(i, 1);
			placed++;
		}
	}
	for (;;) {
		const cluster = tightestCluster();
		set(cluster, 0);
		const gap = largestVoid();
		if (gap === cluster) {
			set(cluster, 1);
			break;
		}
		set(gap, 1);
	}

	const rank = new Float64Array(count);
	const prototype = Uint8Array.from(on);
	const prototypeEnergy = Float64Array.from(energy);
	for (let r = initial - 1; r >= 0; r--) {
		const cluster = tightestCluster();
		set(cluster, 0);
		rank[cluster] = r;
	}
	on.set(prototype);
	energy.set(prototypeEnergy);
	for (let r = initial; r < count; r++) {
		const gap = largestVoid();
		set(gap, 1);
		rank[gap] = r;
	}
	return rank.map((r) => (r + 0.5) / count);
}
