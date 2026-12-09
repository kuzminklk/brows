import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {hasLocale} from 'next-intl';
import {Booking} from '@/components/sections/Booking/Booking';
import {Gallery} from '@/components/sections/Gallery/Gallery';
import {Hero} from '@/components/sections/Hero/Hero';
import {InstagramFeed} from '@/components/sections/InstagramFeed/InstagramFeed';
import {Manifesto} from '@/components/sections/Manifesto/Manifesto';
import {Marquee} from '@/components/sections/Marquee/Marquee';
import {Reviews} from '@/components/sections/Reviews/Reviews';
import {Services} from '@/components/sections/Services/Services';
import {Team} from '@/components/sections/Team/Team';
import {About} from '@/components/sections/About/About';
import {routing, type Locale} from '@/i18n/routing';
import {beautySalonJsonLd, serializeJsonLd} from '@/lib/jsonld';

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

/**
 * The one-page experience: ten editorial chapters in a fixed order, each a
 * self-contained server section that reads its own copy and content.
 */
export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;

	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'meta'});

	return (
		<>
			<main id="main">
				<Hero />
				<Marquee />
				<Manifesto />
				<About />
				<Services />
				<Team />
				<Gallery />
				<Reviews />
				<InstagramFeed />
				<Booking />
			</main>

			{/* Localized LocalBusiness/BeautySalon structured data; facts from src/content. */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: serializeJsonLd(beautySalonJsonLd(locale, t('description'))),
				}}
			/>
		</>
	);
}
