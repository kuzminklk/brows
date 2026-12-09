import {getLocale, getTranslations} from 'next-intl/server';
import {SectionHeading} from '@/components/ui';
import {getGallery, salon, type GalleryTag} from '@/content';
import {GalleryGrid} from './GalleryGrid';
import styles from './Gallery.module.css';

/** Chapter 05: twelve real studio works in an irregular editorial grid. The
 * server shell owns the copy; the client island owns filters and the lightbox. */
export async function Gallery() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'gallery'});
	const items = getGallery(locale);
	const tags = Array.from(new Set(items.flatMap((item) => item.tags))) as GalleryTag[];

	return (
		<section
			id="works"
			className={`section on-ink ${styles.gallery}`}
			aria-labelledby="gallery-title"
		>
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="gallery-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					lead={t('lead')}
					className={styles.heading}
				/>

				<GalleryGrid items={items} tags={tags} />

				<div className={styles.actions}>
					<a
						className="btn btn-pink"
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
