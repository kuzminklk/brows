import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Reveal, SectionHeading} from '@/components/ui';
import {getSpecialistBookingUrl, getSpecialists} from '@/content';
import styles from './Team.module.css';

/** Chapter 04: five masters. Four real DIKIDI avatars, one typographic initial tile
 * for the master without a portrait — never a stock face. */
export async function Team() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'team'});
	const specialists = getSpecialists(locale);
	const bookingBase = getSpecialistBookingUrl();
	const ratingFormat = new Intl.NumberFormat(locale, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1,
	});

	return (
		<section id="team" className="section on-paper" aria-labelledby="team-title">
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="team-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					lead={t('lead')}
					className={styles.heading}
				/>

				<ul className={styles.grid}>
					{specialists.map((specialist, index) => (
						<Reveal
							as="li"
							key={specialist.id}
							className={styles.card}
							delay={index * 70}
						>
							<div className={styles.portrait}>
								{specialist.image ? (
									<Image
										src={specialist.image}
										alt={t('avatarAlt', {
											name: specialist.name,
											role: specialist.role,
										})}
										fill
										sizes="(max-width: 479px) 50vw, (max-width: 1023px) 33vw, 18vw"
										className={`${styles.photo} photo-bw`}
									/>
								) : (
									<div className={styles.initialTile} aria-hidden="true">
										<span className={styles.initial}>
											{specialist.name.charAt(0)}
										</span>
									</div>
								)}
								<span className={styles.cardIndex} aria-hidden="true">
									{String(index + 1).padStart(2, '0')}
								</span>
							</div>

							<h3 className={styles.name}>{specialist.name}</h3>
							<p className={styles.role}>{specialist.role}</p>

							<p className={styles.proof}>
								{specialist.rating !== null ? (
									<>
										<span className={styles.stars} aria-hidden="true">
											★★★★★
										</span>
										<span>
											{ratingFormat.format(specialist.rating)} ·{' '}
											{t('reviews', {count: specialist.reviewCount})}
										</span>
									</>
								) : (
									<span>{t('noRating')}</span>
								)}
							</p>

							<a
								className={`link-arrow ${styles.book}`}
								href={`${bookingBase}?m=${specialist.dikidiEmployeeId}`}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('book')}
							</a>
						</Reveal>
					))}
				</ul>
			</div>
		</section>
	);
}
