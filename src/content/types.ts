import type {Locale} from '@/i18n/routing';

export type {Locale};

export type ServiceCategoryId = 'brows' | 'nails' | 'pedicure' | 'lashes' | 'haircuts';

export type Service = {
	/** Stable slug used for translation keys and tests. */
	id: string;
	category: ServiceCategoryId;
	/** Russian seed; per-locale override lives in src/content/locales. */
	name: string;
	/** Public DIKIDI description when it exists; never invent medical claims. */
	description?: string;
	price: number;
	/** true renders “от / from / ад” before the price. */
	priceFrom: boolean;
	durationMin: number;
	featured?: boolean;
};

export type Specialist = {
	id: string;
	/** Russian seed. */
	name: string;
	/** Russian seed role, e.g. «Бровист». */
	role: string;
	rating: number | null;
	reviewCount: number;
	image: string | null;
	/** DIKIDI employee id, used for a deep booking link. */
	dikidiEmployeeId: string;
};

export type Review = {
	id: string;
	/** Russian seed author name. */
	author: string;
	/** ISO date of the public review. */
	date: string;
	rating: number;
	/** Russian seed review body (verbatim public review). */
	text: string;
	service: string;
	source: 'dikidi';
};

export type GalleryTag = 'brows' | 'lashes' | 'nails' | 'permanent' | 'hair' | 'studio';

export type GalleryItem = {
	id: string;
	/** Path under /public, e.g. /images/gallery/brows-01.jpg */
	image: string;
	/** Russian seed caption, derived from the real Instagram post. */
	caption: string;
	tags: GalleryTag[];
	instagramUrl: string;
	likes: number | null;
	width: number;
	height: number;
};

export type InstagramPost = {
	id: string;
	image: string;
	instagramUrl: string;
	caption: string;
	likes: number;
};

export type SalonFacts = {
	name: string;
	nameLatin: string;
	legalName: string;
	city: string;
	addressLine: string;
	addressFull: string;
	phoneDisplay: string;
	phoneHref: string;
	hoursLine: string;
	rating: number;
	ratingCount: number;
	instagramHandle: string;
	instagramUrl: string;
	instagramFollowers: number;
	instagramPosts: number;
	dikidiUrl: string;
	mapUrl: string;
	geo: {lat: number; lng: number};
};

export type LocaleContentOverrides = {
	services: Record<string, {name: string; description?: string}>;
	specialists: Record<string, {name: string; role: string}>;
	reviews: Record<string, {author: string; text: string; service: string}>;
	gallery: Record<string, {caption: string}>;
	instagram: Record<string, {caption: string}>;
};

export type ResolvedContent = {
	services: Service[];
	specialists: Specialist[];
	reviews: Review[];
	gallery: GalleryItem[];
};
