<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import { name, address, contact, uri } from '#lib/store.js';

	const social = [
		{
			label: 'Bluesky',
			handle: '@jonaebertbs.bsky.social',
			privacyUrl: 'https://bsky.social/about/support/privacy-policy'
		},
		{
			label: 'Facebook',
			handle: '@jonaebertbs',
			privacyUrl: 'https://www.facebook.com/privacy/policy/'
		},
		{
			label: 'GitHub',
			handle: '@jonaebert',
			privacyUrl: 'https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement'
		},
		{
			label: 'Instagram',
			handle: '@jonaebertbs',
			privacyUrl: 'https://privacycenter.instagram.com/policy'
		},
		{
			label: 'LinkedIn',
			handle: '@jonaebert',
			privacyUrl: 'https://www.linkedin.com/legal/privacy-policy'
		},
		{
			label: 'Mastodon',
			handle: '@jonaebertbs@mastodon.social',
			privacyUrl: 'https://mastodon.social/privacy-policy'
		},
		{
			label: 'Threads',
			handle: '@jonaebertbs',
			privacyUrl: 'https://privacycenter.instagram.com/policy'
		},
		{
			label: 'TikTok',
			handle: '@jonaebertbs',
			privacyUrl: 'https://www.tiktok.com/legal/page/eea/privacy-policy/en'
		},
		{
			label: 'W Social',
			handle: '@jonaebertbs.wsocial.eu',
			privacyUrl: 'https://wsocial.eu/public/privacy-notice'
		},
		{ label: 'YouTube', handle: '@jonaebert', privacyUrl: 'https://policies.google.com/privacy' }
	];

	const toc = [
		{ id: 'intro', label: 'Einleitung' },
		{ id: 'controller', label: 'Verantwortliche Stelle' },
		{ id: 'rights', label: 'Ihre Rechte (DSGVO)' },
		{ id: 'deletion', label: 'Löschung von Daten' },
		{ id: 'hosting', label: 'Webhosting' },
		{ id: 'cdn', label: 'CDN (Cloudflare)' },
		{ id: 'contact', label: 'Kontaktaufnahme' },
		{ id: 'content-services', label: 'Content-Dienste' },
		{ id: 'social', label: 'Soziale Netzwerke' },
		{ id: 'local-storage', label: 'Lokale Speicherung' },
		{ id: 'security', label: 'Sicherheitsmaßnahmen' },
		{ id: 'updates', label: 'Aktualität & Änderungen' }
	];
</script>

<svelte:head>
	<meta name="robots" content="index,follow" />
	<link rel="canonical" href={uri.url.href} />
</svelte:head>

