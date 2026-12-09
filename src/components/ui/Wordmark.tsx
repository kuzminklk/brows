import {cx} from './cx';
import {PixelHeart} from './PixelHeart';
import styles from './Wordmark.module.css';

export type WordmarkProps = {
	/** Prepend the pixel-heart mark to the type lockup. */
	mark?: boolean;
	className?: string;
};

/**
 * Type-based «ОХ БРОВИ» wordmark, always currentColor. The brand name is
 * language-independent, so it is the one allowed hardcoded string here.
 * Size it from the parent (font-size) — tracking and weight stay locked.
 */
export function Wordmark({mark = false, className}: WordmarkProps) {
	return (
		<span className={cx(styles.wordmark, className)}>
			{mark ? <PixelHeart className={styles.mark} /> : null}
			<span className={styles.text}>ОХ БРОВИ</span>
		</span>
	);
}
