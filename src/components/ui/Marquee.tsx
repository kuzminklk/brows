import type {CSSProperties} from 'react';

import {cx} from './cx';

export type MarqueeProps = {
	/** Words to repeat, e.g. messages.marquee.items. No user-facing copy is hardcoded. */
	items: readonly string[];
	/** Seconds for one full loop, defaults to 32. */
	speedSeconds?: number;
	direction?: 'normal' | 'reverse';
	className?: string;
};

/**
 * CSS-only editorial marquee. The second copy is aria-hidden, the animation is
 * defined in src/styles/components.css and stops for reduced motion.
 */
export function Marquee({items, speedSeconds = 32, direction = 'normal', className}: MarqueeProps) {
	if (items.length === 0) return null;

	const style = {'--marquee-duration': `${speedSeconds}s`} as CSSProperties;
	const group = (duplicate: boolean) => (
		<div
			className="marquee-group"
			aria-hidden={duplicate ? true : undefined}
			key={duplicate ? 'duplicate' : 'primary'}
		>
			{items.map((item, index) => (
				<span className="marquee-item" key={`${item}-${index}`}>
					{item}
				</span>
			))}
		</div>
	);

	return (
		<div className={cx('marquee', className)} data-direction={direction} style={style}>
			<div className="marquee-track">
				{group(false)}
				{group(true)}
			</div>
		</div>
	);
}
