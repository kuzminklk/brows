import {existsSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';

import {
	getGallery,
	getInstagramPosts,
	getReviews,
	getServices,
	getSpecialists,
	salon,
	serviceCategoryOrder,
} from '@/content';
import {gallery, instagramPosts} from '@/content/gallery';
import {beOverrides} from '@/content/locales/be';
import {enOverrides} from '@/content/locales/en';
import {reviews} from '@/content/reviews';
import {services} from '@/content/services';
import {specialists} from '@/content/specialists';
import type {GalleryTag, Locale, LocaleContentOverrides, ServiceCategoryId} from '@/content/types';

/**
 * Content contract for the «Ох Брови» site.
 *
 * These tests lock the factual snapshot (counts, prices, durations, salon
 * details) and prove that the `be`/`en` content overrides cover every visible
 * Russian seed field, so no locale silently falls back to Russian.
 */

const PUBLIC_DIR = join(process.cwd(), 'public');
const TARGET_LOCALES = ['be', 'en'] as const;
type TargetLocale = (typeof TARGET_LOCALES)[number];

const OVERRIDES: Record<TargetLocale, LocaleContentOverrides> = {
	be: beOverrides,
	en: enOverrides,
};

const PLACEHOLDER_PATTERN = /\b(?:TODO|TBD|FIXME|XXX|placeholder|lorem ipsum|заглушка)\b/i;
/** Letters of the Russian alphabet that Belarusian does not use. */
const RUSSIAN_ONLY_LETTERS = /[иИщЩъЪ]/;
const CYRILLIC = /[\u0400-\u04ff]/;

function assetExists(publicPath: string): boolean {
	const relative = publicPath.replace(/^\//, '');
	const absolute = join(PUBLIC_DIR, relative);
	return existsSync(absolute) && statSync(absolute).size > 1000;
}

function isNonEmptyString(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

function collectStrings(node: unknown, out: string[] = []): string[] {
	if (typeof node === 'string') {
		out.push(node);
		return out;
	}
	if (Array.isArray(node)) {
		for (const item of node) collectStrings(item, out);
		return out;
	}
	if (node !== null && typeof node === 'object') {
		for (const value of Object.values(node)) collectStrings(value, out);
		return out;
	}
	return out;
}

/** The brand keeps its Cyrillic wordmark in every locale, so strip it before
 * running script checks on Belarusian/English prose. */
function stripBrand(value: string): string {
	return value.replace(/«Ох Брови»/g, '«»').replace(/Ох Брови/g, '');
}

function expectNoPlaceholders(values: string[], context: string) {
	for (const value of values) {
		expect(value, `${context}: empty string`).not.toBe('');
		expect(value, `${context}: placeholder-looking value`).not.toMatch(PLACEHOLDER_PATTERN);
		expect(value, `${context}: unresolved literal`).not.toMatch(
			/^(?:undefined|null|NaN|\[object Object\])$/,
		);
		expect(value, `${context}: replacement character`).not.toContain('\uFFFD');
	}
}

describe('salon facts', () => {
	it('keeps the public studio snapshot from DIKIDI and Instagram', () => {
		expect(salon.name).toBe('Ох Брови');
		expect(salon.nameLatin).toBe('Oh Brovi');
		expect(salon.city).toBe('Волковыск');
		expect(salon.addressLine).toBe('ул. Советская, 3');
		expect(salon.addressFull).toBe('Волковыск, ул. Советская, 3');
		expect(salon.phoneDisplay).toBe('+375 (29) 872-29-65');
		expect(salon.phoneHref).toBe('+375298722965');
		expect(salon.hoursLine).toBe('Ежедневно 10:00–21:00');
		expect(salon.rating).toBe(5);
		expect(salon.ratingCount).toBe(28);
		expect(salon.instagramHandle).toBe('@oh_bro.vi');
		expect(salon.instagramFollowers).toBe(2643);
		expect(salon.instagramPosts).toBe(176);
		expect(salon.dikidiUrl).toBe('https://dikidi.net/599629');
		expect(salon.mapUrl).toMatch(/^https:\/\/yandex\.by\/maps\//);
		expect(Number.isFinite(salon.geo.lat)).toBe(true);
		expect(Number.isFinite(salon.geo.lng)).toBe(true);
	});
});

describe('service catalogue', () => {
	it('has 29 services across five categories', () => {
		expect(services).toHaveLength(29);
		expect(new Set(services.map((service) => service.category)).size).toBe(5);
		expect([...new Set(services.map((service) => service.category))].sort()).toEqual(
			[...serviceCategoryOrder].sort(),
		);
	});

	it('has the published per-category counts', () => {
		const counts: Record<ServiceCategoryId, number> = {
			brows: 0,
			lashes: 0,
			nails: 0,
			pedicure: 0,
			haircuts: 0,
		};
		for (const service of services) counts[service.category] += 1;
		expect(counts).toEqual({brows: 9, lashes: 7, nails: 8, pedicure: 4, haircuts: 1});
	});

	it('uses unique kebab-case ids', () => {
		const ids = services.map((service) => service.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
	});

	it('matches the DIKIDI price and duration snapshot', () => {
		const spotChecks = [
			{id: 'brow-wax', price: 10, priceFrom: false, durationMin: 10},
			{id: 'brow-lapochka-lami', price: 55, priceFrom: false, durationMin: 90},
			{id: 'brow-lami', price: 45, priceFrom: true, durationMin: 30},
			{id: 'brow-tint-shape', price: 40, priceFrom: true, durationMin: 75},
			{id: 'nails-classic', price: 35, priceFrom: true, durationMin: 60},
			{id: 'nails-combo-short', price: 50, priceFrom: true, durationMin: 120},
			{id: 'nails-extension', price: 70, priceFrom: false, durationMin: 180},
			{id: 'pedi-cover-foot', price: 60, priceFrom: false, durationMin: 90},
			{id: 'lash-brow-complex', price: 85, priceFrom: false, durationMin: 180},
			{id: 'lash-lami', price: 45, priceFrom: false, durationMin: 90},
			{id: 'haircut-men-kids', price: 25, priceFrom: true, durationMin: 60},
		] as const;

		for (const spotCheck of spotChecks) {
			const service = services.find((item) => item.id === spotCheck.id);
			expect(service, spotCheck.id).toBeDefined();
			expect(service).toMatchObject(spotCheck);
		}
	});

	it('keeps prices positive, integral and priced in BYN', () => {
		for (const service of services) {
			expect(Number.isInteger(service.price), service.id).toBe(true);
			expect(service.price, service.id).toBeGreaterThan(0);
			expect(service.durationMin, service.id).toBeGreaterThan(0);
			expect(service.durationMin % 5, service.id).toBe(0);
		}
	});

	it('marks exactly the three published hits as featured', () => {
		const featured = services
			.filter((service) => service.featured)
			.map((service) => service.id);
		expect(featured.sort()).toEqual(['brow-lapochka-lami', 'lash-lami', 'nails-combo-short']);
	});

	it('only has public DIKIDI descriptions where the source provides them', () => {
		const described = services.filter((service) => service.description);
		expect(described.map((service) => service.id).sort()).toEqual([
			'brow-happiness',
			'brow-lami',
			'brow-lami-tint',
			'brow-shaping',
			'brow-tint-shape',
		]);
		expectNoPlaceholders(collectStrings(services), 'services');
	});
});

describe('specialists', () => {
	it('lists the five public masters', () => {
		expect(specialists).toHaveLength(5);
		const ids = specialists.map((specialist) => specialist.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(specialists.map((specialist) => specialist.name)).size).toBe(5);
		expect(specialists.map((specialist) => specialist.id).sort()).toEqual([
			'ksyusha',
			'lyudmila',
			'margarita',
			'oksana',
			'olga',
		]);
	});

	it('has meaningful DIKIDI ratings, booking ids and avatars', () => {
		for (const specialist of specialists) {
			expect(specialist.role.trim().length, specialist.id).toBeGreaterThan(0);
			expect(specialist.dikidiEmployeeId, specialist.id).toMatch(/^\d+$/);
			expect(Number.isInteger(specialist.reviewCount), specialist.id).toBe(true);
			expect(specialist.reviewCount, specialist.id).toBeGreaterThanOrEqual(0);
			if (specialist.rating !== null) {
				expect(specialist.rating, specialist.id).toBeGreaterThanOrEqual(1);
				expect(specialist.rating, specialist.id).toBeLessThanOrEqual(5);
			}
			if (specialist.image !== null) {
				expect(assetExists(specialist.image), specialist.image).toBe(true);
			}
		}
	});

	it('never invents a portrait for the master without one', () => {
		const withoutPortrait = specialists.filter((specialist) => specialist.image === null);
		expect(withoutPortrait.map((specialist) => specialist.id)).toEqual(['ksyusha']);
		expect(specialists.filter((specialist) => specialist.image !== null)).toHaveLength(4);
	});
});

describe('public reviews', () => {
	it('keeps the two verbatim DIKIDI reviews', () => {
		expect(reviews).toHaveLength(2);
		const ids = reviews.map((review) => review.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(reviews.map((review) => review.author)).toEqual(['Екатерина', 'Natasha']);
		for (const review of reviews) {
			expect(review.source).toBe('dikidi');
			expect(review.text.trim().length).toBeGreaterThan(0);
			expect(review.service.trim().length).toBeGreaterThan(0);
			expect(Number.isInteger(review.rating)).toBe(true);
			expect(review.rating).toBeGreaterThanOrEqual(1);
			expect(review.rating).toBeLessThanOrEqual(5);
			expect(review.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(Number.isNaN(new Date(`${review.date}T00:00:00Z`).getTime())).toBe(false);
		}
	});
});

describe('gallery and Instagram assets', () => {
	it('curates twelve gallery works with unique ids and real permalinks', () => {
		expect(gallery).toHaveLength(12);
		const ids = gallery.map((item) => item.id);
		const images = gallery.map((item) => item.image);
		const urls = gallery.map((item) => item.instagramUrl);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(images).size).toBe(images.length);
		expect(new Set(urls).size).toBe(urls.length);
	});

	it('references gallery photos that exist under public/', () => {
		for (const item of gallery) {
			expect(assetExists(item.image), item.image).toBe(true);
			expect(item.width).toBeGreaterThan(0);
			expect(item.height).toBeGreaterThan(0);
			expect(item.tags.length).toBeGreaterThan(0);
			for (const tag of item.tags) {
				expect(['brows', 'lashes', 'nails', 'permanent', 'hair', 'studio']).toContain(tag);
			}
			expect(item.instagramUrl).toMatch(/^https:\/\/www\.instagram\.com\/p\/[\w-]+\/$/);
		}
	});

	it('curates eight Instagram posts with real permalinks and local images', () => {
		expect(instagramPosts).toHaveLength(8);
		const ids = instagramPosts.map((post) => post.id);
		const urls = instagramPosts.map((post) => post.instagramUrl);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(urls).size).toBe(urls.length);
		for (const post of instagramPosts) {
			expect(assetExists(post.image), post.image).toBe(true);
			expect(post.caption.trim().length, post.id).toBeGreaterThan(0);
			expect(post.instagramUrl).toMatch(/^https:\/\/www\.instagram\.com\/p\/[\w-]+\/$/);
			expect(Number.isInteger(post.likes)).toBe(true);
			expect(post.likes).toBeGreaterThanOrEqual(0);
		}
	});

	it('covers every gallery tag the UI filters on', () => {
		const present = new Set(gallery.flatMap((item) => item.tags));
		const expected: GalleryTag[] = ['brows', 'lashes', 'nails', 'hair', 'studio'];
		for (const tag of expected) expect(present.has(tag), tag).toBe(true);
	});
});

describe('image credits', () => {
	const credits = readFileSync(join(process.cwd(), 'docs/content/image-credits.md'), 'utf8');

	// The credits table lists repo paths (`public/images/…`); seeds use public URLs
	// (`/images/…`), so normalise both to the web path.
	const toWebPath = (creditPath: string) => creditPath.replace(/^public/, '');

	const instagramCredits = new Map<string, {url: string; likes: number}>();
	for (const match of credits.matchAll(
		/^\| `(public\/images\/[^`]+)`\s*\| (https:\/\/www\.instagram\.com\/p\/[\w-]+\/)\s*\| (\d+)\s*\|$/gm,
	)) {
		instagramCredits.set(toWebPath(match[1]), {url: match[2], likes: Number(match[3])});
	}

	const dikidiCredits = new Set<string>();
	for (const match of credits.matchAll(/^\| `(public\/images\/[^`]+)`\s*\| DIKIDI [^|]+\|$/gm)) {
		dikidiCredits.add(toWebPath(match[1]));
	}

	it('credits every gallery image with its real post and like count', () => {
		for (const item of gallery) {
			const credit = instagramCredits.get(item.image);
			expect(credit, item.image).toBeDefined();
			expect(credit?.url, item.image).toBe(item.instagramUrl);
			if (item.likes !== null) expect(credit?.likes, item.image).toBe(item.likes);
		}
	});

	it('credits every Instagram-strip image with its real post and like count', () => {
		for (const post of instagramPosts) {
			const credit = instagramCredits.get(post.image);
			expect(credit, post.image).toBeDefined();
			expect(credit?.url, post.image).toBe(post.instagramUrl);
			expect(credit?.likes, post.image).toBe(post.likes);
		}
	});

	it('credits every published specialist avatar to the DIKIDI profile', () => {
		for (const specialist of specialists) {
			if (specialist.image === null) continue;
			expect(dikidiCredits.has(specialist.image), specialist.image).toBe(true);
		}
	});

	it('lists only assets that exist under public/images', () => {
		expect(instagramCredits.size).toBeGreaterThanOrEqual(20);
		for (const asset of [...instagramCredits.keys(), ...dikidiCredits]) {
			expect(asset.startsWith('/images/'), asset).toBe(true);
			expect(assetExists(asset), asset).toBe(true);
		}
	});
});

describe.each(TARGET_LOCALES)('%s content overrides', (locale) => {
	const overrides = OVERRIDES[locale as TargetLocale];
	const typedLocale = locale as Locale;

	it('translates every service name and every published description', () => {
		const seedIds = services.map((service) => service.id).sort();
		expect(Object.keys(overrides.services).sort()).toEqual(seedIds);

		for (const service of services) {
			const translated = overrides.services[service.id];
			expect(isNonEmptyString(translated?.name), `${service.id}.name`).toBe(true);
			if (service.description) {
				expect(isNonEmptyString(translated?.description), `${service.id}.description`).toBe(
					true,
				);
			} else {
				expect(translated?.description, service.id).toBeUndefined();
			}
		}
	});

	it('resolves services without falling back to Russian', () => {
		const resolved = getServices(typedLocale);
		expect(resolved).toHaveLength(services.length);
		resolved.forEach((service, index) => {
			expect(service.name, service.id).not.toBe(services[index].name);
			if (services[index].description) {
				expect(service.description, service.id).not.toBe(services[index].description);
			}
		});
	});

	it('translates every specialist name and role', () => {
		const seedIds = specialists.map((specialist) => specialist.id).sort();
		expect(Object.keys(overrides.specialists).sort()).toEqual(seedIds);

		const expectedNames: Record<string, string> =
			locale === 'be'
				? {
						ksyusha: 'Ксюша',
						lyudmila: 'Людміла',
						margarita: 'Маргарыта',
						oksana: 'Аксана',
						olga: 'Вольга',
					}
				: {
						ksyusha: 'Ksyusha',
						lyudmila: 'Liudmila',
						margarita: 'Margarita',
						oksana: 'Oksana',
						olga: 'Olga',
					};

		for (const specialist of specialists) {
			const translated = overrides.specialists[specialist.id];
			expect(translated?.name, `${specialist.id}.name`).toBe(expectedNames[specialist.id]);
			expect(isNonEmptyString(translated?.role), `${specialist.id}.role`).toBe(true);
		}
	});

	it('resolves specialists without falling back to Russian', () => {
		const resolved = getSpecialists(typedLocale);
		resolved.forEach((specialist, index) => {
			const seed = specialists[index];
			expect(specialist.role, specialist.id).not.toBe(seed.role);
			expect(
				specialist.name !== seed.name || specialist.role !== seed.role,
				specialist.id,
			).toBe(true);
		});
	});

	it('translates both reviews faithfully', () => {
		const seedIds = reviews.map((review) => review.id).sort();
		expect(Object.keys(overrides.reviews).sort()).toEqual(seedIds);
		const expectedAuthors: Record<string, string> =
			locale === 'be'
				? {'ekaterina-2025-08': 'Кацярына', 'natasha-2025-06': 'Natasha'}
				: {'ekaterina-2025-08': 'Ekaterina', 'natasha-2025-06': 'Natasha'};
		for (const review of reviews) {
			const translated = overrides.reviews[review.id];
			expect(translated?.author, `${review.id}.author`).toBe(expectedAuthors[review.id]);
			expect(translated?.service, `${review.id}.service`).toBe(
				locale === 'be' ? 'Фарбаванне і карэкцыя броваў' : 'Brow tint and shaping',
			);
			expect(isNonEmptyString(translated?.text), `${review.id}.text`).toBe(true);
			expect(translated?.text, `${review.id}.text`).not.toBe(review.text);
		}
	});

	it('resolves reviews without falling back to Russian', () => {
		const resolved = getReviews(typedLocale);
		resolved.forEach((review, index) => {
			expect(review.text, review.id).not.toBe(reviews[index].text);
			expect(review.service, review.id).not.toBe(reviews[index].service);
			expect(review.author.trim().length, review.id).toBeGreaterThan(0);
			// "Natasha" is the reviewer's own Latin spelling and stays as-is in every locale.
			if (review.id !== 'natasha-2025-06') {
				expect(review.author, review.id).not.toBe(reviews[index].author);
			}
		});
	});

	it('translates all twelve gallery captions', () => {
		expect(Object.keys(overrides.gallery).sort()).toEqual(
			gallery.map((item) => item.id).sort(),
		);
		for (const item of gallery) {
			const translated = overrides.gallery[item.id];
			expect(isNonEmptyString(translated?.caption), `${item.id}.caption`).toBe(true);
			expect(translated?.caption, item.id).not.toBe(item.caption);
		}
		const resolved = getGallery(typedLocale);
		resolved.forEach((item, index) => {
			expect(item.caption, item.id).not.toBe(gallery[index].caption);
		});
	});

	it('translates all eight Instagram captions', () => {
		expect(Object.keys(overrides.instagram).sort()).toEqual(
			instagramPosts.map((post) => post.id).sort(),
		);
		for (const post of instagramPosts) {
			const translated = overrides.instagram[post.id];
			expect(isNonEmptyString(translated?.caption), `${post.id}.caption`).toBe(true);
			expect(translated?.caption, post.id).not.toBe(post.caption);
		}
		const resolved = getInstagramPosts(typedLocale);
		resolved.forEach((post, index) => {
			expect(post.caption, post.id).not.toBe(instagramPosts[index].caption);
		});
	});

	it('has no empty strings or placeholder copy', () => {
		const values = collectStrings(overrides);
		expect(values.length).toBeGreaterThan(0);
		expectNoPlaceholders(values, `${locale} overrides`);
	});

	it('uses the right script: no Russian-only letters in be, no Cyrillic in en', () => {
		const values = collectStrings(overrides).map(stripBrand);
		if (locale === 'be') {
			for (const value of values) {
				expect(value, `Russian letter in be copy: ${value}`).not.toMatch(
					RUSSIAN_ONLY_LETTERS,
				);
			}
		} else {
			for (const value of values) {
				expect(value, `Cyrillic in en copy: ${value}`).not.toMatch(CYRILLIC);
			}
		}
	});
});
