import type {MetadataRoute} from 'next';
import {routing} from '@/i18n/routing';
import {absoluteLanguageAlternates, localizedUrl} from '@/lib/seo';

/** Public content snapshot date (matches docs/content/sources.md). */
const LAST_MODIFIED = new Date('2026-12-10T00:00:00.000Z');

type SitemapRoute = {
	/** Route suffix after the locale; empty string for the home page. */
	path: string;
	changeFrequency: 'monthly' | 'yearly';
	priority: number;
};

const routes: SitemapRoute[] = [
	{path: '', changeFrequency: 'monthly', priority: 1},
	{path: '/privacy', changeFrequency: 'yearly', priority: 0.3},
];

/**
 * `sitemap.xml` for all three locales plus the privacy page. Every URL lists the
 * same `hreflang` alternates (including `x-default`) as the page metadata.
 */
export default function sitemap(): MetadataRoute.Sitemap {
	return routes.flatMap((route) =>
		routing.locales.map((locale) => ({
			url: localizedUrl(locale, route.path),
			lastModified: LAST_MODIFIED,
			changeFrequency: route.changeFrequency,
			priority: route.priority,
			alternates: {languages: absoluteLanguageAlternates(route.path)},
		})),
	);
}
