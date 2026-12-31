<script lang="ts">
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import { name, address, contact, uri } from '#lib/store.js';

	const social = [
		{ label: 'Bluesky', handle: '@jonaebertbs.bsky.social' },
		{ label: 'Facebook', handle: '@jonaebertbs' },
		{ label: 'GitHub', handle: '@jonaebert' },
		{ label: 'Instagram', handle: '@jonaebertbs' },
		{ label: 'LinkedIn', handle: '@jonaebert' },
		{ label: 'Mastodon', handle: '@jonaebertbs@mastodon.social' },
		{ label: 'Threads', handle: '@jonaebertbs' },
		{ label: 'TikTok', handle: '@jonaebertbs' },
		{ label: 'W Social', handle: '@jonaebertbs.wsocial.eu' },
		{ label: 'YouTube', handle: '@jonaebert' }
	];

	const toc = [
		{ id: 'tmg', label: 'Angaben nach § 5 DDG' },
		{ id: 'contact', label: 'Kontakt' },
		{ id: 'responsible', label: 'Verantwortlich (MStV)' },
		{ id: 'disclaimer', label: 'Haftungsausschluss' },
		{ id: 'links', label: 'Haftung für Links' },
		{ id: 'social', label: 'Social Media' }
	];
</script>

<svelte:head>
	<meta name="robots" content="index,follow" />
	<link rel="canonical" href={uri.url.href} />
</svelte:head>

<div>
	<PageHeader eyebrow="Rechtliches" title="Impressum" />

	<div class="mt-fib-21 grid w-full gap-fib-21 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
		<!-- TOC -->
		<aside class="lg:sticky lg:top-fib-89 min-w-0">
			<details class="card w-full min-w-0 p-fib-13 lg:open" open>
				<summary class="cursor-pointer select-none list-none">
					<div>
						<p class="text-fib-13 uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
							Impressum
						</p>
						<p class="mt-fib-2 font-semibold text-zinc-950 dark:text-zinc-50">Inhalt</p>
					</div>
				</summary>

				<nav aria-label="Inhaltsverzeichnis" class="mt-fib-13">
					<ul class="grid gap-fib-5">
						{#each toc as item, idx (idx)}
							<li>
								<a
									href={`#${item.id}`}
									class="block rounded-fib-13 px-fib-13 py-fib-8 text-fib-16 text-zinc-700 hover:bg-zinc-100/70 dark:text-zinc-300 dark:hover:bg-zinc-900/40 transition"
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
			<section id="tmg" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Angaben gemäß § 5 Digitale-Dienste-Gesetz</h2>

				<div class="mt-fib-21 grid gap-fib-13 text-zinc-700 dark:text-zinc-300">
					<p class="font-medium text-zinc-950 dark:text-zinc-50">{name}</p>
					<p>{address.street}</p>
					<p>{address.zipcode} {address.city}</p>
					<p>{address.country}</p>
				</div>
			</section>

			<section id="contact" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Kontakt</h2>

				<dl class="mt-fib-21 grid gap-fib-13 sm:grid-cols-2">
					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-13 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<dt class="text-fib-13 uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
							Telefax
						</dt>
						<dd class="mt-fib-5 text-zinc-900 dark:text-zinc-100">{contact.fax}</dd>
					</div>

					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-13 dark:border-zinc-800/70 dark:bg-zinc-900/40"
					>
						<dt class="text-fib-13 uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
							Web
						</dt>
						<dd class="mt-fib-5">
							<a class="link break-all" href={contact.web} rel="me noopener noreferrer external">
								{uri.url.protocol}//{uri.url.host}{contact.web}
							</a>
						</dd>
					</div>

					<div
						class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-13 dark:border-zinc-800/70 dark:bg-zinc-900/40 sm:col-span-2"
					>
						<dt class="text-fib-13 uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
							Mail
						</dt>
						<dd class="mt-fib-5">
							<a class="link" href={`mailto:${contact.mail}`}>
								{contact.mail}
							</a>
						</dd>
					</div>
				</dl>
			</section>

			<section id="responsible" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">
					Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
				</h2>

				<div class="mt-fib-21 grid gap-fib-13 text-zinc-700 dark:text-zinc-300">
					<p class="font-medium text-zinc-950 dark:text-zinc-50">{name}</p>
					<p>{address.street}</p>
					<p>{address.zipcode} {address.city}</p>
					<p>{address.country}</p>
				</div>
			</section>

			<section id="disclaimer" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Haftungsausschluss</h2>

				<p class="mt-fib-13 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
					Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als
					Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen
					Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder
					gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf
					eine rechtswidrige Tätigkeit hinweisen (vgl. Art. 8 der Verordnung (EU) 2022/2065, Digital
					Services Act). Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen
					nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist
					jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
					Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend
					entfernen.
				</p>
			</section>

			<section id="links" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h3 class="subsection-title">Haftung für Links</h3>
				<p class="mt-fib-13 leading-relaxed text-zinc-700 dark:text-zinc-300">
					Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen
					Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
					Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
					Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
					mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
					Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten
					ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
					Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
				</p>
			</section>

			<section id="social" class="card scroll-mt-28 p-fib-21 min-w-0 overflow-hidden">
				<h2 class="section-title section-bar">Social Media</h2>

				<ul class="mt-fib-21 grid gap-fib-13 sm:grid-cols-2">
					{#each social as s, idx (idx)}
						<li
							class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-13 dark:border-zinc-800/70 dark:bg-zinc-900/40"
						>
							<div class="text-fib-13 uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
								{s.label}
							</div>
							<div class="mt-fib-5 font-medium text-zinc-950 dark:text-zinc-50">{s.handle}</div>
						</li>
					{/each}
				</ul>
			</section>
		</div>
	</div>
</div>
