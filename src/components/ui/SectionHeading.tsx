import type {ReactNode} from 'react';

import {cx} from './cx';
import styles from './SectionHeading.module.css';

export type SectionHeadingProps = {
	/** Full metadata line from the catalogue, e.g. "01 / Манифест". */
	eyebrow?: string;
	/** Chapter number; composed with `label` when `eyebrow` is absent. */
	index?: string;
	/** Chapter name; composed with `index` when `eyebrow` is absent. */
	label?: string;
	/** Main display line (localized). Rendered uppercase. */
	title: string;
	/** Serif italic accent line rendered under the title. */
	accent?: string;
	/** Lead paragraph, shown in the right-hand rail on wide screens. */
	lead?: string;
	/** Heading level, defaults to 2. */
	level?: 2 | 3;
	/** Anchor id for navigation. */
	id?: string;
	className?: string;
	children?: ReactNode;
};

export function SectionHeading({
	eyebrow,
	index,
	label,
	title,
	accent,
	lead,
	level = 2,
	id,
	className,
	children,
}: SectionHeadingProps) {
	const meta = eyebrow ?? [index, label].filter(Boolean).join(' / ');
	const Tag = level === 3 ? 'h3' : 'h2';

	return (
		<header className={cx(styles.heading, className)}>
			{meta ? (
				<p className={styles.meta}>
					<span className={styles.eyebrow}>{meta}</span>
					<span className={styles.rule} aria-hidden="true" />
				</p>
			) : null}
			<Tag className={styles.title} id={id}>
				<span className={styles.titleLine}>{title}</span>
				{accent ? <span className={cx(styles.accentLine, 'accent')}>{accent}</span> : null}
			</Tag>
			{lead ? <p className={styles.lead}>{lead}</p> : null}
			{children}
		</header>
	);
}
