<script lang="ts">
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import { je_cms_base_url } from '#lib/store.js';
	import Image from '#lib/components/ui/Image.svelte';

	// Hier könntest du dynamische Daten laden, z. B. aus Strapi
	const slogan = 'Klimaneutrales Braunschweig - Jetzt handeln!';

	// Themenbereiche (könnten später aus Strapi geladen werden)
	const themenbereiche = [
		{
			titel: 'Energieeffizienz in Gebäuden',
			beschreibung:
				'Ich setze mich für eine Sanierungsoffensive ein, um den Energieverbrauch in öffentlichen und privaten Gebäuden zu reduzieren. Die Stadt Braunschweig soll Eigentümer:innen mit Beratungsangeboten dabei unterstützen, ihre Häuser klimafreundlich zu modernisieren. Die „Grüne Hausnummer” stellt einen zusätzlichen Anreiz für besonders energieeffiziente Gebäude dar.',
			bild: 'Energieeffizienz_in_Gebaeuden_51225f9678.png',
			alt: 'Reihenhaus mit Weinreben an der Außenwand',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Ausbau erneuerbarer Energien',
			beschreibung:
				'Ich möchte, dass Braunschweig Vorreiter bei der Nutzung von Solar-, Wind- und Geothermie wird. Die Stadt soll Bürgerenergiegenossenschaften unterstützen. Ich setze mich außerdem für mehr Photovoltaikanlagen auf öffentlichen & Dächern ein. Die Akzeptanzabgabe soll zu einem großen Teil den Stadtbezirken zugutekommen, um die Akzeptanz zu erhöhen.',
			bild: 'Ausbau_erneuerbare_Energien_63cd48ea06.png',
			alt: 'Solarpanels auf einer Wiese',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Nachhaltige Mobilität',
			beschreibung:
				'Ich möchte den Ausbau von Radwegen, den öffentlichen Nahverkehr und von Sharing-Angebote vorantreiben. Ziel ist es, den Autoverkehr zu reduzieren, einen komfortablen und emissionsfreien Verkehr für alle zu ermöglichen. Velorouten sollen die Stadtteile miteinander verbinden und den Umstieg auf das Fahrrad erleichtern. Die vorhandenen Radwege sollen nach dem Braunschweiger Standard saniert und ausgebaut werden, um die Sicherheit zu erhöhen.',
			bild: 'Nachhaltige_Mobilitaet_3541876c82.png',
			alt: 'Fahrradweg in der Stadt',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Grüne Infrastruktur',
			beschreibung:
				'Mehr Parks, begrünte Dächer und Fassaden sowie urbane Gärten verbessern das Mikroklima und die Lebensqualität. Ich setze mich für eine grüne Stadt ein, die Hitzeinseln reduziert und die Biodiversität fördert. Anhand der guten Umsetzung des Pockets Parks Kannengießerstraße soll die Umsetzung weiterer Pockets Parks in Braunschweig geprüft werden.',
			bild: 'Parkanlage_c7a3e96c2d.png',
			alt: 'Park mit Bäumen, Wiese und einer Bank',
			zustaendigkeit: 'beides'
		}
	];
</script>

<div
	class="font-barlow bg-grashalm text-zinc-900 dark:text-white rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 overflow-hidden"
>
	<!-- HERO SECTION -->
	<Hero {slogan} />

	<!-- Themenbereiche -->
	<section class="my-12 px-4 sm:px-6 lg:px-8 space-y-12">
		{#each themenbereiche as bereich, index}
			<div
				class="card-muted flex flex-col md:flex-row gap-8 items-center p-6"
				class:md:flex-row-reverse={index % 2 === 1}
			>
				<div>
					<Image
						src={`${je_cms_base_url}/uploads/${bereich.bild}`}
						alt={bereich.alt}
						classNames="rounded-xl object-cover w-full h-64"
					/>
				</div>

				<!-- Text mit Titel + Badge -->
				<div class="w-full md:w-1/2">
					<div class="flex items-center gap-2 mb-4">
						<h2 class="section-title">
							{bereich.titel}
						</h2>
						{#if bereich.zustaendigkeit === 'beides'}
							<span
								class="flex justify-center px-2 py-1 text-xs font-medium bg-tanne text-white rounded-full"
							>
								Rat & Stadtbezirksrat
							</span>
						{:else if bereich.zustaendigkeit === 'rat'}
							<span
								class="flex justify-center px-2 py-1 text-xs font-medium bg-klee text-white rounded-full"
							>
								Rat der Stadt
							</span>
						{:else if bereich.zustaendigkeit === 'stadtbezirksrat'}
							<span
								class="flex justify-center px-2 py-1 text-xs font-medium bg-grashalm text-tanne rounded-full"
							>
								Stadtbezirksrat 322
							</span>
						{/if}
					</div>
					<p class="text-zinc-600 dark:text-zinc-300 leading-relaxed">
						{bereich.beschreibung}
					</p>
				</div>
			</div>
		{/each}
	</section>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
