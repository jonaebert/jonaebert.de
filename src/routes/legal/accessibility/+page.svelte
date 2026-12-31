<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';

	// Stand der Prüfung. Bei jeder neuen Prüfung hier Datum und Befund anpassen.
	const stand = '31. Dezember 2026';

	const geprueft = [
		'Automatische Prüfung mit axe-core (Regelsätze WCAG 2.0, 2.1 und 2.2, Stufen A und AA, dazu Best Practices) auf neun Seiten: Startseite, Über mich, Kontakt, Braunschweig 2035 (Übersicht und Klimaseite), Impressum, Datenschutzerklärung, ein Beitrag und ein Termin.',
		'Jeweils im Hell- und im Dunkelmodus, bei 390 und bei 1280 Pixel Breite.',
		'Lighthouse (Kategorie Barrierefreiheit) auf Startseite, Über mich, Kontakt und einem Beitrag: 100 von 100 Punkten.'
	];

	const umgesetzt = [
		'Ein Link „Zum Inhalt springen“ am Seitenanfang.',
		'Eine eigene Seitenstruktur mit Landmarken (Kopfbereich, Hauptbereich, Fußbereich, benannte Navigationsbereiche).',
		'Hell- und Dunkelmodus, wahlweise nach Systemeinstellung.',
		'Bei der Systemeinstellung „Bewegung reduzieren“ werden die Bewegungen der Seite ausgeschaltet: das Zeichnen der Höhenlinien, Einblenden beim Scrollen, Seitenübergänge, zählende Datumskreise, Aufbau der Karte und das Vergrößern von Buttons.',
		'Kontraste der Texte, die die automatische Prüfung abdeckt, liegen im Hell- und im Dunkelmodus über den Mindestwerten der Stufe AA.'
	];

	const offen = [
		'Ein ausführlicher Test mit Screenreadern (VoiceOver, TalkBack, NVDA) und ein vollständiger Durchgang nur mit der Tastatur stehen noch aus. Automatische Werkzeuge finden nur einen Teil der möglichen Barrieren.',
		'Bilder, Beiträge und Termine stammen aus einem Redaktionssystem. Ob jedes Bild einen passenden Alternativtext hat, ist nicht geprüft.',
		'Eingebundene Dienste Dritter (zum Beispiel die Spam-Prüfung im Kontaktformular von Cloudflare) liegen nicht in meiner Hand und wurden nicht einzeln geprüft.',
		'Die Karte der Stadtbezirke ist eine Grafik. Sie wurde nur automatisch geprüft, nicht mit Screenreader oder Tastatur.'
	];
</script>

<div>
	<PageHeader eyebrow="Rechtliches" title="Erklärung zur Barrierefreiheit" />

	<div class="mx-auto mt-fib-21 grid max-w-3xl gap-fib-21">
		<section class="card p-fib-21">
			<h2 class="section-title section-bar">Ziel und Stand</h2>
			<p class="mt-fib-13 leading-relaxed text-zinc-700 dark:text-zinc-300">
				Ich möchte, dass diese Seite für möglichst alle Menschen nutzbar ist. Ziel sind die Web
				Content Accessibility Guidelines (WCAG) 2.2, Stufe AA. Diese Erklärung ist freiwillig. Ob
				die Seite das Ziel vollständig erreicht, kann ich nicht belegen: Es gibt eine
				Selbsteinschätzung, kein Gutachten einer unabhängigen Stelle. Stand der Prüfung: {stand}.
			</p>
		</section>

		<section class="card p-fib-21">
			<h2 class="section-title section-bar">Was geprüft wurde</h2>
			<ul class="mt-fib-13 grid list-disc gap-fib-8 pl-fib-21 text-zinc-700 dark:text-zinc-300">
				{#each geprueft as item (item)}<li>{item}</li>{/each}
			</ul>
			<p class="mt-fib-13 leading-relaxed text-zinc-700 dark:text-zinc-300">
				Ergebnis: Die automatische Prüfung fand keine Verstöße gegen WCAG 2.2 A und AA. Sie fand
				einen Hinweis aus den Best Practices (mehrere Navigationsbereiche ohne eigene Bezeichnung),
				der mit dieser Erklärung behoben wurde.
			</p>
		</section>

		<section class="card p-fib-21">
			<h2 class="section-title section-bar">Was umgesetzt ist</h2>
			<ul class="mt-fib-13 grid list-disc gap-fib-8 pl-fib-21 text-zinc-700 dark:text-zinc-300">
				{#each umgesetzt as item (item)}<li>{item}</li>{/each}
			</ul>
		</section>

		<section class="card p-fib-21">
			<h2 class="section-title section-bar">Was nicht geprüft ist oder Einschränkungen hat</h2>
			<ul class="mt-fib-13 grid list-disc gap-fib-8 pl-fib-21 text-zinc-700 dark:text-zinc-300">
				{#each offen as item (item)}<li>{item}</li>{/each}
			</ul>
		</section>

		<section class="card p-fib-21">
			<h2 class="section-title section-bar">Barriere melden</h2>
			<p class="mt-fib-13 leading-relaxed text-zinc-700 dark:text-zinc-300">
				Wenn dir eine Barriere auffällt, sag mir bitte Bescheid. Beschreibe kurz, auf welcher Seite
				und mit welchem Gerät oder Programm es passiert. Ich melde mich und beseitige die Barriere,
				so weit es geht.
			</p>
			<a href={resolve('/contact?barrier=true')} class="btn btn-primary mt-fib-21">
				Barriere melden
			</a>
		</section>
	</div>
</div>
