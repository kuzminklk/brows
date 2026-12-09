/** Global, language-independent site constants used by metadata, JSON-LD and links. */
export const site = {
	name: 'Ох Брови',
	nameLatin: 'Oh Brovi',
	/** Production canonical origin. Overridden by NEXT_PUBLIC_SITE_URL on Vercel. */
	url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://oh-brovi.vercel.app',
	ogImage: '/og/og-ru.jpg',
	ogImageWidth: 1200,
	ogImageHeight: 630,
	defaultLocale: 'ru',
	locales: ['ru', 'be', 'en'] as const,
} as const;
