import type {Specialist} from './types';

/** Names, roles, ratings and avatars are the public DIKIDI profile values. */
export const specialists: Specialist[] = [
	{
		id: 'ksyusha',
		name: 'Ксюша',
		role: 'Парикмахер',
		rating: null,
		reviewCount: 0,
		image: null,
		dikidiEmployeeId: '4656666',
	},
	{
		id: 'lyudmila',
		name: 'Людмила',
		role: 'Мастер ногтевого сервиса',
		rating: 5.0,
		reviewCount: 2,
		image: '/images/masters/lyudmila.jpg',
		dikidiEmployeeId: '4324729',
	},
	{
		id: 'margarita',
		name: 'Маргарита',
		role: 'Бровист',
		rating: 5.0,
		reviewCount: 1,
		image: '/images/masters/margarita.jpg',
		dikidiEmployeeId: '4310890',
	},
	{
		id: 'oksana',
		name: 'Оксана',
		role: 'Ламимейкер, бровист',
		rating: 5.0,
		reviewCount: 8,
		image: '/images/masters/oksana.jpg',
		dikidiEmployeeId: '4316372',
	},
	{
		id: 'olga',
		name: 'Ольга',
		role: 'Мастер ногтевого сервиса, преподаватель',
		rating: 5.0,
		reviewCount: 10,
		image: '/images/masters/olga.jpg',
		dikidiEmployeeId: '4330842',
	},
];
