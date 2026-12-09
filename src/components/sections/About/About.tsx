import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Reveal, SectionHeading} from '@/components/ui';
import {getServices, getSpecialists, salon} from '@/content';
import styles from './About.module.css';

/** Chapter 02: the studio on a warm paper surface — statement, three oversized
 * facts and a pair of hard-cropped interior photographs. */
export async function About() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'about'});
	const mastersCount = getSpecialists(locale).length;
	const servicesCount = getServices(locale).length;
	const rating = new Intl.NumberFormat(locale, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1,
	}).format(salon.rating);

	const facts = [
		{id: 'masters', value: String(mastersCount), label: t('factMasters')},
		{id: 'services', value: String(servicesCount), label: t('factServices')},
		{id: 'rating', value: rating, label: t('factRating')},
	];

	return (
		<section id="about" className="section on-paper" aria-labelledby="about-title">
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="about-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					lead={t('lead')}
					className={styles.heading}
				/>

				<Reveal as="div" className={styles.layout}>
					<figure className={styles.mainFigure}>
						<div className={styles.mainImage}>
							<Image
								src="/images/studio/studio-pink-table.jpg"
								alt={t('imageCaption')}
								fill
								sizes="(max-width: 1023px) 100vw, 40vw"
								className={`${styles.photo} photo-bw`}
							/>
						</div>
						<figcaption className={`label ${styles.caption}`}>
							{t('imageCaption')}
						</figcaption>
					</figure>

					<div className={styles.text}>
						<p className={styles.paragraph}>{t('p1')}</p>
						<p className={styles.paragraph}>{t('p2')}</p>

						<dl className={styles.facts}>
							{facts.map((fact) => (
								<div className={styles.fact} key={fact.id}>
									<dt className={styles.factLabel}>{fact.label}</dt>
									<dd className={styles.factValue}>{fact.value}</dd>
								</div>
							))}
						</dl>
					</div>

					<figure className={styles.secondaryFigure}>
						<Image
							src="/images/studio/studio-mirror.jpg"
							alt=""
							fill
							sizes="(max-width: 1023px) 60vw, 16vw"
							className={`${styles.photo} photo-bw`}
						/>
					</figure>
				</Reveal>
			</div>
		</section>
	);
}
