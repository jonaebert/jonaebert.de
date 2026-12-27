<script lang="ts">
	// Seitenkopf der Braunschweig-2035-Seiten im Standarddesign (Ubuntu Sans, Tanne/Klee/Grashalm)
	import { je_cms_base_url, name, pronouns } from '#lib/store.js';
	import Image from '#lib/components/ui/Image.svelte';

	// Überschrift der Seite; Standard ist der Seitentitel der Übersicht
	export let slogan: string = '';
</script>

<section class="card relative overflow-hidden p-4 sm:p-6 lg:p-8">
	<div class="grid items-center gap-8 lg:grid-cols-2">
		<div class="space-y-5">
			<p class="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
				Braunschweig 2035
			</p>

			<h1 class="section-title">
				{#if slogan.trim() === ''}
					Braunschweig <span class="text-accent">zukunftsfähig</span> gestalten
				{:else}
					{slogan}
				{/if}
			</h1>

			<p class="max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
				Ich bin im Rat der Stadt und im Stadtbezirksrat und setze mich dort für Klimaschutz, soziale
				Gerechtigkeit und eine klimaresiliente Stadt ein, in der alle gut leben können.
			</p>

			<div class="flex flex-wrap gap-3 pt-2">
				<a href="/braunschweig2035#themen" class="btn btn-primary btn-lg">Meine Themen</a>
				<a href="/braunschweig2035#mitmachen" class="btn btn-secondary btn-lg">Mitmachen</a>
			</div>
		</div>

		<div class="flex flex-col items-center gap-3">
			<Image
				src={`${je_cms_base_url}/uploads/Jona_Hoch_29e9ec7fc4.avif`}
				alt="Portrait {name}"
				classNames="w-full max-w-sm max-h-[40vh] rounded-2xl object-cover"
			/>
			<p class="text-center">
				<span class="font-bold text-accent">{name}</span>
				<span class="text-sm text-zinc-600 dark:text-zinc-400"> ({pronouns})</span>
			</p>
		</div>
	</div>
</section>
