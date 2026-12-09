'use client';

import {useEffect, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {localeNames, routing, type Locale} from '@/i18n/routing';
import {cx} from '@/components/ui';
import styles from './LocaleSwitcher.module.css';

export type LocaleSwitcherProps = {
	variant: 'header' | 'footer' | 'menu';
	className?: string;
};

/**
 * Language links that keep the visitor on the same route.
 *
 * The current route comes from next-intl's `usePathname` (without the locale
 * prefix) and the anchor is remembered from `window.location.hash`, so a visitor
 * reading `#services` switches language and lands on the same chapter.
 */
export function LocaleSwitcher({variant, className}: LocaleSwitcherProps) {
	const activeLocale = useLocale() as Locale;
	const pathname = usePathname();
	const t = useTranslations('a11y');
	const [hash, setHash] = useState('');

	useEffect(() => {
		const syncHash = () => setHash(window.location.hash);
		syncHash();
		window.addEventListener('hashchange', syncHash);
		return () => window.removeEventListener('hashchange', syncHash);
	}, []);

	return (
		<nav className={cx(styles.base, styles[variant], className)} aria-label={t('language')}>
			<ul className={styles.list}>
				{routing.locales.map((locale) => {
					const active = locale === activeLocale;
					const language = localeNames[locale].native;

					return (
						<li key={locale} className={styles.item}>
							<Link
								className={cx(styles.link, active && styles.active)}
								href={{pathname, hash: hash ? hash.slice(1) : undefined}}
								locale={locale}
								hrefLang={locale}
								lang={locale}
								aria-current={active ? 'true' : undefined}
								aria-label={active ? undefined : t('langSwitchTo', {language})}
							>
								{localeNames[locale].short}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
