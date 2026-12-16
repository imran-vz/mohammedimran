/**
 * Rasterise an OG SVG to PNG via resvg, using the materialised font files.
 */
import { Resvg } from '@resvg/resvg-js';
import mark from '../../../public/favicon.svg?raw';
import { FONT_MONO } from './constants';
import { getFontFiles } from './fonts';
import { buildOgSvg, OG_FRAMES, type OgVariant } from './template';

export function renderPng(svg: string, width: number): Buffer {
	const resvg = new Resvg(svg, {
		fitTo: { mode: 'width', value: width },
		font: { fontFiles: getFontFiles(), loadSystemFonts: false, defaultFontFamily: FONT_MONO },
		background: '#fbfbfa',
	});
	return Buffer.from(resvg.render().asPng());
}

/** The response for /og/<variant>.png; `?title=` and `?subtitle=` make a per-page card. */
export function ogResponse(variant: OgVariant, url: URL): Response {
	const svg = buildOgSvg({
		variant,
		mark,
		title: url.searchParams.get('title') ?? undefined,
		subtitle: url.searchParams.get('subtitle') ?? undefined,
	});
	return new Response(new Uint8Array(renderPng(svg, OG_FRAMES[variant].w)), {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
		},
	});
}
