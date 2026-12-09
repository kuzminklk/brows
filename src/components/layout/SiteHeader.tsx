import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {salon} from '@/content';
import {Wordmark} from '@/components/ui';
import {LocaleSwitcher} from './LocaleSwitcher';
import {MobileMenu} from './MobileMenu';
import {SiteNav} from './SiteNav';
import styles from './SiteHeader.module.css';

export type SiteHeaderProps = {
	locale: Locale;
};

/**
 * Sticky site header: wordmark (links to the hero `#top`), chapter navigation,
 * language switcher and the primary DIKIDI booking action. On narrow screens the
 * nav and CTA collapse into the keyboard-operable `MobileMenu`; the sticky pill
 * below covers booking on mobile.
 */
export async function SiteHeader({locale}: SiteHeaderProps) {
	const t = await getTranslations({locale, namespace: 'nav'});
	const tA11y = await getTranslations({locale, namespace: 'a11y'});

	return (
		<header className={`on-ink ${styles.header}`}>
			<div className={`container ${styles.inner}`}>
				<Link
					className={styles.wordmark}
					href={{pathname: '/', hash: 'top'}}
					locale={locale}
				>
					<Wordmark mark />
				</Link>

				<nav className={styles.desktopNav} aria-label={tA11y('nav')}>
					<SiteNav locale={locale} variant="header" />
				</nav>

				<div className={styles.actions}>
					<LocaleSwitcher variant="header" className={styles.locale} />

					<a
						className={`btn btn-pink ${styles.cta}`}
						href={salon.dikidiUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t('book')}
						<span className="sr-only">{tA11y('external')}</span>
					</a>

					<MobileMenu />
				</div>
			</div>
		</header>
	);
}
