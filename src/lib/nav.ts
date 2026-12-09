/**
 * Anchor navigation shared by the site header, mobile menu and footer.
 *
 * The ids are owned by `src/components/sections/**` (one per chapter) — keep this
 * list in sync with the section roots when the chapter order changes.
 */
export const navAnchors = ['about', 'services', 'team', 'works', 'reviews', 'contacts'] as const;

export type NavAnchor = (typeof navAnchors)[number];

/** First section id on the home page: the wordmark and "back to top" links target it. */
export const homeAnchor = 'top';

/**
 * Attributes for links that leave the site (booking, Instagram, maps). Phone links
 * use `tel:` and stay in the same tab, so they never get these attributes.
 */
export const externalLinkAttributes = {
	target: '_blank',
	rel: 'noopener noreferrer',
} as const;
