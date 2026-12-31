<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Image from '#lib/components/ui/Image.svelte';
	import { img_alte_waage } from '#lib/store.js';
	import { pageTitle } from '#lib/util/title.js';
</script>

<svelte:head>
	<title>{pageTitle(`Fehler ${page.status}`)}</title>
</svelte:head>

<section>
	<div
		class="relative overflow-hidden rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 bg-linear-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-950"
	>
		<div class="grid grid-cols-1 md:grid-cols-2">
			<!-- Media -->
			<div class="relative min-h-[25vh] md:min-h-[60vh] overflow-hidden">
				<Image fill src={img_alte_waage} alt="Braunschweig Alte Waage" classNames="object-cover" />
				<div
					class="absolute inset-0 bg-linear-to-b from-white/15 via-white/5 to-white/25 dark:from-zinc-950/75 dark:via-zinc-950/45 dark:to-zinc-950/80"
				></div>

				<!-- Badge ... -->
				<div class="absolute left-4 top-4 sm:left-6 sm:top-6">
					<span class="eyebrow">
						<span class="eyebrow-dot"></span>
						<span>Fehler</span>
					</span>
				</div>
			</div>

			<!-- Text -->
			<div class="p-5 sm:p-7 lg:p-10 flex flex-col justify-center">
				<div
					class="w-full rounded-2xl p-4 sm:p-5 bg-white/70 border border-zinc-200/60 dark:bg-transparent dark:border-transparent"
				>
					<p class="text-sm font-medium text-zinc-600 dark:text-zinc-400">Status</p>

					<h1 class="page-title mt-1 text-zinc-950 dark:text-zinc-50">
						{page.status}
					</h1>

					<h2
						class="mt-4 text-xl sm:text-2xl font-medium tracking-tight text-zinc-900 dark:text-zinc-200"
					>
						{#if page.status === 404}
							Diese Seite existiert nicht.
						{:else}
							{page.error?.message ?? 'Ein unerwarteter Fehler ist aufgetreten.'}
						{/if}
					</h2>

					<p class="mt-3 text-sm sm:text-base text-zinc-700/90 dark:text-zinc-400 leading-relaxed">
						{#if page.status === 404}
							Wenn du über einen Link hier gelandet bist, kann die Seite verschoben oder entfernt
							worden sein.
						{:else}
							Leider ist ein unerwarteter Fehler aufgetreten. Bitte versuche es später erneut.
						{/if}
					</p>

					<div class="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:gap-3">
						<a href={resolve('/')} class="btn btn-primary w-full sm:w-auto"> Zur Startseite </a>

						<a href={resolve('/contact')} class="btn btn-secondary w-full sm:w-auto">
							Fehler melden
						</a>
					</div>

					{#if page.status !== 404 && page.error?.message}
						<p class="mt-5 text-xs text-zinc-500 dark:text-zinc-500">
							Technischer Hinweis: {page.error.message}
						</p>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
