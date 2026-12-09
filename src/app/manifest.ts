import type {MetadataRoute} from 'next';
import messages from '../../messages/ru.json';
import {site} from '@/lib/site';

/**
 * Web app manifest served at `/manifest.webmanifest`.
 *
 * The manifest is language-independent by design — the locale arrives through
 * `start_url` for Russian (default) and the browser/installed-app shell uses the
 * Russian catalogue copy. Icons are the designer's brand files in `public/brand/`.
 */
export default function manifest(): MetadataRoute.Manifest {
	return {
		name: site.name,
		short_name: site.nameLatin,
		description: messages.meta.description,
		lang: 'ru',
		dir: 'ltr',
		start_url: '/ru',
		scope: '/',
		display: 'standalone',
		orientation: 'portrait',
		background_color: '#0a0a0b',
		theme_color: '#f92385',
		categories: ['beauty', 'lifestyle', 'shopping'],
		icons: [
			{
				src: '/brand/icon-192.png',
				sizes: '192x192',
				type: 'image/png',
				purpose: 'any',
			},
			{
				src: '/brand/icon-512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'any',
			},
			{
				src: '/brand/favicon.svg',
				sizes: 'any',
				type: 'image/svg+xml',
				purpose: 'any',
			},
		],
	};
}
