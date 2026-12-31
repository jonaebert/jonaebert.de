<script lang="ts">
	// „Für euch in Braunschweig“ – Gremien und Wahlbereiche (Start-, Über-mich- und Braunschweig-2035-Seite)
	const gremien = [
		{
			titel: 'Rat der Stadt Braunschweig',
			bereich: 'Wahlbereich 21 (Braunschweig Südost)',
			platz: 2
		},
		{ titel: 'Stadtbezirksrat 322', bereich: 'Nördliche Schunter-/Okeraue', platz: 1 }
	];
</script>

<div class="space-y-fib-13">
	<h3 class="subsection-title">Für euch in Braunschweig</h3>

	<div class="space-y-fib-13 text-zinc-600 dark:text-zinc-400">
		{#each gremien as g (g.titel)}
			<div
				class="rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-13 text-fib-16 dark:border-zinc-800/70 dark:bg-zinc-900/40"
			>
				<p class="font-semibold text-zinc-900 dark:text-zinc-100">{g.titel}</p>
				<div class="flex flex-wrap items-center gap-x-fib-8">
					<p>{g.bereich}</p>
					<p aria-hidden="true">•</p>
					<p class="font-semibold">Platz {g.platz}</p>
				</div>
			</div>
		{/each}
	</div>
</div>
