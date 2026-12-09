import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Link} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {salon} from '@/content';
import {externalLinkAttributes} from '@/lib/nav';
import {pageMetadata} from '@/lib/seo';
import styles from './privacy.module.css';

type PrivacyPageProps = {
	params: Promise<{locale: string}>;
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: PrivacyPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'privacy'});

	return pageMetadata({
		locale,
		title: t('title'),
		description: t('intro'),
		path: '/privacy',
		ogAlt: t('title'),
	});
}

/**
 * Localized privacy page. The studio site stores nothing and has no forms, so
 * this is a static editorial statement — one h1, six sections, a direct-contact
 * aside and the way back home. All copy comes from the `privacy.*` messages.
 */
export default async function PrivacyPage({params}: PrivacyPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;

	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'privacy'});
	const tA11y = await getTranslations({locale, namespace: 'a11y'});

	const sections = [
		{id: 'collection', title: t('s1Title'), text: t('s1Text')},
		{id: 'cookies', title: t('s2Title'), text: t('s2Text')},
		{id: 'external-links', title: t('s3Title'), text: t('s3Text')},
		{id: 'server-logs', title: t('s4Title'), text: t('s4Text')},
		{id: 'rights', title: t('s5Title'), text: t('s5Text')},
		{id: 'changes', title: t('s6Title'), text: t('s6Text')},
	];

	return (
		<main id="main" className={`on-ink ${styles.page}`}>
			<div className={`container ${styles.layout}`}>
				<header className={styles.head}>
					<p className="label">{t('updated')}</p>
					<h1 className={styles.title}>{t('title')}</h1>
					<p className={styles.intro}>{t('intro')}</p>
				</header>

				<div className={styles.body}>
					<div className={styles.sections}>
						{sections.map((section) => (
							<section
								key={section.id}
								className={styles.section}
								aria-labelledby={`privacy-${section.id}`}
							>
								<h2 id={`privacy-${section.id}`} className={styles.sectionTitle}>
									{section.title}
								</h2>
								<p className={styles.sectionText}>{section.text}</p>
							</section>
						))}
					</div>

					<aside className={styles.aside} aria-label={t('contact')}>
						<p className="label">{t('contact')}</p>
						<a className={styles.contactLink} href={`tel:${salon.phoneHref}`}>
							{salon.phoneDisplay}
						</a>
						<a
							className={styles.contactLink}
							href={salon.instagramUrl}
							{...externalLinkAttributes}
						>
							{salon.instagramHandle}
							<span className="sr-only">{tA11y('external')}</span>
						</a>
						<Link className="btn btn-ghost" href="/">
							{t('backHome')}
						</Link>
					</aside>
				</div>
			</div>
		</main>
	);
}
