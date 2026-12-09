import {getLocale, getTranslations} from 'next-intl/server';
import {Reveal, SectionHeading} from '@/components/ui';
import {getReviews, salon} from '@/content';
import {formatReviewDate} from '@/lib/format';
import styles from './Reviews.module.css';

/** Chapter 06: the public DIKIDI rating plus the two real reviews, verbatim. */
export async function Reviews() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'reviews'});
	const reviews = getReviews(locale);
	const rating = new Intl.NumberFormat(locale, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1,
	}).format(salon.rating);

	return (
		<section id="reviews" className="section on-paper" aria-labelledby="reviews-title">
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="reviews-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					lead={t('lead')}
					className={styles.heading}
				/>

				<div className={styles.summary}>
					<p className={styles.summaryValue}>{rating}</p>
					<div className={styles.summaryBody}>
						<p className={styles.summaryStars} aria-hidden="true">
							★★★★★
						</p>
						<p className={styles.summaryMeta}>
							{t('ratingLabel')} · {salon.ratingCount} {t('ratingsLabel')} ·{' '}
							{t('source')}
						</p>
					</div>
					<a
						className={`btn btn-ghost ${styles.summaryCta}`}
						href={salon.dikidiUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t('cta')}
						<span aria-hidden="true">↗</span>
					</a>
				</div>

				<ul className={styles.list}>
					{reviews.map((review, index) => (
						<Reveal
							as="li"
							key={review.id}
							className={styles.review}
							delay={index * 90}
						>
							<figure className={styles.figure}>
								<span className={styles.quoteMark} aria-hidden="true">
									«
								</span>
								<blockquote className={styles.quote}>{review.text}</blockquote>
								<figcaption className={styles.caption}>
									<p className={styles.captionRating}>
										<span className={styles.stars} aria-hidden="true">
											{'★'.repeat(review.rating)}
											{'☆'.repeat(Math.max(0, 5 - review.rating))}
										</span>
										<span className="sr-only">
											{t('ratingLabel')}: {review.rating} / 5
										</span>
									</p>
									<p className={styles.author}>{review.author}</p>
									<p className={styles.service}>{review.service}</p>
									<p className={styles.date}>
										<span className="sr-only">
											{t('reviewedOn', {
												date: formatReviewDate(review.date, locale),
											})}
										</span>
										<time dateTime={review.date} aria-hidden="true">
											{formatReviewDate(review.date, locale)}
										</time>
									</p>
								</figcaption>
							</figure>
						</Reveal>
					))}
				</ul>
			</div>
		</section>
	);
}
