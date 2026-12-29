<script lang="ts">
	// Kopfbereich der Startseite (Neugestaltung 12/2026): Name groß auf Tanne, Höhenlinien und
	// Eck-Kreise, dazu das runde Portrait. Kreise liegen nie unter Text, Buttons oder dem Foto:
	// unten bleibt Platz frei (pb-40), das Portrait sitzt oben.
	import { je_cms_base_url, name, pronouns, tagline } from '#lib/store.js';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';
	import SocialIcons from '#lib/components/ui/SocialIcons.svelte';
	import Image from '#lib/components/ui/Image.svelte';

	export let portraitCopyright: Promise<{ label: string; url: string | null } | null> | null = null;
</script>

<section
	class="relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-tanne text-white dark:border-zinc-800/70 dark:bg-zinc-900"
>
	<!-- Höhenlinien -->
	<svg
		class="pointer-events-none absolute inset-0 h-full w-full text-white/15"
		viewBox="0 0 400 400"
		preserveAspectRatio="xMidYMid slice"
		fill="none"
		stroke="currentColor"
		stroke-width="0.8"
		aria-hidden="true"
	>
		<ellipse cx="300" cy="120" rx="40" ry="26" />
		<ellipse cx="300" cy="120" rx="80" ry="54" />
		<ellipse cx="300" cy="120" rx="125" ry="86" />
		<ellipse cx="300" cy="120" rx="175" ry="120" />
		<ellipse cx="300" cy="120" rx="230" ry="160" />
		<ellipse cx="60" cy="330" rx="36" ry="30" />
		<ellipse cx="60" cy="330" rx="80" ry="66" />
		<ellipse cx="60" cy="330" rx="130" ry="104" />
	</svg>

	<BubbleBackground ground="tanne" />

	<div
		class="relative flex flex-col gap-6 p-6 pb-40 sm:p-10 sm:pb-40 lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-10 lg:pb-24"
	>
		<div class="flex shrink-0 flex-col items-start gap-2 lg:mr-6 lg:items-center">
			<a
				href="/about"
				class="block size-28 shrink-0 overflow-hidden rounded-full bg-sand ring-4 ring-sand/90 transition-transform duration-500 hover:scale-105 motion-reduce:transition-none sm:size-36 lg:size-60"
				aria-label="Über {name}"
			>
				<Image
					src={`${je_cms_base_url}/uploads/Jona_Hoch_29e9ec7fc4.avif`}
					alt="Portrait von {name}"
					classNames="size-full object-cover object-[50%_15%]"
					loading="eager"
					fetchpriority="high"
				/>
			</a>
			{#await portraitCopyright then c}
				{#if c}
					<p class="text-xs text-white/70">
						Foto:
						{#if c.url}<a href={c.url} class="underline underline-offset-2">
								{c.label}
							</a>{:else}{c.label}{/if}
					</p>
				{/if}
			{/await}
		</div>

		<div class="min-w-0 lg:max-w-2xl">
			<div class="eyebrow-on-image">
				<span class="eyebrow-dot"></span>
				<span>{tagline}</span>
			</div>

			<h1 class="mt-4 text-5xl font-extrabold tracking-tight text-balance uppercase sm:text-6xl">
				{name}
			</h1>
			<p class="mt-2 text-lg font-medium text-grashalm sm:text-xl">
				{pronouns} · Rat und Stadtbezirksrat Braunschweig
			</p>

			<p class="mt-5 max-w-xl leading-relaxed text-white/85">
				Ich setze mich für eine Kommunalpolitik ein, die ökologische Verantwortung und soziale
				Gerechtigkeit zusammen denkt – für eine lebenswerte Stadt, gemeinsam mit den Menschen vor
				Ort.
			</p>

			<div class="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
				<a href="/about" class="btn btn-lg bg-white text-tanne hover:bg-sand sm:w-auto">
					Über mich
				</a>
				<a
					href="/braunschweig2035"
					class="btn btn-lg text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto"
				>
					Braunschweig 2035
				</a>
				<a
					href="/contact"
					class="btn btn-lg text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto"
				>
					Kontakt
				</a>
			</div>

			<div class="mt-6 w-fit text-white">
				<SocialIcons />
			</div>
		</div>
	</div>
</section>
