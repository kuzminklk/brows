import {getLocale, getTranslations} from 'next-intl/server';
import {Marquee as MarqueeStrip} from '@/components/ui';
import styles from './Marquee.module.css';

/** Running service strip between the hero and the manifesto. Structure, duplicated
 * `aria-hidden` group and reduced-motion stop come from the shared Marquee primitive;
 * this section only picks the blush interlude surface and the pink heart separator. */
export async function Marquee() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'marquee'});
	const items = t.raw('items') as string[];

	return <MarqueeStrip items={items} className={`on-blush ${styles.strip}`} />;
}
