import {getTranslations} from 'next-intl/server';
import {salon} from '@/content';
import type {Locale} from '@/i18n/routing';
import styles from './StickyBookPill.module.css';

export type StickyBookPillProps = {
	locale: Locale;
};

/**
 * Compact mobile-only booking bar pinned above the safe area. It duplicates the
 * header CTA for thumbs, points at the public DIKIDI profile (external) and is
 * hidden from the desktop breakpoint up, where the header CTA is visible.
 */
export async function StickyBookPill({locale}: StickyBookPillProps) {
	const t = await getTranslations({locale, namespace: 'common'});
	const tA11y = await getTranslations({locale, namespace: 'a11y'});

	return (
		<div className={styles.pill}>
			<a
				className={styles.book}
				href={salon.dikidiUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				{t('bookOnline')}
				<span className="sr-only">{tA11y('external')}</span>
			</a>
			<a className={styles.call} href={`tel:${salon.phoneHref}`}>
				{t('call')}
			</a>
		</div>
	);
}
