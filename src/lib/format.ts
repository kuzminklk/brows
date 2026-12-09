/** Locale-aware price, duration and date formatting shared by all components. */

export function formatPrice(price: number, priceFrom: boolean, t: (key: string) => string): string {
	const prefix = priceFrom ? `${t('common.from')} ` : '';
	return `${prefix}${price} ${t('common.currency')}`;
}

export type DurationParts = {hours: number; minutes: number};

export function durationParts(totalMinutes: number): DurationParts {
	return {
		hours: Math.floor(totalMinutes / 60),
		minutes: totalMinutes % 60,
	};
}

export function formatDuration(totalMinutes: number, t: (key: string) => string): string {
	const {hours, minutes} = durationParts(totalMinutes);
	const parts: string[] = [];
	if (hours > 0) parts.push(`${hours} ${t('common.hourShort')}`);
	if (minutes > 0) parts.push(`${minutes} ${t('common.minuteShort')}`);
	return parts.join(' ');
}

const dateLocales: Record<string, string> = {
	ru: 'ru-BY',
	be: 'be-BY',
	en: 'en-GB',
};

export function formatReviewDate(isoDate: string, locale: string): string {
	return new Intl.DateTimeFormat(dateLocales[locale] ?? 'ru-BY', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Europe/Minsk',
	}).format(new Date(`${isoDate}T12:00:00+03:00`));
}
