export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

const dict = {
	en: {
		'nav.projects': 'Projects',
		'nav.services': 'Services',
		'nav.about': 'About',
		'nav.contact': 'Contact',
		'nav.toggleMenu': 'Toggle menu',
		'nav.services.all': 'All Services',
		'nav.services.repair': 'Repair & Maintenance',
		'nav.services.restoration': 'Restoration',
		'nav.services.modifications': 'Modifications',
		'nav.services.electronic': 'Electronic Development',
		'nav.services.software': 'Software Development',
		'nav.about.about': 'About',
		'nav.about.team': 'Team',

		'home.eyebrow': 'Irregular Instruments',
		'home.heroTitle': 'DIY electronics, from the workbench.',
		'home.heroBody':
			"Build logs, repair notes, and circuit write-ups by Marvin Hauke. When the posts aren't enough, there's also a small repair and development practice for vintage and modern instruments.",
		'home.cta.projects': 'Read the projects',
		'home.cta.services': 'See services',

		'home.latest.title': 'Latest projects',
		'home.latest.all': 'All projects →',
		'home.latest.empty': 'No posts yet — check back soon.',

		'home.services.title': 'Services',
		'home.services.body':
			'Hands-on work on vintage and modern instruments, alongside custom electronics and firmware.',
		'home.services.all': 'All services →',

		'home.contact.title': 'Have an instrument that needs help?',
		'home.contact.body':
			"Whether it's a broken voice card or a half-finished build, drop a line and we can talk it through.",
		'home.contact.cta': 'Get in touch'
	},
	de: {
		'nav.projects': 'Projekte',
		'nav.services': 'Leistungen',
		'nav.about': 'Über',
		'nav.contact': 'Kontakt',
		'nav.toggleMenu': 'Menü umschalten',
		'nav.services.all': 'Alle Leistungen',
		'nav.services.repair': 'Reparatur & Wartung',
		'nav.services.restoration': 'Restaurierung',
		'nav.services.modifications': 'Modifikationen',
		'nav.services.electronic': 'Elektronikentwicklung',
		'nav.services.software': 'Softwareentwicklung',
		'nav.about.about': 'Über',
		'nav.about.team': 'Team',

		'home.eyebrow': 'Irregular Instruments',
		'home.heroTitle': 'DIY-Elektronik direkt von der Werkbank.',
		'home.heroBody':
			'Build Logs, Reparaturnotizen und Schaltungsbeschreibungen von Marvin Hauke. Wenn die Beiträge nicht ausreichen, gibt es außerdem eine kleine Werkstatt für Reparatur und Entwicklung — für klassische und moderne Instrumente.',
		'home.cta.projects': 'Projekte lesen',
		'home.cta.services': 'Leistungen ansehen',

		'home.latest.title': 'Neueste Projekte',
		'home.latest.all': 'Alle Projekte →',
		'home.latest.empty': 'Noch keine Beiträge — schau bald wieder vorbei.',

		'home.services.title': 'Leistungen',
		'home.services.body':
			'Handwerkliche Arbeit an klassischen und modernen Instrumenten, dazu individuelle Elektronik und Firmware.',
		'home.services.all': 'Alle Leistungen →',

		'home.contact.title': 'Braucht dein Instrument Hilfe?',
		'home.contact.body':
			'Ob defekte Voice Card oder halbfertiger Build — schreib mir kurz, dann schauen wir uns das gemeinsam an.',
		'home.contact.cta': 'Kontakt aufnehmen'
	}
} as const satisfies Record<Locale, Record<string, string>>;

export type TranslationKey = keyof (typeof dict)['en'];

export function translate(locale: Locale, key: TranslationKey): string {
	return dict[locale][key] ?? dict.en[key];
}
