/**
 * Chunky pixel heart — the studio's real DIKIDI mark, redrawn as crisp SVG.
 * Canonical geometry lives in public/brand/mark.svg (11 x 10 pixel grid);
 * keep the path data below in sync with it and with scripts/generate-brand-assets.mjs.
 */
export const PIXEL_HEART_PATH =
	'M2 0h2v1H2zM7 0h2v1H7zM1 1h4v1H1zM6 1h4v1H6zM0 2h11v3H0zM1 5h9v1H1zM2 6h7v1H2zM3 7h5v1H3zM4 8h3v1H4zM5 9h1v1H5z';

export type PixelHeartProps = {
	className?: string;
};

/** Decorative by design: always aria-hidden, colour inherited from `currentColor`. */
export function PixelHeart({className}: PixelHeartProps) {
	return (
		<svg
			className={className}
			viewBox="0 0 11 10"
			fill="currentColor"
			shapeRendering="crispEdges"
			aria-hidden="true"
			focusable="false"
		>
			<path d={PIXEL_HEART_PATH} />
		</svg>
	);
}
