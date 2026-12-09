import {cx} from './cx';

export type RuleProps = {
	/** Hairline (default), stronger hairline, or hot-pink rule. */
	tone?: 'hairline' | 'strong' | 'pink';
	className?: string;
};

/** Horizontal rule built on the global .rule classes. */
export function Rule({tone = 'hairline', className}: RuleProps) {
	const toneClass = tone === 'pink' ? 'rule-pink' : tone === 'strong' ? 'rule-strong' : undefined;

	return <hr className={cx('rule', toneClass, className)} />;
}

/** Convenience wrapper for the hot-pink rule. */
export function PinkRule({className}: {className?: string}) {
	return <Rule tone="pink" className={className} />;
}
