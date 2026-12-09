import type {SalonFacts, ServiceCategoryId} from './types';

export const salon: SalonFacts = {
	name: 'Ох Брови',
	nameLatin: 'Oh Brovi',
	legalName: 'Студия «Ох Брови»',
	city: 'Волковыск',
	addressLine: 'ул. Советская, 3',
	addressFull: 'Волковыск, ул. Советская, 3',
	phoneDisplay: '+375 (29) 872-29-65',
	phoneHref: '+375298722965',
	hoursLine: 'Ежедневно 10:00–21:00',
	rating: 5.0,
	ratingCount: 28,
	instagramHandle: '@oh_bro.vi',
	instagramUrl: 'https://www.instagram.com/oh_bro.vi/',
	instagramFollowers: 2643,
	instagramPosts: 176,
	dikidiUrl: 'https://dikidi.net/599629',
	mapUrl: 'https://yandex.by/maps/?text=%D0%92%D0%BE%D0%BB%D0%BA%D0%BE%D0%B2%D1%8B%D1%81%D0%BA%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B0%D1%8F%2C%203',
	geo: {lat: 53.163649, lng: 24.462751},
};

/** Base public booking profile; master links append ?m=<employee id>. */
export const bookingBaseUrl = 'https://dikidi.net/599629';

export const serviceCategoryOrder: ServiceCategoryId[] = [
	'brows',
	'lashes',
	'nails',
	'pedicure',
	'haircuts',
];
