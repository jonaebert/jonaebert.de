<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import { pageTitle } from '#lib/util/title.js';
</script>

<svelte:head>
	<title>{pageTitle(`Fehler ${page.status}`)}</title>
</svelte:head>

<section class="grid gap-6">
	<PageHeader
		eyebrow="Fehler"
		title={String(page.status)}
		description={page.status === 404
			? 'Diese Seite existiert nicht.'
			: (page.error?.message ?? 'Ein unerwarteter Fehler ist aufgetreten.')}
	/>

	<div class="card p-5 sm:p-6">
		<p class="text-sm sm:text-base text-zinc-700/90 dark:text-zinc-400 leading-relaxed">
			{#if page.status === 404}
				Wenn du über einen Link hier gelandet bist, kann die Seite verschoben oder entfernt worden
				sein.
			{:else}
				Leider ist ein unerwarteter Fehler aufgetreten. Bitte versuche es später erneut.
			{/if}
		</p>

		<div class="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:gap-3">
			<a href={resolve('/')} class="btn btn-primary w-full sm:w-auto"> Zur Startseite </a>

			<a href={resolve('/contact')} class="btn btn-secondary w-full sm:w-auto"> Fehler melden </a>
		</div>

		{#if page.status !== 404 && page.error?.message}
			<p class="mt-5 text-xs text-zinc-500 dark:text-zinc-500">
				Technischer Hinweis: {page.error.message}
			</p>
		{/if}
	</div>
</section>
