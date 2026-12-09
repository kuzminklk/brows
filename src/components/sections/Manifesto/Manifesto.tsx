import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Reveal, SectionHeading} from '@/components/ui';
import styles from './Manifesto.module.css';

/** Chapter 01: the only full hot-pink chapter. Black type on pink, one hard-cropped
 * black-and-white photograph and the studio address as a badge. */
export async function Manifesto() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'manifesto'});

	return (
		<section
			id="manifesto"
			className={`section on-pink ${styles.manifesto}`}
			aria-labelledby="manifesto-title"
		>
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="manifesto-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					className={styles.heading}
				/>

				<Reveal as="div" className={styles.body}>
					<figure className={styles.figure}>
						<Image
							src="/images/studio/pink-heart-hands.jpg"
							alt=""
							fill
							sizes="(max-width: 1023px) 100vw, 32vw"
							className={`${styles.photo} photo-bw`}
						/>
						<figcaption className={styles.badge}>{t('badge')}</figcaption>
					</figure>

					<div className={styles.text}>
						<p className={styles.lead}>{t('lead')}</p>
						<p className={styles.paragraph}>{t('p1')}</p>
						<p className={styles.paragraph}>{t('p2')}</p>
						<p className={styles.signature}>{t('signature')}</p>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
