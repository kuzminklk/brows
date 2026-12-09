import type {Review} from './types';

/**
 * Verbatim public reviews from the studio's DIKIDI profile, captured 2026-12-10.
 * Light punctuation normalisation only; never rewrite meaning or add reviews.
 */
export const reviews: Review[] = [
	{
		id: 'ekaterina-2025-08',
		author: 'Екатерина',
		date: '2025-08-22',
		rating: 5,
		service: 'Окрашивание и коррекция бровей',
		text: 'Отличные девушки! Спасибо большое за брови ☺️ Привет из Перми 🥰',
		source: 'dikidi',
	},
	{
		id: 'natasha-2025-06',
		author: 'Natasha',
		date: '2025-06-04',
		rating: 4,
		service: 'Окрашивание и коррекция бровей',
		text: 'Добрый день. Была на окрашивании бровей у Ольги — идеально сделала брови, и цвет понравился. Осталась очень довольна. Рекомендую мастера!',
		source: 'dikidi',
	},
];
