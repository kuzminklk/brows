import {notFound} from 'next/navigation';

/**
 * Catch-all for unknown paths inside a valid locale.
 *
 * `/ru/anything/deeper` matches this dynamic segment and immediately renders the
 * localized `not-found` boundary with a real 404 status instead of a 200 page.
 */
export default function CatchAllPage() {
	notFound();
}
