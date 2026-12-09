import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {SectionHeading} from '@/components/ui';
import {salon} from '@/content';
import styles from './Booking.module.css';

/** Chapter 08: the conversion chapter — booking, phone, Instagram and route actions
 * on an ink surface, with the studio address and schedule as an editorial fact list. */
export async function Booking() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'booking'});

	return (
		<section
			id="contacts"
			className={`section on-ink ${styles.booking}`}
			aria-labelledby="booking-title"
		>
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="booking-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					lead={t('lead')}
					className={styles.heading}
				/>

				<div className={styles.layout}>
					<div className={styles.copy}>
						<dl className={styles.facts}>
							<div className={styles.fact}>
								<dt>{t('addressLabel')}</dt>
								<dd>
									<address className={styles.address}>
										{t('addressValue')}
									</address>
								</dd>
							</div>
							<div className={styles.fact}>
								<dt>{t('phoneLabel')}</dt>
								<dd>
									<a className={styles.factLink} href={`tel:${salon.phoneHref}`}>
										{salon.phoneDisplay}
									</a>
								</dd>
							</div>
							<div className={styles.fact}>
								<dt>{t('hoursLabel')}</dt>
								<dd>{t('hoursValue')}</dd>
							</div>
							<div className={styles.fact}>
								<dt>{t('instagramLabel')}</dt>
								<dd>
									<a
										className={styles.factLink}
										href={salon.instagramUrl}
										target="_blank"
										rel="noopener noreferrer"
									>
										{t('instagramValue')}
									</a>
								</dd>
							</div>
							<div className={styles.fact}>
								<dt>{t('bookingLabel')}</dt>
								<dd>
									<a
										className={styles.factLink}
										href={salon.dikidiUrl}
										target="_blank"
										rel="noopener noreferrer"
									>
										{t('bookingValue')}
									</a>
								</dd>
							</div>
						</dl>
					</div>

					<figure className={styles.figure}>
						<Image
							src="/images/studio/studio-neon.jpg"
							alt=""
							fill
							sizes="(max-width: 767px) 100vw, 34vw"
							className={`${styles.photo} photo-bw`}
						/>
					</figure>
				</div>

				<div className={styles.actions}>
					<a
						className={`btn btn-pink ${styles.primary}`}
						href={salon.dikidiUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t('ctaBook')}
						<span aria-hidden="true">↗</span>
					</a>
					<a className="btn btn-ghost" href={`tel:${salon.phoneHref}`}>
						{t('ctaCall')}
					</a>
					<a
						className="btn btn-ghost"
						href={salon.instagramUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t('ctaInstagram')}
					</a>
					<a
						className="btn btn-ghost"
						href={salon.mapUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t('ctaMap')}
						<span aria-hidden="true">↗</span>
					</a>
				</div>

				<p className={styles.note}>{t('note')}</p>
			</div>
		</section>
	);
}
