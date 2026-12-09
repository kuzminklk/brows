import createNextIntlPlugin from 'next-intl/plugin';
import type {NextConfig} from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
	// Allows parallel dev/build processes in the shared workspace.
	distDir: process.env.NEXT_DIST_DIR ?? '.next',
	reactStrictMode: true,
	poweredByHeader: false,
	typedRoutes: false,
	images: {
		formats: ['image/avif', 'image/webp'],
		deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
		imageSizes: [96, 160, 256, 384],
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: [
					{key: 'X-Content-Type-Options', value: 'nosniff'},
					{key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
					{key: 'X-Frame-Options', value: 'DENY'},
					{
						key: 'Permissions-Policy',
						value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
					},
				],
			},
			{
				source: '/images/(.*)',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=604800, stale-while-revalidate=86400',
					},
				],
			},
			{
				source: '/og/(.*)',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=604800, stale-while-revalidate=86400',
					},
				],
			},
		];
	},
};

export default withNextIntl(nextConfig);
