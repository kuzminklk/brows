import type {MetadataRoute} from 'next';
import {site} from '@/lib/site';

/** `robots.txt`: the whole public site is indexable; the sitemap lists every locale. */
export default function robots(): MetadataRoute.Robots {
	return {
		rules: [{userAgent: '*', allow: '/'}],
		sitemap: `${site.url}/sitemap.xml`,
		host: site.url,
	};
}
