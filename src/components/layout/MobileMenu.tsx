'use client';

import {useEffect, useRef, useState} from 'react';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {salon} from '@/content';
import {navAnchors} from '@/lib/nav';
import {cx} from '@/components/ui';
import {LocaleSwitcher} from './LocaleSwitcher';
import styles from './MobileMenu.module.css';

/**
 * Mobile navigation disclosure.
 *
 * The trigger stays in the sticky header (`aria-expanded` + `aria-controls`), the
 * panel is a fixed sheet below the header. Keyboard contract: focus moves into
 * the panel on open, Tab cycles inside it, Escape closes it and returns focus to
 * the trigger, and body scrolling is locked while it is open. Resizing back to
 * the desktop breakpoint closes the panel and restores scrolling.
 */
export function MobileMenu() {
	const t = useTranslations('nav');
	const tCommon = useTranslations('common');
	const tA11y = useTranslations('a11y');
	const [open, setOpen] = useState(false);
	const toggleRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;
		const panel = panelRef.current;
		if (!panel) return;

		const getFocusable = () =>
			Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));

		getFocusable()[0]?.focus();

		const closeAndRestoreFocus = () => {
			setOpen(false);
			toggleRef.current?.focus();
		};

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				closeAndRestoreFocus();
				return;
			}
			if (event.key !== 'Tab') return;

			const focusable = getFocusable();
			if (focusable.length === 0) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			const active = document.activeElement as HTMLElement | null;

			if (!panel.contains(active)) {
				event.preventDefault();
				(event.shiftKey ? last : first).focus();
				return;
			}
			if (event.shiftKey && active === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && active === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener('keydown', onKeyDown);
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		/* Growing past the desktop breakpoint removes the trigger, so close. */
		const desktop = window.matchMedia('(min-width: 64rem)');
		const onBreakpoint = () => {
			if (desktop.matches) setOpen(false);
		};
		desktop.addEventListener('change', onBreakpoint);

		return () => {
			document.removeEventListener('keydown', onKeyDown);
			desktop.removeEventListener('change', onBreakpoint);
			document.body.style.overflow = previousOverflow;
		};
	}, [open]);

	return (
		<>
			<button
				ref={toggleRef}
				type="button"
				className={styles.toggle}
				aria-expanded={open}
				aria-controls="site-menu"
				aria-label={open ? tA11y('menuClose') : tA11y('menuOpen')}
				onClick={() => setOpen((value) => !value)}
			>
				<span className={styles.bars} aria-hidden="true">
					<span className={styles.bar} />
					<span className={styles.bar} />
				</span>
			</button>

			{open ? (
				<div ref={panelRef} id="site-menu" className={styles.panel}>
					<nav aria-label={tA11y('nav')}>
						<ul className={styles.list}>
							{navAnchors.map((anchor) => (
								<li key={anchor} className={styles.item}>
									<Link
										className={styles.link}
										href={{pathname: '/', hash: anchor}}
										onClick={() => setOpen(false)}
									>
										{t(anchor)}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.footer}>
						<LocaleSwitcher variant="menu" className={styles.locale} />
						<a
							className={cx('btn', 'btn-pink', styles.cta)}
							href={salon.dikidiUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => setOpen(false)}
						>
							{tCommon('bookOnline')}
							<span className="sr-only">{tA11y('external')}</span>
						</a>
						<a className={styles.call} href={`tel:${salon.phoneHref}`}>
							{tCommon('call')} · {salon.phoneDisplay}
						</a>
					</div>
				</div>
			) : null}
		</>
	);
}
