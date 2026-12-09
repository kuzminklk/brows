import {cx} from './cx';
import {PixelHeart} from './PixelHeart';
import styles from './DecorativeRule.module.css';

/** Hairline split by a small pixel heart — a rule-based composition for quiet slots. */
export function DecorativeRule({className}: {className?: string}) {
	return (
		<div className={cx(styles.rule, className)} aria-hidden="true">
			<span className={styles.line} />
			<PixelHeart className={styles.mark} />
			<span className={styles.line} />
		</div>
	);
}
