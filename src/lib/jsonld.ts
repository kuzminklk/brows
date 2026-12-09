import {salon} from '@/content';
import type {Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import {localizedUrl} from '@/lib/seo';

/** A JSON-LD node is a plain object tree; `@context`/`@type` drive schema.org. */
export type JsonLdObject = Record<string, unknown>;

const openingDays = [
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
	'Sunday',
] as const;

/**
 * `BeautySalon` structured data for the home page.
 *
 * Every fact comes from `src/content/salon.ts` (the public DIKIDI profile and the
 * studio's own Instagram) — never invent ratings, hours or review counts here.
 * `description` is the localized `meta.description` copy.
 */
export function beautySalonJsonLd(locale: Locale, description: string): JsonLdObject {
	return {
		'@context': 'https://schema.org',
		'@type': 'BeautySalon',
		'@id': `${site.url}/#beauty-salon`,
		name: salon.name,
		alternateName: salon.nameLatin,
		url: localizedUrl(locale),
		description,
		image: `${site.url}/images/studio/studio-pink-table.jpg`,
		telephone: salon.phoneHref,
		priceRange: 'BYN',
		currenciesAccepted: 'BYN',
		address: {
			'@type': 'PostalAddress',
			streetAddress: salon.addressLine,
			addressLocality: salon.city,
			addressCountry: 'BY',
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: salon.geo.lat,
			longitude: salon.geo.lng,
		},
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: openingDays,
				opens: '10:00',
				closes: '21:00',
			},
		],
		aggregateRating: {
			'@type': 'AggregateRating',
			ratingValue: salon.rating.toFixed(1),
			bestRating: 5,
			worstRating: 1,
			ratingCount: salon.ratingCount,
		},
		sameAs: [salon.instagramUrl, salon.dikidiUrl],
		hasMap: salon.mapUrl,
		areaServed: salon.city,
	};
}

/** Serialize JSON-LD for a `<script>` tag without allowing `</script>` breakouts. */
export function serializeJsonLd(value: unknown): string {
	return JSON.stringify(value).replace(/</g, '\\u003c');
}
