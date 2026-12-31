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

	<p class="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Stand: {stand}</p>

	<div class="mt-6 grid w-full gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
		<!-- Inhaltsverzeichnis -->
		<aside class="min-w-0 lg:sticky lg:top-24">
			<details class="card w-full min-w-0 p-4 lg:open" open>
				<summary class="cursor-pointer list-none select-none">
					<p class="text-xs tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
						Transparenz
					</p>
					<p class="mt-0.5 font-semibold text-zinc-950 dark:text-zinc-50">Inhalt</p>
				</summary>

				<nav class="mt-4" aria-label="Inhalt dieser Seite">
					<ul class="grid gap-1.5">
						{#each toc as item (item.id)}
							<li>
								<a
									href={`#${item.id}`}
									class="block rounded-xl px-3 py-2 text-sm text-zinc-700 transition hover:bg-zinc-100/70 dark:text-zinc-300 dark:hover:bg-zinc-900/40"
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

		<div class="grid min-w-0 gap-6">
			<section id="mandate" class="card min-w-0 scroll-mt-28 overflow-hidden p-5 sm:p-6">
				<h2 class="section-title section-bar">Mandate und Funktionen</h2>
				<p class="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Das sind meine aktuellen Mandate und Funktionen in der Braunschweiger Kommunalpolitik. Den
					ganzen Werdegang gibt es unter <a class="link" href={resolve('/about')}>Über mich</a>.
				</p>

				<ul class="mt-5 grid gap-3">
					{#each mandate as m, idx (idx)}
						<li
							class="rounded-xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{m.title}</p>
							<p class="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
								{m.company} · {zeitraum(m)}
							</p>
							{#if m.description.length}
								<ul class="mt-2 list-disc pl-5 text-sm text-zinc-700 dark:text-zinc-300">
									{#each m.description as d, i (i)}
										<li>{d}</li>
									{/each}
								</ul>
							{/if}
						</li>
					{/each}
				</ul>
			</section>

			<section id="gremien" class="card min-w-0 scroll-mt-28 overflow-hidden p-5 sm:p-6">
				<h2 class="section-title section-bar">Gremien und Beteiligungen</h2>
				<p class="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Aufsichtsräte, Beiräte und Verbände, in die ich entsandt wurde.
				</p>

				<ul class="mt-5 grid gap-3">
					{#each gremien as m, idx (idx)}
						<li
							class="rounded-xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{m.title}</p>
							<p class="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{zeitraum(m)}</p>
						</li>
					{/each}
				</ul>
			</section>

			<section id="einnahmen" class="card min-w-0 scroll-mt-28 overflow-hidden p-5 sm:p-6">
				<h2 class="section-title section-bar">Einnahmen aus den Mandaten</h2>
				<p class="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Das sind die Entschädigungen für meine Mandate nach der Entschädigungssatzung der Stadt
					Braunschweig. Alle Beträge sind brutto.
				</p>

				<h3 class="subsection-title mt-6">Monatlich</h3>
				<ul class="mt-3 grid gap-3">
					{#each monatlich as e (e.mandat)}
						<li
							class="rounded-xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{e.mandat}</p>
							<dl class="mt-2 grid gap-1 text-sm text-zinc-700 dark:text-zinc-300">
								{#each e.posten as [label, betrag] (label)}
									<div class="flex justify-between gap-4">
										<dt>{label}</dt>
										<dd class="shrink-0 font-medium tabular-nums">{betrag}</dd>
									</div>
								{/each}
							</dl>
						</li>
					{/each}
				</ul>

				<h3 class="subsection-title mt-8">Erhalten im Jahr 2026</h3>
				<p class="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
					Meine Mandate haben im November 2026 begonnen.
				</p>
				<ul class="mt-3 grid gap-3">
					{#each erhalten as e (e.mandat)}
						<li
							class="rounded-xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<p class="font-medium text-zinc-950 dark:text-zinc-50">{e.mandat}</p>
							<dl class="mt-2 grid gap-1 text-sm text-zinc-700 dark:text-zinc-300">
								{#each e.posten as [label, betrag] (label)}
									<div class="flex justify-between gap-4">
										<dt>{label}</dt>
										<dd class="shrink-0 font-medium tabular-nums">{betrag}</dd>
									</div>
								{/each}
							</dl>
						</li>
					{/each}
				</ul>
			</section>

			<section id="webseite" class="card min-w-0 scroll-mt-28 overflow-hidden p-5 sm:p-6">
				<h2 class="section-title section-bar">Zu dieser Webseite</h2>

				<dl class="mt-5 grid gap-3 sm:grid-cols-2">
					{#each technik as t (t.titel)}
						<div
							class="rounded-xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<dt class="text-xs tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
								{t.titel}
							</dt>
							<dd class="mt-1 text-zinc-800 dark:text-zinc-200">{t.text}</dd>
						</div>
					{/each}
				</dl>

				<h3 class="subsection-title mt-8">Quellen und Lizenzen</h3>
				<ul class="mt-4 list-disc pl-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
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

				<p class="mt-6 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Wie personenbezogene Daten verarbeitet werden, steht in der
					<a class="link" href={resolve('/legal/privacy')}>Datenschutzerklärung</a>. Fehler oder
					Barrieren kannst du
					<a class="link" href={resolve('/contact?barrier=true')}>hier melden</a>.
				</p>

				<h3 class="subsection-title mt-8">Abgabe an die Partei</h3>
				<p class="mt-3 leading-relaxed text-zinc-700 dark:text-zinc-300">
					50 % der Aufwandsentschädigungen und Sitzungsgelder aus meinen Mandaten gebe ich als
					Mandatsbeitrag an den Kreisverband BÜNDNIS 90/DIE GRÜNEN Braunschweig ab. Ausgenommen ist
					die Fahrkostenpauschale im Rat. Die Fahrkostenpauschale im Stadtbezirksrat ist nicht
					ausgenommen.
				</p>
			</section>
		</div>
	</div>
</div>