<div>
	<PageHeader eyebrow="Rechtliches" title="Datenschutz" />

	<!-- Layout: TOC + Content -->
	<div class="mt-fib-21 grid w-full gap-fib-21 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
		<!-- TOC -->
		<aside class="lg:sticky lg:top-fib-89 min-w-0">
			<details class="card w-full min-w-0 p-fib-21 lg:open" open>
				<summary class="cursor-pointer select-none list-none">
					<div class="flex items-center justify-between gap-fib-13">
						<div>
							<p class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
								Datenschutzerklärung
							</p>
							<p class="mt-fib-2 font-semibold text-zinc-950 dark:text-zinc-50">Inhalt</p>
						</div>
					</div>
				</summary>

				<nav aria-label="Inhaltsverzeichnis" class="mt-fib-21">
					<ul class="grid gap-fib-5">
						{#each toc as item, idx (idx)}
							<li>
								<a
									href={`#${item.id}`}
									class="block rounded-fib-13 px-fib-13 py-fib-8 text-fib-16 text-zinc-700 hover:bg-zinc-100/70 dark:text-zinc-300 dark:hover:bg-zinc-900/40 break-all"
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

		<!-- Content -->
		<div class="grid gap-fib-21 min-w-0">
			<!-- Intro -->
			<section id="intro" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<p class="leading-relaxed text-zinc-700 dark:text-zinc-300">
					Mit dieser Datenschutzerklärung möchten wir Sie über Art, Umfang und Zweck der
					Verarbeitung von personenbezogenen Daten (im Folgenden auch nur als „Daten“ bezeichnet)
					aufklären. Personenbezogene Daten sind alle Daten, die einen persönlichen Bezug zu Ihnen
					aufweisen, z. B. Name, Adresse, E-Mail-Adresse oder Ihr Nutzerverhalten. Die
					Datenschutzerklärung gilt für alle von uns vorgenommenen Daten-Verarbeitungsvorgänge
					sowohl im Rahmen unserer Kerntätigkeit als auch für die von uns vorgehaltenen
					Online-Medien.
				</p>
			</section>

			<!-- Controller -->
			<section id="controller" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Wer bei uns für die Datenverarbeitung verantwortlich ist</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Verantwortlich für die Datenverarbeitung ist:
				</p>

				<div
					class="mt-fib-21 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
				>
					<p class="font-medium text-zinc-950 dark:text-zinc-50">{name}</p>
					<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
						{address.street}<br />
						{address.zipcode}
						{address.city}<br />
						{address.country}
					</p>

					<div class="mt-fib-21 flex flex-wrap gap-x-fib-21 gap-y-fib-8 text-fib-16">
						<a class="link tap-y inline-flex items-center break-all" href={`mailto:${contact.mail}`}>
							{contact.mail}
						</a>

						<a class="link tap-y inline-flex items-center break-all" href={resolve('/legal/imprint')}>
							{uri.url.protocol}//{uri.url.host}/legal/imprint
						</a>
					</div>
				</div>
			</section>

			<!-- Rights -->
			<section id="rights" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<div class="flex items-start justify-between gap-fib-21">
					<h2 class="section-title section-bar">Ihre Rechte nach der DSGVO</h2>
					<span
						class="hidden sm:inline-flex rounded-full px-fib-13 py-fib-5 text-fib-13 ring-1 ring-inset ring-accent/40 text-accent"
					>
						Betroffenenrechte
					</span>
				</div>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Nach der DSGVO stehen Ihnen die nachfolgend aufgeführten Rechte zu, die Sie jederzeit bei
					dem unter <a href="#controller" class="link">Verantwortliche Stelle</a> genannten Verantwortlichen
					geltend machen können:
				</p>

				<ul class="mt-fib-21 grid gap-fib-13">
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="font-semibold text-zinc-950 dark:text-zinc-50">Recht auf Auskunft</div>
						<div class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht, von uns Auskunft darüber zu verlangen, ob und welche Daten wir
							von Ihnen verarbeiten.
						</div>
					</li>
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="font-semibold text-zinc-950 dark:text-zinc-50">Recht auf Berichtigung</div>
						<div class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht, die Berichtigung unrichtiger oder die Vervollständigung
							unvollständiger Daten zu verlangen.
						</div>
					</li>
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="font-semibold text-zinc-950 dark:text-zinc-50">Recht auf Löschung</div>
						<div class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht, die Löschung Ihrer Daten zu verlangen.
						</div>
					</li>
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="font-semibold text-zinc-950 dark:text-zinc-50">Recht auf Einschränkung</div>
						<div class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Sie haben in bestimmten Fällen das Recht zu verlangen, dass wir Ihre Daten nur noch
							eingeschränkt bearbeiten.
						</div>
					</li>
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="font-semibold text-zinc-950 dark:text-zinc-50">
							Recht auf Datenübertragbarkeit
						</div>
						<div class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht zu verlangen, dass wir Ihnen oder einem anderen Verantwortlichen
							Ihre Daten in einem strukturierten, gängigen und maschinenlesbaren Format übermitteln.
						</div>
					</li>
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="font-semibold text-zinc-950 dark:text-zinc-50">Beschwerderecht</div>
						<div class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Zuständig ist die
							Aufsichtsbehörde Ihres üblichen Aufenthaltsortes, Ihres Arbeitsplatzes oder des Sitzes
							der verantwortlichen Stelle. Für uns ist das die Landesbeauftragte für den Datenschutz
							Niedersachsen, Prinzenstraße 5, 30159 Hannover.
						</div>
					</li>
				</ul>

				<div class="mt-fib-21 grid gap-fib-21 sm:grid-cols-2">
					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<h3 class="subsection-title">Widerrufsrecht</h3>
						<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht, die von Ihnen erteilte Einwilligung zur Datenverarbeitung
							jederzeit zu widerrufen.
						</p>
					</div>

					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<h3 class="subsection-title">Widerspruchsrecht</h3>
						<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
							Sie haben das Recht, jederzeit gegen die Verarbeitung Ihrer Daten, die wir auf unser
							berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO stützen, Widerspruch
							einzulegen. Sofern Sie von Ihrem Widerspruchsrecht Gebrauch machen, bitten wir Sie um
							die Darlegung der Gründe.
						</p>
					</div>
				</div>

				<div
					class="mt-fib-21 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
				>
					<p class="font-semibold text-zinc-950 dark:text-zinc-50">
						Unabhängig vom vorstehend Gesagten haben Sie jederzeit das Recht, der Verarbeitung Ihrer
						personenbezogenen Daten für Zwecke der Werbung und Datenanalyse zu widersprechen.
					</p>
					<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
						Ihren Widerspruch richten Sie bitte an die oben angegebene Kontaktadresse des
						Verantwortlichen.
					</p>
				</div>
			</section>

			<!-- Deletion -->
			<section id="deletion" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Wann löschen wir Ihre Daten?</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wir löschen Ihre Daten dann, wenn wir diese nicht mehr brauchen oder Sie uns dies
					vorgeben. Das bedeutet, dass – sofern sich aus den einzelnen Datenschutzhinweisen dieser
					Datenschutzerklärung nichts anderes ergibt – wir Ihre Daten löschen,
				</p>

				<ul class="mt-fib-21 grid gap-fib-13">
					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<p class="text-zinc-700 dark:text-zinc-300">
							wenn der Zweck der Datenverarbeitung weggefallen ist und damit die jeweilige
							Rechtsgrundlage nicht mehr besteht, also bspw.
						</p>
						<ul class="mt-fib-13 list-disc pl-fib-21 text-zinc-700 dark:text-zinc-300">
							<li class="mt-fib-5">
								nach Beendigung der zwischen uns bestehenden vertraglichen oder mitgliedschaftlichen
								Beziehungen (Art. 6 Abs. 1 lit. b DSGVO) oder
							</li>
							<li class="mt-fib-5">
								nach Wegfall unseres berechtigten Interesses an der weiteren Verarbeitung oder
								Speicherung Ihrer Daten (Art. 6 Abs. 1 lit. f DSGVO),
							</li>
						</ul>
					</li>

					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<p class="text-zinc-700 dark:text-zinc-300">
							wenn Sie von Ihrem Widerrufsrecht Gebrauch machen und keine anderweitige gesetzliche
							Rechtsgrundlage für die Verarbeitung im Sinne von Art. 6 Abs. 1 lit. b–f DSGVO
							eingreift,
						</p>
					</li>

					<li
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<p class="text-zinc-700 dark:text-zinc-300">
							wenn Sie von Ihrem Widerspruchsrecht Gebrauch machen und der Löschung keine zwingenden
							schutzwürdigen Gründe entgegenstehen.
						</p>
					</li>
				</ul>
			</section>

			<!-- Hosting -->
			<section id="hosting" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Webhosting</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wir bedienen uns zum Vorhalten unserer Internetseiten eines Anbieters, auf dessen Server
					unsere Internetseiten gespeichert und für den Abruf im Internet verfügbar gemacht werden
					(Hosting). Die von uns angemieteten Server befinden sich ausschließlich innerhalb
					Deutschlands. Hierbei können von dem Anbieter
				</p>

				<ul class="mt-fib-21 list-disc pl-fib-21 text-zinc-700 dark:text-zinc-300">
					<li>das Datum und die Uhrzeit des Zugriffs auf unsere Internetseite</li>
					<li>Zeitzonendifferenz zur Greenwich Mean Time (GMT)</li>
					<li>Zugriffsstatus (HTTP-Status)</li>
					<li>die übertragene Datenmenge</li>
					<li>Ihre IP-Adresse</li>
					<li>der Internet-Service-Provider des zugreifenden Systems</li>
					<li>der von Ihnen verwendete Browsertyp und dessen Version</li>
					<li>das von Ihnen verwendete Betriebssystem</li>
					<li>die Internetseite, von welcher Sie ggf. auf unsere Internetseite gelangt sind</li>
					<li>die Seiten bzw. Unterseiten, welche Sie auf unserer Internetseite besuchen</li>
				</ul>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					protokolliert werden. Die vorgenannten Daten werden als Logfiles auf den Servern unseres
					Anbieters gespeichert. Dies ist erforderlich, um die Stabilität und Sicherheit des
					Betriebs unserer Internetseite zu gewährleisten.
				</p>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Auf unserem Server schreibt der vorgeschaltete Proxy Zugriffsprotokolle. Darin stehen Ihre
					vollständige IP-Adresse, der Zeitpunkt des Zugriffs, das Herkunftsland, die Kennung Ihres
					Browsers, die Seite, von der Sie kommen, und die aufgerufene Adresse. Die Zugriffs- und
					Fehlerprotokolle des Proxys werden automatisch nach spätestens 14 Tagen gelöscht.
				</p>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Zum Schutz vor Angriffen ist am Proxy zusätzlich CrowdSec eingebunden. Es liest diese
					Protokolle und prüft eingehende Anfragen anhand der IP-Adresse. Bei auffälligen Zugriffen
					wird die IP-Adresse für einige Stunden gesperrt. Die zugehörigen Alarme mit IP-Adresse
					liegen in einer Datenbank auf einem weiteren eigenen Server. Dort bleibt eine begrenzte
					Anzahl von Alarmen (5.000) erhalten, danach wird der jeweils älteste gelöscht.
				</p>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Zusätzlich meldet CrowdSec auffällige IP-Adressen (mit Zeitpunkt und Art des Vorfalls) an
					den zentralen Dienst der CrowdSec SAS, 20 rue Maurice Arnoux, 92120 Montrouge, Frankreich.
					Damit schützen wir unsere Systeme und tragen zum Schutz anderer Betreiber bei. Rechtsgrundlage
					ist unser berechtigtes Interesse an der Sicherheit des Betriebs (Art. 6 Abs. 1 lit. f
					DSGVO). Nach Angaben von CrowdSec werden gemeldete IP-Adressen in der Regel bis zu drei
					Monate identifizierbar gespeichert und danach schrittweise unkenntlich gemacht; in
					bestimmten Fällen (etwa für Nachanalysen von Vorfällen) kann die Speicherung länger
					dauern. Weitere
					Informationen finden Sie in der
					<a
						class="link"
						href="https://crowdsec.net/privacy-policy"
						target="_blank"
						rel="noopener noreferrer">Datenschutzerklärung von CrowdSec</a
					>.
				</p>

				<div class="mt-fib-21 grid gap-fib-21 sm:grid-cols-2">
					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
							Betroffene Daten
						</div>
						<ul class="mt-fib-8 list-disc pl-fib-21 text-zinc-700 dark:text-zinc-300">
							<li>Inhaltsdaten (bspw. Posts, Fotos, Videos)</li>
							<li>Nutzungsdaten (bspw. Zugriffszeiten, angeklickte Webseiten)</li>
							<li>Kommunikationsdaten (bspw. Geräteinfos, IP-Adresse)</li>
						</ul>
					</div>

					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
							Einordnung
						</div>
						<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
							<strong>Betroffene Personen:</strong> Nutzer unserer Internetpräsenz<br />
							<strong>Verarbeitungszweck:</strong> Ausspielen der Internetseiten, Gewährleistung des
							Betriebs<br />
							<strong>Rechtsgrundlage:</strong> Berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO
						</p>
					</div>
				</div>

				<div
					class="mt-fib-21 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
				>
					<p class="font-semibold text-zinc-950 dark:text-zinc-50">
						Von uns beauftragter Webhoster
					</p>
					<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
						<strong>Hetzner Online GmbH</strong><br />
						Industriestr. 25, 91710 Gunzenhausen
					</p>
					<div class="mt-fib-13 flex flex-wrap gap-x-fib-21 gap-y-fib-8 text-fib-16">
						<a
							class="link tap-y inline-flex items-center break-all"
							href="https://www.hetzner.de/"
							target="_blank"
							rel="noopener noreferrer"
						>
							Internetseite
						</a>
						<a
							class="link tap-y inline-flex items-center break-all"
							href="https://www.hetzner.de/rechtliches/datenschutz"
							target="_blank"
							rel="noopener noreferrer"
						>
							Datenschutzerklärung
						</a>
					</div>
				</div>
			</section>

			<!-- CDN -->
			<section id="cdn" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Content-Delivery-Network</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wir benutzen zum Ausspielen unserer Internetseiten ein Content-Delivery-Network (CDN). Ein
					CDN ist ein Netz regional verteilter und über das Internet verbundener Server.
				</p>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wir möchten Sie darauf hinweisen, dass je nach Sitzland des unten genannten
					Diensteanbieters die über den Dienst erfassten Daten außerhalb des Raumes der Europäischen
					Union übertragen und verarbeitet werden können.
				</p>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Cloudflare, Inc. hat seinen Sitz in den USA. Nach Angaben von Cloudflare stützt sich die
					Übermittlung dorthin auf die Zertifizierung unter dem EU-US Data Privacy Framework
					(Angemessenheitsbeschluss der EU-Kommission). Entfällt diese Zertifizierung, gelten
					EU-Standardvertragsklauseln. Protokolldaten mit IP-Adressen verarbeitet Cloudflare nach
					eigenen Angaben für einen begrenzten Zeitraum, Einzelheiten stehen in der verlinkten
					Datenschutzerklärung. Wir nutzen Cloudflare zur Auslieferung und zur Absicherung der
					Internetseiten, nicht zur Analyse Ihres Nutzerverhaltens.
				</p>

				<div class="mt-fib-21 grid gap-fib-21 sm:grid-cols-2">
					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
							Betroffene Daten
						</div>
						<ul class="mt-fib-8 list-disc pl-fib-21 text-zinc-700 dark:text-zinc-300">
							<li>Inhaltsdaten (bspw. Posts, Fotos, Videos)</li>
							<li>Nutzungsdaten (bspw. Zugriffszeiten, angeklickte Webseiten)</li>
							<li>Kommunikationsdaten (bspw. Geräteinfos, IP-Adresse)</li>
						</ul>
					</div>

					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
							Einordnung
						</div>
						<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
							<strong>Verarbeitungszweck:</strong> Auslieferung, Absicherung und technische
							Optimierung der Internetseiten, Analyse von Fehlern<br />
							<strong>Rechtsgrundlage:</strong> Berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO
						</p>
					</div>
				</div>

				<div
					class="mt-fib-21 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
				>
					<p class="font-semibold text-zinc-950 dark:text-zinc-50">
						Eingesetzter CDN-Dienstleister
					</p>

					<div class="mt-fib-13">
						<p class="font-medium text-zinc-950 dark:text-zinc-50">Cloudflare</p>
						<p class="mt-fib-5 text-zinc-700 dark:text-zinc-300">
							Diensteanbieter: Cloudflare Inc., 101 Townsend St., San Francisco, CA 94107, United
							States
						</p>

						<div class="mt-fib-13 flex flex-wrap gap-x-fib-21 gap-y-fib-8 text-fib-16">
							<a
								class="link tap-y inline-flex items-center break-all"
								href="https://www.cloudflare.com/"
								target="_blank"
								rel="noopener noreferrer">Internetseite</a
							>
							<a
								class="link tap-y inline-flex items-center break-all"
								href="https://www.cloudflare.com/privacypolicy/"
								target="_blank"
								rel="noopener noreferrer">Datenschutzerklärung</a
							>
							<a
								class="link tap-y inline-flex items-center break-all"
								href="https://blog.cloudflare.com/what-cloudflare-logs/"
								target="_blank"
								rel="noopener noreferrer">Umfang der Datenerfassung</a
							>
						</div>
					</div>
				</div>
			</section>

			<!-- Contact -->
			<section id="contact" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Kontaktaufnahme</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Soweit Sie uns über E-Mail, Soziale Medien, Telefon, Fax, Post, unser Kontaktformular oder
					sonstwie ansprechen und uns hierbei personenbezogene Daten wie Ihren Namen, Ihre
					Telefonnummer oder Ihre E-Mail-Adresse zur Verfügung stellen oder weitere Angaben zu Ihrer
					Person oder Ihrem Anliegen machen, verarbeiten wir diese Daten zur Beantwortung Ihrer
					Anfrage.
				</p>

				<!-- Turnstile Hinweis -->
				<div
					id="spam-schutz"
					class="mt-fib-21 scroll-mt-28 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
				>
					<p class="font-semibold text-zinc-950 dark:text-zinc-50">
						Spam-Schutz im Kontaktformular
					</p>

					<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
						Zum Schutz vor automatisierten Anfragen (Spam) nutzen wir <strong
							>Cloudflare Turnstile</strong
						>. Turnstile wird nicht beim bloßen Aufruf der Kontaktseite geladen, sondern erst, wenn Sie
						im Kontaktformular auf „Sicherheitsbestätigung laden“ klicken. Ohne diesen Klick
						werden keine Daten an Cloudflare übermittelt. Nach dem Klick verarbeitet Turnstile
						technische Informationen (z.&nbsp;B. IP-Adresse, Browser-/Geräteinformationen sowie
						Zeitstempel), um menschliche von automatisierten Anfragen zu unterscheiden und
						Missbrauch zu verhindern. Wenn Sie das nicht möchten, können Sie uns stattdessen direkt
						per E-Mail schreiben.
					</p>

					<p class="mt-fib-13 text-zinc-700 dark:text-zinc-300">
						<strong>Rechtsgrundlage:</strong> Ihre Einwilligung durch den Klick auf „Sicherheitsbestätigung
						laden“, Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG, soweit auf Ihrem Endgerät
						gespeichert oder darauf zugegriffen wird. Die Einwilligung können Sie jederzeit mit Wirkung
						für die Zukunft widerrufen, indem Sie die Seite verlassen bzw. neu laden; die
						Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt. Zur Übermittlung
						in die USA siehe den Hinweis zu Cloudflare im Abschnitt Content-Delivery-Network.
					</p>

					<p class="mt-fib-13 text-zinc-700 dark:text-zinc-300">
						<strong>Dienstanbieter:</strong> Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107,
						United States
					</p>

					<div class="mt-fib-13 flex flex-wrap gap-x-fib-21 gap-y-fib-8 text-fib-16">
						<a
							class="link tap-y inline-flex items-center break-all"
							href="https://www.cloudflare.com/"
							target="_blank"
							rel="noopener noreferrer"
						>
							Internetseite
						</a>
						<a
							class="link tap-y inline-flex items-center break-all"
							href="https://www.cloudflare.com/privacypolicy/"
							target="_blank"
							rel="noopener noreferrer"
						>
							Datenschutzerklärung
						</a>
					</div>
				</div>

				<div class="mt-fib-21 grid gap-fib-21 sm:grid-cols-2">
					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
							Betroffene Daten
						</div>
						<ul class="mt-fib-8 list-disc pl-fib-21 text-zinc-700 dark:text-zinc-300">
							<li>Bestandsdaten (bspw. Namen, Adressen)</li>
							<li>Kontaktdaten (bspw. E-Mail-Adresse, Telefonnummer, Postanschrift)</li>
							<li>Inhaltsdaten (Texte, Fotos, Videos)</li>
						</ul>
					</div>

					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
							Einordnung
						</div>
						<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
							<strong>Betroffene Personen:</strong> Besucher*innen der Internetseite und
							Absender*innen von Nachrichten<br />
							<strong>Verarbeitungszweck:</strong> Kommunikation und Beantwortung von
							Kontaktanfragen<br />
							<strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO sowie berechtigtes Interesse,
							Art. 6 Abs. 1 lit. f DSGVO
						</p>
					</div>
				</div>

				<div
					class="mt-fib-21 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
				>
					<h3 class="subsection-title">Angaben zu dem von uns genutzten Drittanbieter</h3>
					<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
						Das Kontaktformular übermittelt Daten an eine selbstgehostete Instanz von n8n bei
						Hetzner. Von dort werden sie per E-Mail über IONOS an unser Postfach weitergeleitet und
						dort in einem eigenen Ordner gespeichert. In diesem Ordner werden Nachrichten nach 12
						Monaten automatisch gelöscht. Weiteren Schriftwechsel bewahren wir auf, solange er für
						die Bearbeitung und mögliche Rückfragen erforderlich ist, und löschen ihn danach oder
						auf Ihren Wunsch hin. n8n speichert erfolgreich weitergeleitete Nachrichten nicht. Nur
						wenn die Weiterleitung fehlschlägt, bleibt der Durchlauf samt Formulardaten zur
						Fehlerbehebung in der Regel etwa 14 Tage gespeichert.
					</p>

					<div class="mt-fib-13">
						<a
							class="link tap-y inline-flex items-center break-all"
							href="https://www.hetzner.de/rechtliches/datenschutz"
							target="_blank"
							rel="noopener noreferrer"
						>
							Zur Datenschutzerklärung von Hetzner
						</a>
					</div>

					<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
						Für den E-Mail-Versand und das Postfach nutzen wir IONOS SE, Elgendorfer Str. 57, 56410
						Montabaur. Mit IONOS besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
					</p>
					<div class="mt-fib-13">
						<a
							class="link tap-y inline-flex items-center break-all"
							href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/"
							target="_blank"
							rel="noopener noreferrer"
						>
							Zur Datenschutzerklärung von IONOS
						</a>
					</div>
				</div>
			</section>

			<!-- Content services -->
			<section id="content-services" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Content-Dienste</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Bilder, Schriftarten und die Karte der Stadtbezirke werden von unseren eigenen Servern
					ausgeliefert. Wir binden keine Videos, Musik, Schriftarten oder Kartendienste von
					Drittanbietern ein. Beim Abruf wird Ihre IP-Adresse nur im Rahmen der oben beschriebenen
					Dienste (Hosting und Content-Delivery-Network) verarbeitet.
				</p>

				<div class="mt-fib-21 grid gap-fib-21">
					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<p class="font-semibold text-zinc-950 dark:text-zinc-50">Strapi</p>
						<p class="mt-fib-8 text-zinc-700 dark:text-zinc-300">
							Für die redaktionelle Verwaltung und Ausspielung von Blogbeiträgen sowie weiteren
							multimedialen Inhalten verwenden wir das Content-Management-System (CMS) von Strapi.
							Es handelt sich um eine selbst betriebene, bei Hetzner (Deutschland) betriebene
							Installation. Eine Übermittlung personenbezogener Daten an Strapi oder Dritte findet
							im Rahmen der CMS-Verwendung nicht statt.
						</p>
					</div>
				</div>
			</section>

			<!-- Social -->
			<section id="social" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Unsere Onlinepräsenzen bei sozialen Netzwerken</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wir betreiben Onlinepräsenzen innerhalb der nachfolgend aufgelisteten sozialen Netzwerke.
					Besuchen Sie eine dieser Präsenzen, werden durch den jeweiligen Anbieter Daten erhoben und
					verarbeitet.
				</p>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Je nach Anbieter können wir mit diesem für die Verarbeitung der Daten der Besucher*innen
					unserer Präsenz gemeinsam verantwortlich im Sinne von Art. 26 DSGVO sein. Die Verarbeitung
					auf der Plattform selbst liegt in erster Linie beim Anbieter. Mehrere Anbieter haben ihren
					Sitz in den USA oder nutzen Dienstleister dort, Ihre Daten können deshalb in Drittländer
					übermittelt werden. Maßgeblich sind die Angaben der Anbieter in ihren Datenschutzerklärungen
					(unten verlinkt). Rechtsgrundlage für unsere Öffentlichkeitsarbeit über diese Präsenzen ist
					unser berechtigtes Interesse an Information und Kommunikation, Art. 6 Abs. 1 lit. f DSGVO.
					Ihre Rechte können Sie am besten direkt beim jeweiligen Anbieter geltend machen, weil nur
					dieser Zugriff auf die Daten hat.
				</p>

				<ul class="mt-fib-21 grid gap-fib-13 sm:grid-cols-2">
					{#each social as item, idx (idx)}
						<li
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<div class="text-fib-13 uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
								{item.label}
							</div>
							<div class="mt-fib-5 font-medium text-zinc-950 dark:text-zinc-50">{item.handle}</div>
							<div class="mt-fib-21 text-fib-13">
								<a
									class="link tap-y inline-flex items-center break-all"
									href={item.privacyUrl}
									target="_blank"
									rel="noopener noreferrer">Zur Datenschutzerklärung von {item.label}</a
								>
							</div>
						</li>
					{/each}
				</ul>
			</section>

			<!-- Local storage -->
			<section id="local-storage" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Lokale Speicherung im Browser</h2>
				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wenn Sie über den Umschalter zwischen hellem und dunklem Design wählen, speichert Ihr
					Browser diese Auswahl lokal auf Ihrem Gerät (localStorage, Eintrag „theme“). Die Auswahl
					wird nicht an uns übertragen und dient allein dazu, die Darstellung bei Ihrem nächsten
					Besuch beizubehalten.
				</p>
			</section>

			<!-- Security -->
			<section id="security" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Sicherheitsmaßnahmen</h2>
				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Wir treffen technische und organisatorische Sicherheitsmaßnahmen nach dem Stand der
					Technik, um die Vorschriften der Datenschutzgesetze einzuhalten und Ihre Daten gegen
					unbefugten Zugriff zu schützen.
				</p>
			</section>

			<!-- Updates -->
			<section id="updates" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Aktualität und Änderung dieser Datenschutzerklärung</h2>

				<p class="mt-fib-21 text-zinc-700 dark:text-zinc-300">
					Diese Datenschutzerklärung ist aktuell gültig und hat den Stand <strong>
						30. Dezember 2026
					</strong>. Aufgrund geänderter gesetzlicher bzw. behördlicher Vorgaben kann es notwendig
					werden, diese Datenschutzerklärung anzupassen.
				</p>
			</section>
		</div>
	</div>
</div>
