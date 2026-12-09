import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';

import {routing} from '@/i18n/routing';
import {salon} from '@/content';

/**
 * Message-catalogue contract for the three locales.
 *
 * `scripts/check-i18n.mjs` is the dependency-free baseline that runs in
 * `check:i18n`; this suite gives the same guarantees inside `pnpm test` and
 * adds locale-quality gates: no untranslated copy, the right script per locale,
 * correct ICU plural forms, and fact-bearing numbers that match the data layer.
 */

const MESSAGES_DIR = join(process.cwd(), 'messages');
const SOURCE_LOCALE = 'ru';
const TARGET_LOCALES = ['be', 'en'] as const;
type TargetLocale = (typeof TARGET_LOCALES)[number];
type MessageNode = string | MessageNode[] | {[key: string]: MessageNode};

function readMessages(locale: string): MessageNode {
	const raw = readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8');
	return JSON.parse(raw) as MessageNode;
}

type FlatCatalogue = {
	leaves: Map<string, string>;
	arrays: Map<string, number>;
};

function flattenCatalogue(node: MessageNode, prefix = '', flat?: FlatCatalogue): FlatCatalogue {
	const result = flat ?? {leaves: new Map(), arrays: new Map()};
	if (Array.isArray(node)) {
		result.arrays.set(prefix, node.length);
		node.forEach((item, index) => flattenCatalogue(item, `${prefix}[${index}]`, result));
		return result;
	}
	if (node !== null && typeof node === 'object') {
		for (const [key, value] of Object.entries(node)) {
			flattenCatalogue(value, prefix ? `${prefix}.${key}` : key, result);
		}
		return result;
	}
	result.leaves.set(prefix, node as string);
	return result;
}

