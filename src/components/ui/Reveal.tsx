'use client';

import {useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';

import {cx} from './cx';
import styles from './Reveal.module.css';

type RevealTag = 'div' | 'section' | 'article' | 'figure' | 'li';

export type RevealProps = {
	children: ReactNode;
	/** Rendered element, defaults to a div. */
	as?: RevealTag;
	/** Stagger delay in milliseconds. */
	delay?: number;
	className?: string;
	/** Keep observing after the first intersection (default: reveal once). */
	once?: boolean;
	/** IntersectionObserver threshold, defaults to 0.15. */
	threshold?: number;
};

/**
 * Reveal-on-scroll wrapper: opacity + 16px rise, once, never for content that is
 * already above the fold (protects LCP) and never under prefers-reduced-motion.
 */
export function Reveal({
	children,
	as = 'div',
	delay = 0,
	className,
	once = true,
	threshold = 0.15,
}: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [hidden, setHidden] = useState(false);
	const Tag = as as 'div';

	useLayoutEffect(() => {
		const element = ref.current;
		if (!element) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		// Content already in (or near) the viewport stays visible from the first paint.
		if (element.getBoundingClientRect().top <= window.innerHeight * 0.9) return;

		setHidden(true);
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				setHidden(false);
				if (once) observer.disconnect();
			},
			{threshold, rootMargin: '0px 0px -8% 0px'},
		);
		observer.observe(element);

		return () => observer.disconnect();
	}, [once, threshold]);

	const style = delay ? ({'--reveal-delay': `${delay}ms`} as CSSProperties) : undefined;

	return (
		<Tag
			ref={ref}
			className={cx(styles.reveal, className)}
			data-reveal-state={hidden ? 'hidden' : 'shown'}
			style={style}
		>
			{children}
		</Tag>
	);
}
