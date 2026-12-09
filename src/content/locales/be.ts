import type {LocaleContentOverrides} from '../types';

/**
 * Belarusian translations of the Russian content seeds. Every visible field is
 * present so the `be` locale never falls back to Russian. Shapes:
 * services[id].name/description, specialists[id].name/role,
 * reviews[id].author/text, gallery[id].caption, instagram[id].caption.
 *
 * Style: literary Belarusian (be-BY), not a letter-swapped Russian calque.
 * Belarusian place names are used in copy: Ваўкавыск, вул. Савецкая.
 * Prices, durations, dates, links and handles stay language-independent and
 * live in the seeds, not here. The brand keeps its Cyrillic form «Ох Брови».
 */
export const beOverrides: LocaleContentOverrides = {
	services: {
		// Бровы
		'brow-wax': {name: 'Воск адной зоны'},
		'brow-lapochka-lami': {name: 'Комплекс «Лапачка» з ламінаваннем броваў'},
		'brow-lapochka-tint': {name: 'Комплекс «Лапачка» з фарбаваннем броваў'},
		'brow-lami-tint': {
			name: 'Комплекс Ламі з фарбаваннем',
			description: 'Комплекс уключае ўкладку, фарбаванне і карэкцыю броваў.',
		},
		'brow-shaping': {
			name: 'Карэкцыя і прарэджванне без фарбавання',
			description: 'Карэкцыя броваў воскам або пінцэтам без фарбавання.',
		},
		'brow-lami': {
			name: 'Ламінаванне броваў без фарбавання',
			description: 'Комплекс уключае ўкладку і карэкцыю, без фарбавання.',
		},
		'brow-tint-shape': {
			name: 'Фарбаванне і карэкцыя броваў',
			description: 'Фарбаванне броваў хной або фарбай і карэкцыя формы.',
		},
		'brow-lighten-tint': {name: 'Асвятленне з фарбаваннем'},
		'brow-happiness': {
			name: 'Шчасце для броваў',
			description:
				'Унікальная формула прадукту дае імгненны вынік: увільгатненне, бляск, сілкаванне і актывізацыя росту.',
		},
		// Пазногці
		'nails-classic': {name: 'Класічны абрэзны манікюр без пакрыцця'},
		'nails-combo-long': {name: 'Камбінаваны манікюр з пакрыццём, доўгія'},
		'nails-combo-short': {name: 'Камбінаваны манікюр з пакрыццём, кароткія'},
		'nails-extension': {name: 'Нарошчванне пазногцяў'},
		'nails-repair': {name: 'Рамонт: аднаўленне паралеляў і даўжыні пазногця'},
		'nails-design': {name: 'Складаны дызайн'},
		'nails-removal': {name: 'Зняцце без наступнага пакрыцця'},
		'nails-french': {name: 'Французскі манікюр'},
		// Педыкюр
		'pedi-toes': {name: 'Педыкюр: апрацоўка пальцаў без пакрыцця'},
		'pedi-foot': {name: 'Педыкюр: апрацоўка ступні і пальцаў без пакрыцця'},
		'pedi-cover': {name: 'Педыкюр з пакрыццём, без апрацоўкі ступняў'},
		'pedi-cover-foot': {name: 'Педыкюр з пакрыццём і апрацоўкай ступняў'},
		// Вейкі
		'lash-brow-complex': {name: 'Комплекс: ламінаванне броваў і вейкаў'},
		'lash-brow-lami': {name: 'Ламінаванне броваў і вейкаў без фарбавання'},
		'lash-lami': {name: 'Ламінаванне вейкаў'},
		'lash-brow-tint': {name: 'Фарбаванне броваў і ламінаванне вейкаў'},
		'lash-lower-tint': {name: 'Фарбаванне ніжніх вейкаў'},
		'lash-tint': {name: 'Фарбаванне вейкаў'},
		'lash-removal': {name: 'Зняцце вейкаў'},
		// Стрыжкі
		'haircut-men-kids': {name: 'Мужчынская і дзіцячая стрыжка'},
	},
	specialists: {
		ksyusha: {name: 'Ксюша', role: 'Парыкмахер'},
		lyudmila: {name: 'Людміла', role: 'Майстар ногцевага сэрвісу'},
		margarita: {name: 'Маргарыта', role: 'Бровіст'},
		oksana: {name: 'Аксана', role: 'Ламімейкер, бровіст'},
		olga: {name: 'Вольга', role: 'Майстар ногцевага сэрвісу, выкладчык'},
	},
	reviews: {
		'ekaterina-2025-08': {
			author: 'Кацярына',
			service: 'Фарбаванне і карэкцыя броваў',
			text: 'Цудоўныя дзяўчаты! Вялікі дзякуй за бровы ☺️ Прывітанне з Перма 🥰',
		},
		'natasha-2025-06': {
			author: 'Natasha',
			service: 'Фарбаванне і карэкцыя броваў',
			text: 'Добры дзень. Была на фарбаванні броваў у Вольгі — ідэальна зрабіла бровы, і колер спадабаўся. Засталася вельмі задаволеная. Рэкамендую майстра!',
		},
	},
	gallery: {
		'brows-01': {
			caption: 'Карэкцыя броваў: увесь працэс, ад пінцэта да фінальнага позірку',
		},
		'lashes-01': {
			caption: 'Ламінаванне вейкаў: натуральны выгіб і выразны позірк',
		},
		'nails-01': {caption: 'Манікюр з пакрыццём і дызайнам'},
		'lashes-02': {caption: 'Ламінаванне вейкаў ад майстра Аксаны'},
		'portrait-01': {caption: 'Вобраз пасля ламінавання вейкаў'},
		'brows-02': {caption: 'Афармленне броваў: форма і колер пад твар'},
		'hair-01': {caption: 'Фарбаванне і ўкладка: бардовы акцэнт'},
		'nails-02': {caption: 'Адценні пакрыцця і дызайн у працы майстра'},
		'lashes-03': {caption: 'Ламінаванне вейкаў: макра-кроп'},
		'portrait-02': {caption: 'Натуральны эфект ламінавання вейкаў'},
		'portrait-03': {caption: 'Праца з бровамі: форма, колер і характар'},
		'studio-01': {caption: 'Атмасфера студыі «Ох Брови»'},
	},
	instagram: {
		'ig-feed-01': {
			caption:
				'Натуральная прыгажосць набірае абароты: акуратнасць важней за «чым больш, тым лепш».',
		},
		'ig-feed-02': {
			caption: 'Ідэальныя бровы ў два крокі: доўгатэрміновая ўкладка і фарбаванне.',
		},
		'ig-feed-03': {caption: 'Прыгожы манікюр — наша ўсё.'},
		'ig-feed-04': {caption: 'Ламінаванне вейкаў: эфект трымаецца да двух месяцаў.'},
		'ig-feed-05': {
			caption: 'У студыі: манікюр і педыкюр, вейкі, поўны комплекс па бровах.',
		},
		'ig-feed-06': {
			caption: 'Ламінаванне вейкаў — працэдура займае 50–60 хвілін.',
		},
		'ig-feed-07': {
			caption: 'Увесь працэс броваў — ад першага руху пінцэта да фінальнага позірку.',
		},
		'ig-feed-08': {caption: 'Калі кліент прыходзіць з запытам «хачу перамен».'},
	},
};
