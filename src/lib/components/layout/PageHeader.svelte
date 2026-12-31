<script lang="ts">
	// Einheitlicher Seitenkopf (Banner) – gleicher Aufbau wie Kontakt, Blog und Termine.
	// Ohne Bild wird ein Tannengrün-Hintergrund verwendet, damit der weiße Text immer lesbar ist.
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';

	export let eyebrow: string = '';
	export let title: string;
	export let description: string = '';
	export let image: string = '';
</script>

<div
	class="relative overflow-hidden rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70"
>
	{#if image}
		<div
			class="absolute inset-0 bg-cover bg-center"
			style={`background-image: url(${image});`}
			aria-hidden="true"
		></div>
		<div class="absolute inset-0 bg-zinc-950/45 dark:bg-zinc-950/55" aria-hidden="true"></div>
	{:else}
		<div class="absolute inset-0 bg-tanne dark:bg-zinc-900" aria-hidden="true"></div>
		<!-- Eck-Kreise nur auf Tanne, nie auf Fotos -->
		<BubbleBackground ground="tanne" drift />
	{/if}

	<div class="relative p-fib-21 sm:p-fib-34">
		{#if eyebrow}
			<div class="eyebrow-on-image">
				<span class="eyebrow-dot"></span>
				<span>{eyebrow}</span>
			</div>
		{/if}

		<h1 class="page-title mt-fib-21 text-white">{title}</h1>

		{#if description}
			<p class="mt-fib-13 max-w-2xl leading-relaxed text-white/85">{description}</p>
		{/if}

		<slot />
	</div>
</div>
