import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {navAnchors} from '@/lib/nav';
import {cx} from '@/components/ui';
import styles from './SiteNav.module.css';

export type SiteNavProps = {
	locale: Locale;
	variant: 'header' | 'footer';
	className?: string;
};

/**
 * Anchor navigation to the chapters of the one-page home experience.
 *
 * Uses `next-intl` `Link` so the anchors also work from the privacy page: the
 * router navigates home first and then scrolls to the hash target (the sticky
 * header offset comes from `scroll-padding-top` in `base.css`).
 */
export async function SiteNav({locale, variant, className}: SiteNavProps) {
	const t = await getTranslations({locale, namespace: 'nav'});

	return (
		<ul className={cx(styles.list, styles[variant], className)}>
			{navAnchors.map((anchor) => (
				<li key={anchor} className={styles.item}>
					<Link
						className={styles.link}
						href={{pathname: '/', hash: anchor}}
						locale={locale}
					>
						{t(anchor)}
					</Link>
				</li>
			))}
		</ul>
	);
}
