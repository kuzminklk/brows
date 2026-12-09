#!/usr/bin/env node
/**
 * «Ох Брови» brand asset generator.
 *
 * Renders the raster brand assets that cannot live as vector files:
 * - PWA / apple touch icons from the pixel-heart mark;
 * - per-locale Open Graph covers (1200x630) for ru / be / en.
 *
 * The SVG sources are composed inline and rasterised with sharp/librsvg.
 * Cyrillic display type in the covers uses DejaVu Sans Condensed (present on
 * this workstation); the live site loads Inter Tight through next/font, so the
 * covers only need to be generated once and committed. Re-run after changing
 * the mark, the palette or the localized taglines:
 *
 *   node scripts/generate-brand-assets.mjs
 *
 * Taglines are read from messages/{locale}.json (`site.tagline`). If a
 * catalogue does not exist yet the documented fallback is used; run the
 * generator again once be/en content has landed.
 */
import {mkdir, readFile} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

import sharp from 'sharp';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const brandDir = resolve(rootDir, 'public/brand');
const ogDir = resolve(rootDir, 'public/og');
const messagesDir = resolve(rootDir, 'messages');

const colors = {
	ink: '#0a0a0b',
	paper: '#f5f0ea',
	pink: '#f92385',
};

// Canonical pixel-heart geometry (11 x 10 grid). Keep in sync with
// public/brand/mark.svg and src/components/ui/PixelHeart.tsx.
const heartPath =
	'M2 0h2v1H2zM7 0h2v1H7zM1 1h4v1H1zM6 1h4v1H6zM0 2h11v3H0zM1 5h9v1H1zM2 6h7v1H2zM3 7h5v1H3zM4 8h3v1H4zM5 9h1v1H5z';

const displayFont = "'DejaVu Sans Condensed', 'Liberation Sans Narrow', 'DejaVu Sans', sans-serif";
const textFont = "'DejaVu Sans', 'Liberation Sans', sans-serif";

const locales = ['ru', 'be', 'en'];

const fallbackTaglines = {
	ru: 'Брови. Ресницы. Маникюр.',
	be: 'Бровы. Расніцы. Манікюр.',
	en: 'Brows. Lashes. Nails.',
};

const ogWidth = 1200;
const ogHeight = 630;

const escapeXml = (value) =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');

async function readTagline(locale) {
	try {
		const source = await readFile(resolve(messagesDir, `${locale}.json`), 'utf8');
		const tagline = JSON.parse(source)?.site?.tagline;
		if (typeof tagline === 'string' && tagline.trim().length > 0) return tagline.trim();
	} catch {
		// Catalogue not written yet — fall back to the documented translation.
	}
	return fallbackTaglines[locale];
}

function iconSvg(size) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
  <rect width="16" height="16" fill="${colors.pink}"/>
  <path fill="${colors.ink}" transform="translate(2.5 3)" d="${heartPath}"/>
</svg>`;
}

function ogCoverSvg({locale, tagline}) {
	const coverLabel = 'BEAUTY STUDIO';
	const address = 'VOLKOVYSK · SOVETSKAYA 3';
	const meta = `${locale.toUpperCase()} · ${address}`;

	return `<svg xmlns="http://www.w3.org/2000/svg" width="${ogWidth}" height="${ogHeight}" viewBox="0 0 ${ogWidth} ${ogHeight}">
  <rect width="${ogWidth}" height="${ogHeight}" fill="${colors.ink}"/>

  <text x="72" y="82" font-family="${textFont}" font-size="22" font-weight="bold" letter-spacing="5" fill="${colors.paper}" opacity="0.66">${coverLabel}</text>
  <text x="1128" y="82" text-anchor="end" font-family="${textFont}" font-size="22" font-weight="bold" letter-spacing="5" fill="${colors.pink}">${meta}</text>
  <rect x="72" y="108" width="1056" height="1" fill="${colors.paper}" opacity="0.16"/>

  <g transform="translate(846 130) scale(34)" fill="${colors.pink}">
    <path d="${heartPath}"/>
  </g>

  <text x="72" y="300" font-family="${displayFont}" font-size="180" font-weight="bold" letter-spacing="-7" fill="${colors.paper}">ОХ</text>
  <text x="72" y="462" font-family="${displayFont}" font-size="180" font-weight="bold" letter-spacing="-7" fill="${colors.paper}">БРОВИ</text>

  <rect x="72" y="500" width="64" height="7" fill="${colors.pink}"/>
  <text x="72" y="558" font-family="${textFont}" font-size="28" fill="${colors.paper}" opacity="0.78">${escapeXml(tagline)}</text>

  <rect y="582" width="${ogWidth}" height="48" fill="${colors.pink}"/>
  <text x="72" y="613" font-family="${textFont}" font-size="21" font-weight="bold" letter-spacing="4" fill="${colors.ink}">@OH_BRO.VI</text>
  <text x="1128" y="613" text-anchor="end" font-family="${textFont}" font-size="21" font-weight="bold" letter-spacing="4" fill="${colors.ink}">DIKIDI.NET/599629</text>
  <g transform="translate(589 594) scale(2)" fill="${colors.ink}">
    <path d="${heartPath}"/>
  </g>
</svg>`;
}

async function writeIcons() {
	const outputs = [
		['apple-icon.png', 180],
		['icon-192.png', 192],
		['icon-512.png', 512],
	];
	for (const [fileName, size] of outputs) {
		await sharp(Buffer.from(iconSvg(size)))
			.png()
			.toFile(resolve(brandDir, fileName));
		console.log(`public/brand/${fileName}  ${size}x${size}`);
	}
}

async function writeOgCovers() {
	for (const locale of locales) {
		const tagline = await readTagline(locale);
		const svg = ogCoverSvg({locale, tagline});
		const fileName = `og-${locale}.jpg`;
		await sharp(Buffer.from(svg))
			.jpeg({quality: 90, mozjpeg: true, progressive: true})
			.toFile(resolve(ogDir, fileName));
		console.log(`public/og/${fileName}  ${ogWidth}x${ogHeight}  "${tagline}"`);
	}
}

async function main() {
	await mkdir(brandDir, {recursive: true});
	await mkdir(ogDir, {recursive: true});
	await writeIcons();
	await writeOgCovers();
}

await main();
