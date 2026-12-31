// Ämter, Mandate und Gremien von Jona Ebert (gemeinsame Quelle für „Über mich“ und „Transparenz“)
export type Mandate = {
	title: string;
	company: string;
	start: string;
	end: string;
	description: string[];
	skills: string[];
	image: string;
	link: string;
};

export const officesPositions: Mandate[] = [
	{
		title: 'Ratsmitglied im Rat der Stadt Braunschweig',
		company: 'Stadt Braunschweig',
		start: '2026-11',
		end: '',
		description: [
			'Umwelt- und Grünflächenausschuss',
			'Ausschuss für Feuerwehr, Katastrophenschutz und Ordnung'
		],
		skills: [],
		image: 'logo_stadt_braunschweig.webp',
		link: 'https://braunschweig.de'
	},
	{
		title: 'Stadtbezirksratsmitglied im Stadtbezirksrat Nördliche Schunter-/Okeraue (322)',
		company: 'Stadt Braunschweig',
		start: '2026-11',
		end: '',
		description: ['Stadtbezirke: Wenden, Veltenhof, Thune, Rühme & Harxbüttel'],
		skills: [],
		image: 'logo_stadt_braunschweig.webp',
		link: 'https://braunschweig.de'
	},
	{
		title:
			'Fraktionsvorsitzende*r der Fraktion BÜNDNIS 90/DIE GRÜNEN im Stadtbezirksrat Nördliche Schunter-/Okeraue (322)',
		company: 'BÜNDNIS 90/DIE GRÜNEN Braunschweig',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_gruene.svg',
		link: 'https://gruenebs.de/'
	},
	{
		title: 'Bürger*inmitglied im Umwelt- und Grünflächenausschuss des Rates der Stadt Braunschweig',
		company: 'Stadt Braunschweig',
		start: '2025-04',
		end: '2026-11',
		description: [],
		skills: [],
		image: 'logo_stadt_braunschweig.webp',
		link: 'https://braunschweig.de'
	}
];

export const supervisoryBoard: Mandate[] = [
	{
		title: 'Aufsichtsrat der Flughafen Braunschweig-Wolfsburg GmbH',
		company: 'Flughafen Braunschweig-Wolfsburg GmbH',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_flughafen_bs_wob.webp',
		link: 'https://www.fhbwe.de'
	},
	{
		title: 'Gesellschafterversammlung der Hafenbetriebsgesellschaft Braunschweig mbH',
		company: 'Hafenbetriebsgesellschaft Braunschweig mbH',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_hafen_braunschweig.webp',
		link: 'https://www.braunschweig-hafen.de'
	},
	{
		title: 'Mitgliederversammlung der Forschungsflughafen Braunschweig e. V. (Stellvertretung)',
		company: 'Forschungsflughafen Braunschweig e. V.',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_forschungsflughafen.webp',
		link: ''
	},
	{
		title: 'Fluglärmkommission',
		company: 'Fluglärmkommission',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_stadt_braunschweig.webp',
		link: ''
	},
	{
		title: 'Beirat des Naturparks Elm-Lappwald',
		company: 'Naturpark Elm-Lappwald',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_stadt_braunschweig.webp',
		link: ''
	},
	{
		title: 'Verbandsversammlung Wasserverband Mittlere Oker (Stellvertretung)',
		company: 'Wasserverband Mittlere Oker',
		start: '2026-11',
		end: '',
		description: [],
		skills: [],
		image: 'logo_stadt_braunschweig.webp',
		link: ''
	}
];
