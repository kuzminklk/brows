import type {
	GalleryItem,
	InstagramPost,
	Locale,
	LocaleContentOverrides,
	Review,
	Service,
	Specialist,
} from './types';
import {bookingBaseUrl, salon, serviceCategoryOrder} from './salon';
import {services} from './services';
import {specialists} from './specialists';
import {reviews} from './reviews';
import {gallery, instagramPosts} from './gallery';
import {beOverrides} from './locales/be';
import {enOverrides} from './locales/en';

const overrides: Record<Locale, LocaleContentOverrides | null> = {
	ru: null,
	be: beOverrides,
	en: enOverrides,
};

/** Locale from next-intl is a plain string; normalise it to our supported union. */
export function normalizeLocale(locale: string): Locale {
	return locale === 'be' || locale === 'en' ? locale : 'ru';
}

export function getServices(locale: string): Service[] {
	const translations = overrides[normalizeLocale(locale)]?.services;
	return services.map((service) => {
		const translated = translations?.[service.id];
		if (!translated) return service;
		return {
			...service,
			name: translated.name,
			description: translated.description ?? service.description,
		};
	});
}

export function getSpecialists(locale: string): Specialist[] {
	const translations = overrides[normalizeLocale(locale)]?.specialists;
	return specialists.map((specialist) => {
		const translated = translations?.[specialist.id];
		return translated
			? {...specialist, name: translated.name, role: translated.role}
			: specialist;
	});
}

export function getReviews(locale: string): Review[] {
	const translations = overrides[normalizeLocale(locale)]?.reviews;
	return reviews.map((review) => {
		const translated = translations?.[review.id];
		return translated
			? {
					...review,
					author: translated.author,
					text: translated.text,
					service: translated.service,
				}
			: review;
	});
}

export function getGallery(locale: string): GalleryItem[] {
	const translations = overrides[normalizeLocale(locale)]?.gallery;
	return gallery.map((item) => {
		const translated = translations?.[item.id];
		return translated ? {...item, caption: translated.caption} : item;
	});
}

export function getInstagramPosts(locale: string): InstagramPost[] {
	const translations = overrides[normalizeLocale(locale)]?.instagram;
	return instagramPosts.map((post) => {
		const translated = translations?.[post.id];
		return translated ? {...post, caption: translated.caption} : post;
	});
}

export function getServicesByCategory(locale: string): Map<string, Service[]> {
	const grouped = new Map<string, Service[]>();
	for (const category of serviceCategoryOrder) grouped.set(category, []);
	for (const service of getServices(locale)) {
		grouped.get(service.category)?.push(service);
	}
	return grouped;
}

export function getSpecialistBookingUrl(): string {
	return bookingBaseUrl;
}

export {salon, bookingBaseUrl, serviceCategoryOrder};
export * from './types';
