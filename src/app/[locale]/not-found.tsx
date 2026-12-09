import {NotFoundContent} from '@/components/layout';

/**
 * Localized 404 boundary for routes inside a valid locale. Rendered by the
 * `[locale]/[...rest]` catch-all and by `notFound()` calls in server components.
 */
export default function LocaleNotFound() {
	return <NotFoundContent />;
}
