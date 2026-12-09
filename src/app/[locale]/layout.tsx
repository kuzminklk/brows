import type {Metadata, Viewport} from 'next';
import {Cormorant_Garamond, Inter_Tight, Manrope} from 'next/font/google';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {SiteFooter, SiteHeader, StickyBookPill} from '@/components/layout';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import {site} from '@/lib/site';
import {brandName} from '@/lib/seo';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

const interTight = Inter_Tight({
	subsets: ['latin', 'cyrillic'],
	weight: ['500', '700', '800'],
	variable: '--font-display',
	display: 'swap',
});

const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-body',
	display: 'swap',
});

const cormorant = Cormorant_Garamond({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500'],
	style: ['normal', 'italic'],
	variable: '--font-accent',
	display: 'swap',
});

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#0a0a0b',
	colorScheme: 'dark',
};

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});
	const brand = brandName(locale);

	return {
		...pageMetadata({
			locale,
			title: t('title'),
			description: t('description'),
			ogAlt: t('ogAlt'),
		}),
		/* Child pages get their own localized title through this template. */
		title: {default: t('title'), template: `%s — ${brand}`},
		applicationName: brand,
		formatDetection: {telephone: false, address: false, email: false},
		appleWebApp: {
			capable: true,
			title: brand,
			statusBarStyle: 'black-translucent',
		},
		icons: {
			icon: [
				{url: '/brand/favicon.svg', type: 'image/svg+xml'},
				{url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png'},
				{url: '/brand/icon-512.png', sizes: '512x512', type: 'image/png'},
			],
			apple: [{url: '/brand/apple-icon.png', sizes: '180x180', type: 'image/png'}],
		},
	};
}

/**
 * Root layout for all three locales: fonts, global styles, intl provider and the
 * persistent site shell (header, footer, mobile booking pill). The home page
 * composes the chapter sections inside `<main id="main">`.
 */
export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;

	setRequestLocale(locale);
	const messages = await getMessages({locale});
	const t = await getTranslations({locale, namespace: 'a11y'});

	return (
		<html
			lang={locale}
			className={`${interTight.variable} ${manrope.variable} ${cormorant.variable}`}
		>
			<body>
				<a className="skip-link" href="#main">
					{t('skip')}
				</a>
				<NextIntlClientProvider messages={messages} locale={locale}>
					<SiteHeader locale={locale} />
					{children}
					<SiteFooter locale={locale} />
					<StickyBookPill locale={locale} />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
