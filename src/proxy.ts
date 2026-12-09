import createMiddleware from 'next-intl/middleware';
import {routing} from '@/i18n/routing';

/**
 * Locale routing middleware (Next.js 16 `proxy.ts` convention, formerly `middleware.ts`).
 * It redirects `/` to the negotiated locale and keeps unprefixed paths (`/privacy`)
 * working by prefixing them with the active/default locale.
 */
export default createMiddleware(routing);

export const config = {
	// Match all pathnames except for API routes, Next internals, Vercel internals
	// and static files (anything with a file extension).
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
