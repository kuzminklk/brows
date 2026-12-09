import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {salon} from '@/content';
import {externalLinkAttributes} from '@/lib/nav';
import {Wordmark} from '@/components/ui';
import {LocaleSwitcher} from './LocaleSwitcher';
import {SiteNav} from './SiteNav';
import styles from './SiteFooter.module.css';

export type SiteFooterProps = {
	locale: Locale;
};

type ContactItem = {
	label: string;
	value: string;
	href?: string;
	/** Opens a third-party service in a new tab. Phone links stay in the tab. */
	external?: boolean;
};

const CREDIT_URL = 'https://digital-belarus.vercel.app';

/**
 * Closing chapter: brand + tagline, chapter navigation, the public contact facts
 * (all from `src/content/salon.ts` + localized message copy), language links,
 * the privacy page, the current-year copyright and the Digital Belarus credit.
 */
export async function SiteFooter({locale}: SiteFooterProps) {
	const t = await getTranslations({locale, namespace: 'footer'});
	const tBooking = await getTranslations({locale, namespace: 'booking'});
	const tCommon = await getTranslations({locale, namespace: 'common'});
	const tA11y = await getTranslations({locale, namespace: 'a11y'});
	const year = new Date().getFullYear();

	const externalHint = <span className="sr-only">{tA11y('external')}</span>;

	const contacts: ContactItem[] = [
		{
			label: tBooking('addressLabel'),
			value: tBooking('addressValue'),
			href: salon.mapUrl,
			external: true,
		},
		{
			label: tBooking('phoneLabel'),
			value: salon.phoneDisplay,
			href: `tel:${salon.phoneHref}`,
		},
		{
			label: tBooking('hoursLabel'),
			value: tBooking('hoursValue'),
		},
		{
			label: tBooking('instagramLabel'),
			value: salon.instagramHandle,
			href: salon.instagramUrl,
			external: true,
		},
		{
			label: tBooking('bookingLabel'),
			value: tBooking('bookingValue'),
			href: salon.dikidiUrl,
			external: true,
		},
	];

	return (
		<footer className={`on-ink ${styles.footer}`}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.brand}>
					<Link
						className={styles.wordmark}
						href={{pathname: '/', hash: 'top'}}
						locale={locale}
					>
						<Wordmark mark />
					</Link>
					<p className={styles.tagline}>{t('tagline')}</p>
					<p className={styles.sourceNote}>{t('sourceNote')}</p>
				</div>

				<nav className={styles.navCol} aria-label={tA11y('footerNav')}>
					<p className="label">{t('navTitle')}</p>
					<SiteNav locale={locale} variant="footer" />
				</nav>

				<div className={styles.contactCol}>
					<p className="label">{t('contactTitle')}</p>
					<dl className={styles.contacts}>
						{contacts.map((item) => (
							<div key={item.label} className={styles.contact}>
								<dt className={styles.contactLabel}>{item.label}</dt>
								<dd className={styles.contactValue}>
									{item.href ? (
										<a
											className={styles.contactLink}
											href={item.href}
											{...(item.external ? externalLinkAttributes : {})}
										>
											{item.value}
											{item.external ? externalHint : null}
										</a>
									) : (
										item.value
									)}
								</dd>
							</div>
						))}
					</dl>
				</div>

				<div className={styles.followCol}>
					<p className="label">{t('followTitle')}</p>
					<ul className={styles.followList}>
						<li>
							<a
								className="link-arrow"
								href={salon.instagramUrl}
								{...externalLinkAttributes}
							>
								{tCommon('instagram')}
								{externalHint}
							</a>
						</li>
						<li>
							<a
								className="link-arrow"
								href={salon.dikidiUrl}
								{...externalLinkAttributes}
							>
								{tBooking('bookingValue')}
								{externalHint}
							</a>
						</li>
						<li>
							<a
								className="link-arrow"
								href={salon.mapUrl}
								{...externalLinkAttributes}
							>
								{tCommon('directions')}
								{externalHint}
							</a>
						</li>
					</ul>
				</div>
			</div>

			<div className={`container ${styles.bottom}`}>
				<p className={styles.rights}>{t('rights', {year})}</p>

				<div className={styles.bottomLinks}>
					<Link className={styles.bottomLink} href="/privacy">
						{t('privacy')}
					</Link>
					<LocaleSwitcher variant="footer" />
				</div>

				<p className={styles.credit}>
					{t('credit')}{' '}
					<a className={styles.creditLink} href={CREDIT_URL} {...externalLinkAttributes}>
						{t('creditLink')}
						{externalHint}
					</a>
				</p>
			</div>
		</footer>
	);
}
