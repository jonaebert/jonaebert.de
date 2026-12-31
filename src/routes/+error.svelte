<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import { pageTitle } from '#lib/util/title.js';
</script>

<svelte:head>
	<title>{pageTitle(`Fehler ${page.status}`)}</title>
</svelte:head>

<section class="grid gap-fib-21">
	<PageHeader
		eyebrow="Fehler"
		title={String(page.status)}
		description={page.status === 404
			? 'Diese Seite existiert nicht.'
			: (page.error?.message ?? 'Ein unerwarteter Fehler ist aufgetreten.')}
	/>

	<div class="card p-fib-21">
		<p class="text-fib-16 text-zinc-700/90 dark:text-zinc-400 leading-relaxed">
			{#if page.status === 404}
				Wenn du über einen Link hier gelandet bist, kann die Seite verschoben oder entfernt worden
				sein.
			{:else}
				Leider ist ein unerwarteter Fehler aufgetreten. Bitte versuche es später erneut.
			{/if}
		</p>

		<div class="mt-fib-21 grid grid-cols-1 gap-fib-13 sm:flex sm:flex-wrap">
			<a href={resolve('/')} class="btn btn-primary w-full sm:w-auto"> Zur Startseite </a>

			<a href={resolve('/contact')} class="btn btn-secondary w-full sm:w-auto"> Fehler melden </a>
		</div>

		{#if page.status !== 404 && page.error?.message}
			<p class="mt-fib-21 text-fib-13 text-zinc-500 dark:text-zinc-500">
				Technischer Hinweis: {page.error.message}
			</p>
		{/if}
	</div>
</section>
