'use client';

import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import styles from './NotFoundContent.module.css';

/**
 * Localized 404 body.
 *
 * Deliberately a client component: the `not-found` boundary receives no route
 * params, so the current locale and messages come from the `NextIntlClientProvider`
 * mounted by `src/app/[locale]/layout.tsx` instead of a server request lookup.
 */
export function NotFoundContent() {
	const t = useTranslations('notFound');

	return (
		<main id="main" className={`on-ink ${styles.page}`}>
			<div className={`container ${styles.inner}`}>
				<p className="label">{t('eyebrow')}</p>

				<h1 className={styles.title}>
					<span className={styles.titleTop}>{t('titleTop')}</span>{' '}
					<span className={`accent ${styles.titleAccent}`}>{t('titleAccent')}</span>
				</h1>

				<p className={styles.text}>{t('text')}</p>

				<div className={styles.actions}>
					<Link className="btn btn-pink" href="/">
						{t('cta')}
					</Link>
				</div>
			</div>
		</main>
	);
}
