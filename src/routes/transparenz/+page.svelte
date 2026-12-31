<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import { officesPositions, supervisoryBoard, type Mandate } from '#lib/data/mandate.js';

	// Stand der Angaben auf dieser Seite
	const stand = 'Dezember 2026';

	const now = new Date();
	const nowYM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

	function fmtMonthYear(ym: string) {
		const [y, m] = ym.split('-').map(Number);
		return new Date(y, (m ?? 1) - 1, 1).toLocaleDateString('de-DE', {
			month: 'long',
			year: 'numeric'
		});
	}

	function zeitraum(m: Mandate) {
		if (m.start && m.end) return `${fmtMonthYear(m.start)} – ${fmtMonthYear(m.end)}`;
		if (m.start) return `${m.start <= nowYM ? 'seit' : 'ab'} ${fmtMonthYear(m.start)}`;
		return '';
	}

	// Nur laufende Mandate (ohne Enddatum) gehören in die Übersicht
	const aktuell = (list: Mandate[]) => list.filter((m) => !m.end);
	const mandate = aktuell(officesPositions);
	const gremien = aktuell(supervisoryBoard);

	type Entschaedigung = { mandat: string; posten: [string, string][] };

	// Stand der Zahlen: 31.12.2026 (Entschädigungssatzung der Stadt Braunschweig)
	const monatlich: Entschaedigung[] = [
		{
			mandat: 'Rat der Stadt Braunschweig',
			posten: [
				['Aufwandsentschädigung', '480,00 €'],
				['Fahrkostenpauschale ab Januar 2027', '66,80 €'],
				['Fahrkostenpauschale November und Dezember 2026', '18,00 €']
			]
		},
		{
			mandat: 'Stadtbezirksrat Nördliche Schunter-/Okeraue (322)',
			posten: [
				['Aufwandsentschädigung', '68,00 €'],
				['Zuschlag für den Fraktionsvorsitz', '67,00 €'],
				['Fahrkostenpauschale', '3,50 €']
			]
		}
	];

	const erhalten: Entschaedigung[] = [
		{
			mandat: 'Rat der Stadt Braunschweig',
			posten: [
				['Aufwandsentschädigung', '960,00 €'],
				['Fahrkosten', '36,00 €']
			]
		},
		{
			mandat: 'Stadtbezirksrat Nördliche Schunter-/Okeraue (322)',
			posten: [
				['Aufwandsentschädigung (darin 134,00 € Fraktionsvorsitz)', '270,00 €'],
				['Fahrkosten', '7,00 €']
			]
		},
		{
			mandat: 'Gesellschafterversammlung der Hafenbetriebsgesellschaft Braunschweig mbH',
			posten: [['Aufwandsentschädigung für das Jahr 2026', '93,75 €']]
		},
		{
			mandat: 'Aufsichtsrat der Flughafen Braunschweig-Wolfsburg GmbH',
			posten: [['Sitzungsgeld, anteilig für 2026', '66,66 €']]
		}
	];

	const toc = [
		{ id: 'mandate', label: 'Mandate und Funktionen' },
		{ id: 'gremien', label: 'Gremien und Beteiligungen' },
		{ id: 'einnahmen', label: 'Einnahmen aus den Mandaten' },
		{ id: 'webseite', label: 'Zu dieser Webseite' }
	];

	const technik = [
		{
			titel: 'Betrieb',
			text: 'Die Webseite wird von Jona Ebert betrieben, die Angaben stehen im Impressum.'
		},
		{
			titel: 'Server',
			text: 'Die Server stehen in Deutschland bei Hetzner und werden mit Coolify verwaltet.'
		},
		{
			titel: 'Auslieferung und Schutz',
			text: 'Cloudflare liefert die Seiten aus und schützt sie vor Missbrauch. Das Kontaktformular nutzt auf Wunsch Cloudflare Turnstile gegen Spam.'
		},
		{
			titel: 'Inhalte',
			text: 'Beiträge und Termine pflege ich in einem selbst betriebenen CMS (Strapi). Es läuft ebenfalls bei Hetzner.'
		}
	];