/** next-intl ICU placeholders, e.g. `{count}` in a plural or `{name}` inline. */
function placeholders(value: string): string[] {
	return [...value.matchAll(/\{([a-zA-Z0-9_]+)/g)].map((match) => match[1]).sort();
}

/** CLDR plural categories required by the locale's own ICU rules. */
function requiredPluralCategories(locale: string): string[] {
	return [...new Intl.PluralRules(locale).resolvedOptions().pluralCategories].sort();
}

function pluralBranches(value: string): string[] {
	return [...value.matchAll(/(?:^|[\s,{])(zero|one|two|few|many|other)\s*\{/g)].map(
		(match) => match[1],
	);
}

function isPluralMessage(value: string): boolean {
	return /\{\s*[a-zA-Z0-9_]+,\s*plural,/.test(value);
}

function assertStringLeaves(node: MessageNode, path = ''): void {
	if (typeof node === 'string') return;
	if (Array.isArray(node)) {
		node.forEach((item, index) => assertStringLeaves(item, `${path}[${index}]`));
		return;
	}
	if (node !== null && typeof node === 'object') {
		for (const [key, value] of Object.entries(node)) {
			assertStringLeaves(value, path ? `${path}.${key}` : key);
		}
		return;
	}
	throw new Error(`non-string message leaf at "${path}"`);
}

/** Cyrillic wordmark kept verbatim in every locale. */
function stripBrand(value: string): string {
	return value.replace(/«Ох Брови»/g, '«»').replace(/Ох Брови/g, '');
}

const catalogues: Record<string, FlatCatalogue> = Object.fromEntries(
	[...routing.locales].map((locale) => [locale, flattenCatalogue(readMessages(locale))]),
);
const source = catalogues[SOURCE_LOCALE] ?? flattenCatalogue(readMessages(SOURCE_LOCALE));

/**
 * Values legitimately identical to Russian: proper nouns, platform names,
 * handles, currency, numbers and shared loanwords. Everything else must be
 * translated. Keep this list short and justify additions in the comment.
 */
const IDENTICAL_ALLOWLIST: Record<TargetLocale, ReadonlyArray<string>> = {
	be: [
		'common.instagram', // brand/platform name
		'common.currency', // BYN is the same in every locale
		'common.directions', // «маршрут» is the standard Belarusian word too
		'hero.ratingValue', // decimal separator is a comma in be-BY
		'gallery.filters.permanent', // «перманент» is the Belarusian term
		'reviews.titleAccent', // «за нас» works in Belarusian
		'reviews.source', // DIKIDI platform name
		'instagram.eyebrow', // section numbering + platform name
		'instagram.handle',
		'booking.instagramLabel',
		'booking.instagramValue',
		'booking.bookingValue',
		'footer.creditLink',
		'notFound.titleTop', // «УПС.» is used in Belarusian too
	],
	en: [
		'common.instagram', // brand/platform name
		'common.currency', // BYN is the same in every locale
		'reviews.source', // DIKIDI platform name
		'instagram.eyebrow', // section numbering + platform name
		'instagram.handle',
		'booking.instagramLabel',
		'booking.instagramValue',
		'booking.bookingValue',
		'footer.creditLink',
	],
};

/** Array items that are shared loanwords/proper nouns in Belarusian. */
const IDENTICAL_BE_MARQUEE_ITEMS = new Set(['Перманент', 'Тату']);

function isAllowedIdentical(locale: TargetLocale, path: string, value: string): boolean {
	if (IDENTICAL_ALLOWLIST[locale].includes(path)) return true;
	if (locale === 'be' && /^marquee\.items\[\d+\]$/.test(path)) {
		return IDENTICAL_BE_MARQUEE_ITEMS.has(value);
	}
	return false;
}

describe('message catalogues', () => {
	it('ships exactly the three supported locales', () => {
		const files = readdirSync(MESSAGES_DIR)
			.filter((file) => file.endsWith('.json'))
			.map((file) => file.replace(/\.json$/, ''))
			.sort();
		expect(files).toEqual([...routing.locales].sort());
		expect(routing.locales).toEqual(['ru', 'be', 'en']);
		expect(routing.defaultLocale).toBe('ru');
	});

	it('contains only strings and arrays of strings', () => {
		for (const locale of routing.locales) {
			expect(() => assertStringLeaves(readMessages(locale)), locale).not.toThrow();
		}
	});

	it('keeps Russian as the source of truth', () => {
		expect(source.leaves.size).toBeGreaterThan(150);
		expect(source.arrays.get('marquee.items')).toBe(8);
		expect(source.leaves.get('site.tagline')).toBe('Брови. Ресницы. Маникюр.');
	});
});

describe.each(TARGET_LOCALES)('%s catalogue', (locale) => {
	const target = catalogues[locale] ?? flattenCatalogue(readMessages(locale));

	it('mirrors the Russian key tree and array lengths', () => {
		expect([...target.leaves.keys()].sort()).toEqual([...source.leaves.keys()].sort());
		expect([...target.arrays.keys()].sort()).toEqual([...source.arrays.keys()].sort());
		for (const [path, length] of source.arrays) {
			expect(target.arrays.get(path), path).toBe(length);
		}
	});

	it('preserves every ICU placeholder', () => {
		for (const [path, sourceValue] of source.leaves) {
			const targetValue = target.leaves.get(path);
			expect(targetValue, path).toBeDefined();
			expect(placeholders(targetValue ?? ''), path).toEqual(placeholders(sourceValue));
		}
	});

	it('has no empty strings', () => {
		for (const [path, value] of target.leaves) {
			expect(value.trim().length, path).toBeGreaterThan(0);
		}
	});

	it('translates everything except documented shared tokens', () => {
		const untranslated: string[] = [];
		for (const [path, sourceValue] of source.leaves) {
			const targetValue = target.leaves.get(path);
			if (typeof targetValue !== 'string') continue;
			if (targetValue === sourceValue && !isAllowedIdentical(locale, path, sourceValue)) {
				untranslated.push(path);
			}
		}
		expect(untranslated).toEqual([]);
	});

	it('uses the right script for the locale', () => {
		const offenders: string[] = [];
		for (const [path, value] of target.leaves) {
			const prose = stripBrand(value);
			if (locale === 'be' && /[иИщЩъЪ]/.test(prose)) offenders.push(path);
			if (locale === 'en' && /[\u0400-\u04ff]/.test(prose)) offenders.push(path);
		}
		expect(offenders).toEqual([]);
	});

	it('has no placeholder-looking copy', () => {
		for (const [path, value] of target.leaves) {
			expect(value, path).not.toMatch(/\b(?:TODO|TBD|FIXME|XXX|lorem ipsum|заглушка)\b/i);
			expect(value, `${path} (replacement character)`).not.toContain('\uFFFD');
		}
	});

	it('covers the CLDR plural categories required by the locale', () => {
		for (const [path, value] of target.leaves) {
			if (!isPluralMessage(value)) continue;
			const branches = pluralBranches(value).sort();
			expect(branches, path).toEqual(requiredPluralCategories(locale));
		}
	});

	it('has a natural, locale-specific tagline for the OG generator', () => {
		const tagline = target.leaves.get('site.tagline') ?? '';
		expect(tagline).not.toBe(source.leaves.get('site.tagline'));
		expect(tagline.split('.').filter((part) => part.trim().length > 0)).toHaveLength(3);
		if (locale === 'be') expect(tagline).toContain('Бровы');
		if (locale === 'en') expect(tagline).toContain('Brows');
	});

	it('keeps brand, numbers, hours and handles consistent with the data layer', () => {
		const metaTitle = target.leaves.get('meta.title') ?? '';
		expect(metaTitle.startsWith(locale === 'en' ? 'Oh Brovi' : 'Ох Брови')).toBe(true);
		expect(target.leaves.get('common.currency')).toBe('BYN');
		expect(target.leaves.get('instagram.handle')).toBe(salon.instagramHandle);
		expect(target.leaves.get('booking.instagramValue')).toBe(salon.instagramHandle);
		expect(target.leaves.get('booking.bookingValue')).toBe('DIKIDI');
		expect(target.leaves.get('hero.ratingLabel')).toContain(String(salon.ratingCount));
		expect(target.leaves.get('hero.hoursValue')).toContain('10:00–21:00');
		expect(target.leaves.get('booking.hoursValue')).toContain('10:00–21:00');
		// Address copy stays locale-appropriate but always names the city and the street.
		expect(target.leaves.get('hero.addressValue')).toMatch(
			locale === 'be' ? /Ваўкавыск/ : /Volkovysk/,
		);
		expect(target.leaves.get('hero.addressValue')).toContain('3');
		expect(target.leaves.get('booking.addressValue')).toContain('3');
		expect(target.leaves.get('hero.ratingValue')).toBe(locale === 'en' ? '5.0' : '5,0');
		expect(target.leaves.get('booking.note')).toContain('DIKIDI');
	});
});

describe('ICU plural parity', () => {
	it('keeps the team reviews counter as a plural in every locale', () => {
		const expected: Record<string, string[]> = {
			ru: ['few', 'many', 'one', 'other'],
			be: ['few', 'many', 'one', 'other'],
			en: ['one', 'other'],
		};
		for (const locale of routing.locales) {
			const value = catalogues[locale]?.leaves.get('team.reviews') ?? '';
			expect(isPluralMessage(value), locale).toBe(true);
			expect(value).toContain('{count');
			expect(pluralBranches(value).sort(), locale).toEqual(expected[locale]);
			for (const branch of pluralBranches(value)) {
				const branchBody = value.slice(value.indexOf(`${branch} {`));
				expect(branchBody, `${locale}/${branch}`).toMatch(/^[^{]*\{#/);
			}
		}
	});
});
