import type {LocaleContentOverrides} from '../types';

/**
 * English translations of the Russian content seeds. Every visible field is
 * present so the `en` locale never falls back to Russian. Shapes:
 * services[id].name/description, specialists[id].name/role,
 * reviews[id].author/text, gallery[id].caption, instagram[id].caption.
 *
 * Style: confident, concise editorial English. Prices, durations, dates, links
 * and handles stay language-independent and live in the seeds, not here.
 * The brand is "Oh Brovi" in English prose; the Cyrillic wordmark «Ох Брови»
 * is rendered by the layout from `site.name`, not from this file.
 */
export const enOverrides: LocaleContentOverrides = {
	services: {
		// Brows
		'brow-wax': {name: 'Single-zone wax'},
		'brow-lapochka-lami': {name: 'Lapochka set with brow lamination'},
		'brow-lapochka-tint': {name: 'Lapochka set with brow tint'},
		'brow-lami-tint': {
			name: 'Lami set with tint',
			description: 'The set includes brow styling, tinting and shaping.',
		},
		'brow-shaping': {
			name: 'Shaping and thinning without tint',
			description: 'Brow shaping with wax or tweezers, no tint.',
		},
		'brow-lami': {
			name: 'Brow lamination without tint',
			description: 'The set includes styling and shaping, no tint.',
		},
		'brow-tint-shape': {
			name: 'Brow tint and shaping',
			description: 'Brow tinting with henna or dye plus shape correction.',
		},
		'brow-lighten-tint': {name: 'Lightening with tint'},
		'brow-happiness': {
			name: 'Happiness for brows',
			description:
				'A unique product formula delivers an instant result: hydration, shine, nourishment and growth activation.',
		},
		// Nails
		'nails-classic': {name: 'Classic cuticle-trim manicure, no polish'},
		'nails-combo-long': {name: 'Combo manicure with polish, long nails'},
		'nails-combo-short': {name: 'Combo manicure with polish, short nails'},
		'nails-extension': {name: 'Nail extensions'},
		'nails-repair': {name: 'Repair: rebuilding nail sidewalls and length'},
		'nails-design': {name: 'Elaborate nail art'},
		'nails-removal': {name: 'Removal without a new coating'},
		'nails-french': {name: 'French manicure'},
		// Pedicure
		'pedi-toes': {name: 'Pedicure: toe treatment without polish'},
		'pedi-foot': {name: 'Pedicure: foot and toe treatment without polish'},
		'pedi-cover': {name: 'Pedicure with polish, no foot treatment'},
		'pedi-cover-foot': {name: 'Pedicure with polish and foot treatment'},
		// Lashes
		'lash-brow-complex': {name: 'Set: brow and lash lamination'},
		'lash-brow-lami': {name: 'Brow and lash lamination without tint'},
		'lash-lami': {name: 'Lash lamination'},
		'lash-brow-tint': {name: 'Brow tint and lash lamination'},
		'lash-lower-tint': {name: 'Lower lash tint'},
		'lash-tint': {name: 'Lash tint'},
		'lash-removal': {name: 'Lash removal'},
		// Haircuts
		'haircut-men-kids': {name: 'Men’s and kids’ haircut'},
	},
	specialists: {
		ksyusha: {name: 'Ksyusha', role: 'Hairdresser'},
		lyudmila: {name: 'Liudmila', role: 'Nail artist'},
		margarita: {name: 'Margarita', role: 'Brow artist'},
		oksana: {name: 'Oksana', role: 'Lash lamination specialist, brow artist'},
		olga: {name: 'Olga', role: 'Nail artist, instructor'},
	},
	reviews: {
		'ekaterina-2025-08': {
			author: 'Ekaterina',
			service: 'Brow tint and shaping',
			text: 'Lovely girls! Thank you so much for the brows ☺️ Greetings from Perm 🥰',
		},
		'natasha-2025-06': {
			author: 'Natasha',
			service: 'Brow tint and shaping',
			text: 'Good afternoon. I had my brows tinted by Olga — she shaped them perfectly and I liked the colour. I’m very happy. I recommend this master!',
		},
	},
	gallery: {
		'brows-01': {
			caption: 'Brow shaping: the whole process, from tweezers to the final look',
		},
		'lashes-01': {
			caption: 'Lash lamination: a natural curl and an expressive gaze',
		},
		'nails-01': {caption: 'Manicure with polish and nail art'},
		'lashes-02': {caption: 'Lash lamination by master Oksana'},
		'portrait-01': {caption: 'A look after lash lamination'},
		'brows-02': {caption: 'Brow design: shape and colour matched to the face'},
		'hair-01': {caption: 'Colour and styling: a burgundy accent'},
		'nails-02': {caption: 'Polish shades and nail art in the master’s work'},
		'lashes-03': {caption: 'Lash lamination: macro crop'},
		'portrait-02': {caption: 'The natural effect of lash lamination'},
		'portrait-03': {caption: 'Brow work: shape, colour and character'},
		'studio-01': {caption: 'The atmosphere of the Oh Brovi studio'},
	},
	instagram: {
		'ig-feed-01': {
			caption: 'Natural beauty is on the rise: neatness beats “the more, the better”.',
		},
		'ig-feed-02': {
			caption: 'Perfect brows in two steps: long-lasting styling and tint.',
		},
		'ig-feed-03': {caption: 'A beautiful manicure is everything.'},
		'ig-feed-04': {caption: 'Lash lamination: the effect lasts up to two months.'},
		'ig-feed-05': {
			caption: 'At the studio: manicure and pedicure, lashes, the full brow package.',
		},
		'ig-feed-06': {
			caption: 'Lash lamination — the treatment takes 50–60 minutes.',
		},
		'ig-feed-07': {
			caption:
				'The whole brow process — from the first move of the tweezers to the final look.',
		},
		'ig-feed-08': {caption: 'When a client walks in asking for “a change”.'},
	},
};
