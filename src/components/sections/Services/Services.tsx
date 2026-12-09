import {getLocale, getTranslations} from 'next-intl/server';
import {SectionHeading} from '@/components/ui';
import {getServicesByCategory, salon, serviceCategoryOrder} from '@/content';
import {formatDuration, formatPrice} from '@/lib/format';
import styles from './Services.module.css';

/** Chapter 03: the complete 29-service price catalogue, grouped in five categories
 * with a sticky anchor rail, hairline rows and one pink per-row booking action. */
export async function Services() {
	const locale = await getLocale();
	const t = await getTranslations({locale, namespace: 'services'});
	const tRoot = await getTranslations({locale});
	const grouped = getServicesByCategory(locale);
	const categories = serviceCategoryOrder
		.map((category) => ({
			category,
			label: t(`categories.${category}`),
			items: grouped.get(category) ?? [],
		}))
		.filter((group) => group.items.length > 0);

	return (
		<section
			id="services"
			className={`section on-paper ${styles.services}`}
			aria-labelledby="services-title"
		>
			<div className="container">
				<SectionHeading
					eyebrow={t('eyebrow')}
					id="services-title"
					title={t('titleTop')}
					accent={t('titleAccent')}
					lead={t('lead')}
					className={styles.heading}
				/>

				<div className={styles.layout}>
					<nav className={styles.rail} aria-labelledby="services-title">
						<ul className={styles.railList}>
							{categories.map((group, index) => (
								<li key={group.category}>
									<a
										className={styles.railLink}
										href={`#services-${group.category}`}
									>
										<span className={styles.railIndex} aria-hidden="true">
											{String(index + 1).padStart(2, '0')}
										</span>
										{group.label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.catalogue}>
						{categories.map((group) => (
							<section
								key={group.category}
								id={`services-${group.category}`}
								className={styles.group}
								aria-labelledby={`services-${group.category}-title`}
							>
								<div className={styles.groupHead}>
									<h3
										id={`services-${group.category}-title`}
										className={styles.groupTitle}
									>
										{group.label}
									</h3>
									<span className={styles.groupCount} aria-hidden="true">
										{String(group.items.length).padStart(2, '0')}
									</span>
								</div>

								<ul className={styles.list}>
									{group.items.map((service) => (
										<li className={styles.row} key={service.id}>
											<div className={styles.info}>
												<p className={styles.name}>
													{service.name}
													{service.featured ? (
														<span className={styles.featured}>
															{t('featured')}
														</span>
													) : null}
												</p>
												{service.description ? (
													<p className={styles.description}>
														{service.description}
													</p>
												) : null}
											</div>
											<p className={styles.duration}>
												<span className="sr-only">{t('duration')}: </span>
												{formatDuration(service.durationMin, tRoot)}
											</p>
											<p className={styles.price}>
												{formatPrice(
													service.price,
													service.priceFrom,
													tRoot,
												)}
											</p>
											<a
												className={styles.book}
												href={salon.dikidiUrl}
												target="_blank"
												rel="noopener noreferrer"
												aria-label={`${t('book')}: ${service.name}`}
											>
												<span aria-hidden="true">↗</span>
											</a>
										</li>
									))}
								</ul>
							</section>
						))}
					</div>
				</div>

				<div className={styles.footer}>
					<aside
						className={styles.directions}
						aria-labelledby="services-directions-title"
					>
						<h3 id="services-directions-title" className={styles.directionsTitle}>
							{t('directionsTitle')}
						</h3>
						<p className={styles.directionsText}>{t('directionsText')}</p>
						<a
							className="btn btn-ghost"
							href={salon.instagramUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('directionsCta')}
						</a>
					</aside>

					<div className={styles.note}>
						<p className={styles.priceNote}>{t('priceNote')}</p>
						<a
							className="btn btn-pink"
							href={salon.dikidiUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('viewAll')}
							<span aria-hidden="true">↗</span>
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
