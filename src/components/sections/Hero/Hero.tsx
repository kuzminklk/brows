import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {salon} from '@/content';
import styles from './Hero.module.css';

/** Opening chapter: an oversized full-width display line, a narrow text rail, a
 * rating badge and an asymmetric black-and-white collage with one pink duotone tile. */
export async function Hero() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'hero'});

	return (
		<section id="top" className={`on-ink ${styles.hero}`} aria-labelledby="hero-title">
			<div className={styles.inner}>
				<div className={styles.head}>
					<p className={`label ${styles.eyebrow}`}>{t('eyebrow')}</p>
					<h1 id="hero-title" className={styles.title}>
						<span className={styles.titleTop}>{t('titleTop')}</span>
						<span className={`accent ${styles.titleAccent}`}>{t('titleAccent')}</span>
					</h1>
					<p className={styles.subline}>{t('titleBottom')}</p>
				</div>

				<div className={styles.rest}>
					<p className={styles.lead}>{t('lead')}</p>

					<div className={styles.actions}>
						<a
							className="btn btn-pink"
							href={salon.dikidiUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('ctaPrimary')}
							<span aria-hidden="true">↗</span>
						</a>
						<a className="btn btn-ghost" href="#services">
							{t('ctaSecondary')}
						</a>
					</div>

					<div className={styles.footer}>
						<dl className={styles.facts}>
							<div className={styles.fact}>
								<dt className="label">{t('hoursLabel')}</dt>
								<dd className={styles.factValue}>{t('hoursValue')}</dd>
							</div>
							<div className={styles.fact}>
								<dt className="label">{t('addressLabel')}</dt>
								<dd className={styles.factValue}>{t('addressValue')}</dd>
							</div>
						</dl>

						<a
							className={styles.rating}
							href={salon.dikidiUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							<span className={styles.ratingValue}>{t('ratingValue')}</span>
							<span className={styles.ratingStars} aria-hidden="true">
								★★★★★
							</span>
							<span className={styles.ratingLabel}>{t('ratingLabel')}</span>
						</a>
					</div>
				</div>

				<div className={styles.collage}>
					<figure className={`${styles.tile} ${styles.tilePortrait}`}>
						<Image
							src="/images/hero/hero-portrait.jpg"
							alt=""
							fill
							priority
							sizes="(max-width: 1023px) 100vw, 46vw"
							className={`${styles.photo} photo-bw`}
						/>
					</figure>
					<figure className={`${styles.tile} ${styles.tileLash}`}>
						<Image
							src="/images/hero/hero-lash.jpg"
							alt=""
							fill
							sizes="(max-width: 1023px) 33vw, 18vw"
							className={`${styles.photo} photo-bw`}
						/>
					</figure>
					<figure className={`${styles.tile} ${styles.tileBrow}`}>
						<Image
							src="/images/hero/hero-brow.jpg"
							alt=""
							fill
							sizes="(max-width: 1023px) 33vw, 16vw"
							className={`${styles.photo} photo-bw`}
						/>
					</figure>
					<figure className={`${styles.tile} ${styles.tileNails} duotone-pink`}>
						<Image
							src="/images/hero/hero-nails.jpg"
							alt=""
							fill
							sizes="(max-width: 1023px) 33vw, 13vw"
							className={styles.photo}
						/>
					</figure>
				</div>

				<a className={`link-arrow ${styles.scroll}`} href="#manifesto">
					{t('scroll')}
				</a>
			</div>
		</section>
	);
}
