'use client';

import Image from 'next/image';
import {useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode} from 'react';
import {createPortal} from 'react-dom';

import {cx} from './cx';
import styles from './Lightbox.module.css';

export type LightboxItem = {
	src: string;
	alt: string;
	width: number;
	height: number;
	/** Optional real caption from the source post; never invented. */
	caption?: string;
	/** Optional extra row rendered under the caption (likes, permalink, etc.). */
	meta?: ReactNode;
};

export type LightboxLabels = {
	close: string;
	previous: string;
	next: string;
};

export type LightboxProps = {
	items: readonly LightboxItem[];
	/** Controlled index of the open item; null keeps the lightbox closed. */
	index: number | null;
	onClose: () => void;
	onIndexChange: (index: number) => void;
	/** Localized accessible name of the dialog (e.g. the gallery title). */
	dialogLabel: string;
	/** Localized control labels, e.g. a11y.galleryClose / galleryPrev / galleryNext. */
	labels: LightboxLabels;
	/** Localized counter template with {current} and {total} placeholders. */
	counterTemplate?: string;
};

const subscribeToMount = () => () => {};

/**
 * Keyboard-accessible gallery dialog: Escape closes, arrow keys move, Tab is
 * trapped, focus is restored on close and background scrolling is locked.
 * Purely controlled — the gallery section owns the open index.
 */
export function Lightbox({
	items,
	index,
	onClose,
	onIndexChange,
	dialogLabel,
	labels,
	counterTemplate,
}: LightboxProps) {
	// True only on the client: portals cannot be server-rendered.
	const mounted = useSyncExternalStore(
		subscribeToMount,
		() => true,
		() => false,
	);
	const dialogRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const restoreRef = useRef<HTMLElement | null>(null);
	const isOpen = index !== null && items.length > 0;

	const step = useCallback(
		(delta: number) => {
			if (index === null || items.length < 2) return;
			onIndexChange((index + delta + items.length) % items.length);
		},
		[index, items.length, onIndexChange],
	);

	// Focus management and background scroll lock are tied to open/close only,
	// so moving between images never steals focus from the navigation controls.
	useEffect(() => {
		if (!isOpen) return;

		restoreRef.current =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const root = document.documentElement;
		const previousOverflow = root.style.overflow;
		root.style.overflow = 'hidden';
		const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

		return () => {
			window.cancelAnimationFrame(frame);
			root.style.overflow = previousOverflow;
			restoreRef.current?.focus();
			restoreRef.current = null;
		};
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				onClose();
				return;
			}
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				step(-1);
				return;
			}
			if (event.key === 'ArrowRight') {
				event.preventDefault();
				step(1);
				return;
			}
			if (event.key !== 'Tab' || !dialogRef.current) return;

			const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
				'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
			);
			if (focusable.length === 0) return;

			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [isOpen, onClose, step]);

	if (!mounted || !isOpen || index === null) return null;

	const safeIndex = Math.min(Math.max(index, 0), items.length - 1);
	const item = items[safeIndex];
	const current = String(safeIndex + 1).padStart(2, '0');
	const total = String(items.length).padStart(2, '0');
	const counter = (counterTemplate ?? '{current} / {total}')
		.replaceAll('{current}', current)
		.replaceAll('{total}', total);

	return createPortal(
		<div className={cx('on-ink', styles.overlay)} onClick={onClose} role="presentation">
			<div
				ref={dialogRef}
				className={styles.dialog}
				role="dialog"
				aria-modal="true"
				aria-label={dialogLabel}
				onClick={(event) => event.stopPropagation()}
			>
				<div className={styles.topbar}>
					<p className={styles.counter} aria-live="polite">
						{counter}
					</p>
					<button
						ref={closeRef}
						type="button"
						className={styles.control}
						onClick={onClose}
						aria-label={labels.close}
					>
						<span aria-hidden="true" className={styles.glyph}>
							×
						</span>
					</button>
				</div>

				{items.length > 1 ? (
					<button
						type="button"
						className={cx(styles.control, styles.previous)}
						onClick={() => step(-1)}
						aria-label={labels.previous}
					>
						<span aria-hidden="true" className={styles.glyph}>
							←
						</span>
					</button>
				) : null}

				<figure className={styles.figure}>
					<div className={styles.imageFrame}>
						<Image
							key={item.src}
							className={styles.image}
							src={item.src}
							alt={item.alt}
							width={item.width}
							height={item.height}
							sizes="(max-width: 60rem) 92vw, 78vw"
						/>
					</div>
					{item.caption || item.meta ? (
						<figcaption className={styles.caption}>
							{item.caption ? (
								<p className={styles.captionText}>{item.caption}</p>
							) : null}
							{item.meta ? <div className={styles.meta}>{item.meta}</div> : null}
						</figcaption>
					) : null}
				</figure>

				{items.length > 1 ? (
					<button
						type="button"
						className={cx(styles.control, styles.next)}
						onClick={() => step(1)}
						aria-label={labels.next}
					>
						<span aria-hidden="true" className={styles.glyph}>
							→
						</span>
					</button>
				) : null}
			</div>
		</div>,
		document.body,
	);
}