</script>

<div>
	<PageHeader
		eyebrow="Offenlegung"
		title="Transparenz"
		description="Wofür ich gewählt wurde, wo ich mitarbeite und wie diese Webseite entsteht."
	/>

	<p class="mt-fib-21 text-fib-16 text-zinc-600 dark:text-zinc-400">Stand: {stand}</p>

	<div class="mt-fib-21 grid w-full gap-fib-21 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
		<!-- Inhaltsverzeichnis -->
		<aside class="min-w-0 lg:sticky lg:top-fib-89">
			<details class="card w-full min-w-0 p-fib-21 lg:open" open>
				<summary class="cursor-pointer list-none select-none">
					<p class="text-fib-13 tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
						Transparenz
					</p>
					<p class="mt-fib-2 font-semibold text-zinc-950 dark:text-zinc-50">Inhalt</p>
				</summary>

				<nav class="mt-fib-21" aria-label="Inhalt dieser Seite">
					<ul class="grid gap-fib-5">
						{#each toc as item (item.id)}
							<li>
								<a
									href={`#${item.id}`}
									class="block rounded-fib-13 px-fib-13 py-fib-8 text-fib-16 text-zinc-700 transition hover:bg-zinc-100/70 dark:text-zinc-300 dark:hover:bg-zinc-900/40"
								>
									<span class="text-accent">#</span>
									{item.label}
								</a>
							</li>
						{/each}
					</ul>
				</nav>
			</details>
		</aside>

		<div class="grid min-w-0 gap-fib-21">
			<section id="mandate" class="card min-w-0 scroll-mt-fib-89 overflow-hidden p-fib-21">
				<h2 class="section-title section-bar">Mandate und Funktionen</h2>
				<p class="mt-fib-21 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Das sind meine aktuellen Mandate und Funktionen in der Braunschweiger Kommunalpolitik. Den
					ganzen Werdegang gibt es unter <a class="link" href={resolve('/about')}>Über mich</a>.
				</p>

				<ul class="mt-fib-21 grid gap-fib-13">
					{#each mandate as m, idx (idx)}
						<li
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{m.title}</p>
							<p class="mt-fib-2 text-fib-16 text-zinc-600 dark:text-zinc-400">
								{m.company} · {zeitraum(m)}
							</p>
							{#if m.description.length}
								<ul
									class="mt-fib-8 list-disc pl-fib-21 text-fib-16 text-zinc-700 dark:text-zinc-300"
								>
									{#each m.description as d, i (i)}
										<li>{d}</li>
									{/each}
								</ul>
							{/if}
						</li>
					{/each}
				</ul>
			</section>

			<section id="gremien" class="card min-w-0 scroll-mt-fib-89 overflow-hidden p-fib-21">
				<h2 class="section-title section-bar">Gremien und Beteiligungen</h2>
				<p class="mt-fib-21 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Aufsichtsräte, Beiräte und Verbände, in die ich entsandt wurde.
				</p>

				<ul class="mt-fib-21 grid gap-fib-13">
					{#each gremien as m, idx (idx)}
						<li
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{m.title}</p>
							<p class="mt-fib-2 text-fib-16 text-zinc-600 dark:text-zinc-400">{zeitraum(m)}</p>
						</li>
					{/each}
				</ul>
			</section>

			<section id="einnahmen" class="card min-w-0 scroll-mt-fib-89 overflow-hidden p-fib-21">
				<h2 class="section-title section-bar">Einnahmen aus den Mandaten</h2>
				<p class="mt-fib-21 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Das sind die Entschädigungen für meine Mandate nach der Entschädigungssatzung der Stadt
					Braunschweig. Alle Beträge sind brutto.
				</p>

				<h3 class="subsection-title mt-fib-21">Monatlich</h3>
				<ul class="mt-fib-13 grid gap-fib-13">
					{#each monatlich as e (e.mandat)}
						<li
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{e.mandat}</p>
							<dl class="mt-fib-8 grid gap-fib-5 text-fib-16 text-zinc-700 dark:text-zinc-300">
								{#each e.posten as [label, betrag] (label)}
									<div class="flex flex-col gap-fib-2 sm:flex-row sm:justify-between sm:gap-fib-21">
										<dt>{label}</dt>
										<dd class="font-medium tabular-nums sm:shrink-0">{betrag}</dd>
									</div>
								{/each}
							</dl>
						</li>
					{/each}
				</ul>

				<h3 class="subsection-title mt-fib-34">Erhalten im Jahr 2026</h3>
				<p class="mt-fib-13 text-fib-16 text-zinc-600 dark:text-zinc-400">
					Meine Mandate haben im November 2026 begonnen.
				</p>
				<ul class="mt-fib-13 grid gap-fib-13">
					{#each erhalten as e (e.mandat)}
						<li
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{e.mandat}</p>
							<dl class="mt-fib-8 grid gap-fib-5 text-fib-16 text-zinc-700 dark:text-zinc-300">
								{#each e.posten as [label, betrag] (label)}
									<div class="flex flex-col gap-fib-2 sm:flex-row sm:justify-between sm:gap-fib-21">
										<dt>{label}</dt>
										<dd class="font-medium tabular-nums sm:shrink-0">{betrag}</dd>
									</div>
								{/each}
							</dl>
						</li>
					{/each}
				</ul>
			</section>

			<section id="webseite" class="card min-w-0 scroll-mt-fib-89 overflow-hidden p-fib-21">
				<h2 class="section-title section-bar">Zu dieser Webseite</h2>

				<dl class="mt-fib-21 grid gap-fib-13 sm:grid-cols-2">
					{#each technik as t (t.titel)}
						<div
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<dt class="text-fib-13 tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
								{t.titel}
							</dt>
							<dd class="mt-fib-5 text-zinc-800 dark:text-zinc-200">{t.text}</dd>
						</div>
					{/each}
				</dl>

				<h3 class="subsection-title mt-fib-34">Quellen und Lizenzen</h3>
				<ul class="mt-fib-21 list-disc pl-fib-21 leading-relaxed text-zinc-700 dark:text-zinc-300">
					<li>
						Der Quellcode ist offen und steht unter der GNU General Public License v3.0:
						<a
							class="link"
							href="https://github.com/jonaebert/jonaebert.de"
							target="_blank"
							rel="noopener noreferrer external"
						>
							github.com/jonaebert/jonaebert.de
						</a>
					</li>
					<li>
						Die Karte der Stadtbezirke beruht auf den Open GeoData der Stadt Braunschweig (Lizenz
						dl-de/by-2-0, vereinfacht).
					</li>
					<li>
						Die Logos der Organisationen auf „Über mich“ gehören den jeweiligen Inhaber*innen. Fotos
						sind mit ihrer Urheberschaft gekennzeichnet.
					</li>
				</ul>

				<p class="mt-fib-21 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Wie personenbezogene Daten verarbeitet werden, steht in der
					<a class="link" href={resolve('/legal/privacy')}>Datenschutzerklärung</a>. Fehler oder
					Barrieren kannst du
					<a class="link" href={resolve('/contact?barrier=true')}>hier melden</a>.
				</p>

				<h3 class="subsection-title mt-fib-34">Abgabe an die Partei</h3>
				<p class="mt-fib-13 leading-relaxed text-zinc-700 dark:text-zinc-300">
					50 % der Aufwandsentschädigungen und Sitzungsgelder aus meinen Mandaten gebe ich als
					Mandatsbeitrag an den Kreisverband BÜNDNIS 90/DIE GRÜNEN Braunschweig ab. Ausgenommen ist
					die Fahrkostenpauschale im Rat. Die Fahrkostenpauschale im Stadtbezirksrat ist nicht
					ausgenommen.
				</p>
			</section>
		</div>
	</div>
</div>
