export type ClassValue = string | false | null | undefined;

/** Join class names, dropping falsy values (tiny `clsx` replacement, no dependency). */
export function cx(...values: ClassValue[]): string {
	return values.filter(Boolean).join(' ');
}
