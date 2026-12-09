import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Reveal, SectionHeading} from '@/components/ui';
import {getInstagramPosts, salon} from '@/content';
import styles from './InstagramFeed.module.css';

/** Chapter 07: eight curated Instagram posts, the real follower/post counters and
 * the studio handle — every tile keeps its genuine permalink and like count. */
export async function InstagramFeed() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'instagram'});
	const posts = getInstagramPosts(locale);
	const number = new Intl.NumberFormat(locale);

	return (
		<section
			id="instagram"
			className={`section on-blush ${styles.instagram}`}
			aria-labelledby="instagram-title"
		>
			<div className="container">
				<div className={styles.top}>
					<SectionHeading
						eyebrow={t('eyebrow')}
						id="instagram-title"
						title={t('titleTop')}
						accent={t('titleAccent')}
						lead={t('lead')}
						className={styles.heading}
					/>

					<dl className={styles.stats}>
						<div className={styles.stat}>
							<dt>{t('followers')}</dt>
							<dd>{number.format(salon.instagramFollowers)}</dd>
						</div>
						<div className={styles.stat}>
							<dt>{t('posts')}</dt>
							<dd>{number.format(salon.instagramPosts)}</dd>
						</div>
						<div className={styles.stat}>
							<dt>Instagram</dt>
							<dd>{t('handle')}</dd>
						</div>
					</dl>
				</div>

				<ul className={styles.grid}>
					{posts.map((post, index) => (
						<Reveal as="li" key={post.id} className={styles.item} delay={index * 40}>
							<a
								className={styles.tile}
								href={post.instagramUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								<Image
									src={post.image}
									alt={post.caption}
									fill
									sizes="(max-width: 479px) 50vw, (max-width: 1023px) 25vw, 13vw"
									className={`${styles.photo} photo-bw`}
								/>
								<span className={styles.likes} aria-hidden="true">
									♥
									<span className={styles.likesValue}>
										{number.format(post.likes)}
									</span>
								</span>
							</a>
						</Reveal>
					))}
				</ul>

				<div className={styles.actions}>
					<a
						className="btn btn-ink"
						href={salon.instagramUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t('cta')}
						<span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
		</section>
	);
}
