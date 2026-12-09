'use client';

import Image from 'next/image';
import {useMemo, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Lightbox} from '@/components/ui';
import type {GalleryItem, GalleryTag} from '@/content';
import styles from './GalleryGrid.module.css';

type GalleryGridProps = {
	items: GalleryItem[];
	/** Tags actually present in the curated set, in gallery order. */
	tags: GalleryTag[];
};

/**
 * Client island for chapter 05: accessible tag filters plus a keyboard-operable
 * lightbox. The server section keeps all copy and data fetching.
 */
export function GalleryGrid({items, tags}: GalleryGridProps) {
	const locale = useLocale();
	const t = useTranslations('gallery');
	const tA11y = useTranslations('a11y');
	const [activeTag, setActiveTag] = useState<GalleryTag | 'all'>('all');
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const visible = useMemo(
		() => (activeTag === 'all' ? items : items.filter((item) => item.tags.includes(activeTag))),
		[items, activeTag],
	);

	const filterLabel = (tag: GalleryTag | 'all') => t(`filters.${tag}`);
	const number = new Intl.NumberFormat(locale);

	const lightboxItems = visible.map((item) => ({
		src: item.image,
		alt: t('imageAlt', {caption: item.caption}),
		width: item.width,
		height: item.height,
		caption: item.caption,
		meta: (
			<span className={styles.lightboxMeta}>
				{item.likes !== null ? (
					<span className={styles.lightboxLikes}>
						<span aria-hidden="true">♥</span> {number.format(item.likes)}
						<span className="sr-only"> {t('likes')}</span>
					</span>
				) : null}
				<a
					className={styles.lightboxLink}
					href={item.instagramUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					{t('viewOnInstagram')}
					<span aria-hidden="true">↗</span>
				</a>
			</span>
		),
	}));

	const selectTag = (tag: GalleryTag | 'all') => {
		setActiveTag(tag);
		setOpenIndex(null);
	};

	return (
		<>
			<div className={styles.filters} role="group" aria-labelledby="gallery-title">
				{(['all', ...tags] as const).map((tag) => (
					<button
						key={tag}
						type="button"
						className={styles.filter}
						aria-pressed={activeTag === tag}
						onClick={() => selectTag(tag)}
					>
						{filterLabel(tag)}
					</button>
				))}
			</div>
			<p className="sr-only" aria-live="polite">
				{`${filterLabel(activeTag)} — ${visible.length}`}
			</p>

			<ul className={styles.grid}>
				{visible.map((item, index) => (
					<li className={styles.item} key={item.id}>
						<figure className={styles.figure}>
							<button
								type="button"
								className={styles.tile}
								aria-label={tA11y('galleryOpen', {title: item.caption})}
								onClick={() => setOpenIndex(index)}
							>
								<Image
									src={item.image}
									alt={t('imageAlt', {caption: item.caption})}
									width={item.width}
									height={item.height}
									sizes="(max-width: 767px) 46vw, (max-width: 1199px) 30vw, 22vw"
									className={styles.photo}
								/>
								<span className={styles.tint} aria-hidden="true" />
								{item.likes !== null ? (
									<span className={styles.likes} aria-hidden="true">
										♥ {number.format(item.likes)}
									</span>
								) : null}
							</button>
							<figcaption className={styles.caption}>
								<span className={styles.captionText}>{item.caption}</span>
								<a
									className={styles.permalink}
									href={item.instagramUrl}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${t('viewOnInstagram')}: ${item.caption}`}
								>
									{t('viewOnInstagram')}
									<span aria-hidden="true">↗</span>
								</a>
							</figcaption>
						</figure>
					</li>
				))}
			</ul>

			<Lightbox
				items={lightboxItems}
				index={openIndex}
				onClose={() => setOpenIndex(null)}
				onIndexChange={setOpenIndex}
				dialogLabel={`${t('titleTop')} ${t('titleAccent')}`}
				counterTemplate={tA11y.raw('galleryCounter')}
				labels={{
					close: tA11y('galleryClose'),
					previous: tA11y('galleryPrev'),
					next: tA11y('galleryNext'),
				}}
			/>
		</>
	);
}
