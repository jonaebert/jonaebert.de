<script lang="ts">
	// „Meine Bezirke“: Karte der Braunschweiger Stadtbezirke. Eingefärbt sind die Bezirke aus
	// `meine-bezirke.ts`; ein Tipp oder Klick zeigt darunter die Rolle dort. Die Kreisform der
	// Eck-Kreise taucht hier nicht auf, die Karte zeigt die echten Grenzen.
	import { onMount } from 'svelte';
	import { stadtbezirke, stadtbezirkeViewBox } from '#lib/data/stadtbezirke.js';
	import { meineBezirke } from '#lib/data/meine-bezirke.js';

	const meine = new Map(meineBezirke.map((b) => [b.num, b]));
	const nameOf = (num: string) => stadtbezirke.find((b) => b.num === num)?.name ?? '';

	// Nicht eingefärbte Bezirke zuerst zeichnen, damit die Umrandung der eigenen oben liegt.
	const ordered = [...stadtbezirke].sort(
		(a, b) => Number(meine.has(a.num)) - Number(meine.has(b.num))
	);

	let selected: string | null = null;
	let hovered: string | null = null;
	let focused: string | null = null;
	// Der Rahmen von Auswahl, Hover und Fokus wird in eigenen Pfaden über allen Bezirken gezeichnet,
	// damit ihn ein später gezeichneter Nachbarbezirk (z. B. 212 bei 211) nicht überdeckt.
	$: rings = [...new Set([selected, hovered, focused].filter((n): n is string => n !== null))].map(
		(num) => ({
			num,
			d: stadtbezirke.find((b) => b.num === num)?.d ?? '',
			focus: num === focused
		})
	);
	$: info = selected ? meine.get(selected) : null;

	// Sanfter Aufbau beim Erscheinen. Ohne JavaScript oder mit „Bewegung reduzieren“ ist alles sofort da.
	let animate = false;
	let shown = false;
	let mapEl: SVGSVGElement;
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		animate = true;
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					shown = true;
					io.disconnect();
				}
			},
			{ threshold: 0.25 }
		);
		io.observe(mapEl);
		return () => io.disconnect();
	});

	function choose(num: string) {
		selected = selected === num ? null : num;
	}
	function onKey(e: KeyboardEvent, num: string) {
		// Tastaturbedienung: Fokusrahmen anzeigen, auch wenn der Fokus vorher per Maus gesetzt wurde.
		focused = num;
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			choose(num);
		}
	}
</script>

<div class="grid gap-fib-21 lg:grid-cols-12 lg:items-start">
	<div class="card-muted p-fib-13 sm:p-fib-21 lg:col-span-7">
		<svg
			bind:this={mapEl}
			viewBox={stadtbezirkeViewBox}
			class="mx-auto block h-auto max-h-[70svh] w-full"
			role="group"
			aria-label="Karte der Braunschweiger Stadtbezirke, die eingefärbten sind meine Bezirke"
		>
			{#each ordered as b, i (b.num)}
				{@const mine = meine.get(b.num)}
				{#if mine}
					<path
						d={b.d}
						role="button"
						tabindex="0"
						aria-pressed={selected === b.num}
						aria-label={`Stadtbezirk ${b.num} ${b.name}`}
						class="bezirk bezirk-mine {mine.farbe === 'klee' ? 'fill-klee' : 'fill-grashalm'}"
						class:selected={selected === b.num}
						class:pre={animate && !shown}
						style="--i: {stadtbezirke.length + 2}"
						on:click={() => choose(b.num)}
						on:keydown={(e) => onKey(e, b.num)}
						on:pointerdown={() => (focused = null)}
						on:mouseenter={() => (hovered = b.num)}
						on:mouseleave={() => (hovered = null)}
						on:focus={(e) => (focused = e.currentTarget.matches(':focus-visible') ? b.num : null)}
						on:blur={() => (focused = null)}
					/>
				{:else}
					<path
						d={b.d}
						aria-hidden="true"
						class="bezirk fill-zinc-200 dark:fill-zinc-800"
						class:pre={animate && !shown}
						style="--i: {i}"
					/>
				{/if}
			{/each}
			{#each rings as r (r.num)}
				<path d={r.d} class="ring" class:ring-focus={r.focus} fill="none" aria-hidden="true" />
			{/each}
			{#each stadtbezirke as b (b.num)}
				<text
					x={b.cx}
					y={b.cy}
					text-anchor="middle"
					dominant-baseline="middle"
					class="pointer-events-none text-fib-13 font-semibold {meine.get(b.num)
						? meine.get(b.num)?.farbe === 'klee'
							? 'fill-white'
							: 'fill-tanne'
						: 'fill-zinc-500 dark:fill-zinc-400'}"
				>
					{b.num}
				</text>
			{/each}
		</svg>
	</div>

	<div class="grid gap-fib-13 lg:col-span-5">
		<div class="card p-fib-21" aria-live="polite">
			{#if info}
				{#key info.num}
					<div class="info-in">
						<p class="text-fib-13 tracking-wide text-zinc-600 uppercase dark:text-zinc-400">
							{info.gremium}
						</p>
						<h3 class="subsection-title mt-fib-5">Stadtbezirk {info.num} · {nameOf(info.num)}</h3>
						<p class="mt-fib-8 text-zinc-600 dark:text-zinc-400">{info.text}</p>
					</div>
				{/key}
			{:else}
				<h3 class="subsection-title">Tippe einen eingefärbten Bezirk an</h3>
				<p class="mt-fib-8 text-zinc-600 dark:text-zinc-400">
					Die farbigen Flächen sind die Bezirke, für die ich zuständig bin.
				</p>
			{/if}
		</div>

		<ul class="grid gap-fib-8 text-fib-16 text-zinc-600 dark:text-zinc-400">
			<li class="flex items-center gap-fib-8">
				<span class="size-fib-13 rounded-full bg-grashalm"></span>
				211 und 212 · Betreuungswahlkreise im Rat
			</li>
			<li class="flex items-center gap-fib-8">
				<span class="size-fib-13 rounded-full bg-klee"></span>
				322 · Stadtbezirksrat
			</li>
			<li class="flex items-center gap-fib-8">
				<span class="size-fib-13 rounded-full bg-zinc-200 dark:bg-zinc-800"></span>
				Übrige Stadtbezirke
			</li>
		</ul>

		<p class="text-fib-13 text-zinc-600 dark:text-zinc-400">
			Datenquelle:
			<a
				class="link"
				href="https://www2.braunschweig.de/opendata/geofachdaten/stadtbezirke2021.zip"
			>
				Stadt Braunschweig – Open GeoData, Stadtbezirke 2021
			</a>, Lizenz:
			<a class="link" href="https://www.govdata.de/dl-de/by-2-0">dl-de/by-2-0</a>. Daten geändert
			(vereinfacht und eingefärbt).
		</p>
	</div>
</div>

<style>
	.bezirk {
		stroke: white;
		stroke-width: 1.5;
		stroke-linejoin: round;
		transition:
			opacity 0.5s ease,
			stroke-width 0.2s ease;
	}
	:global(.dark) .bezirk {
		stroke: #09090b;
	}
	.bezirk-mine {
		cursor: pointer;
		outline: none;
	}
	.ring {
		stroke: var(--tanne);
		stroke-width: 3;
		stroke-linejoin: round;
		pointer-events: none;
	}
	:global(.dark) .ring {
		stroke: white;
	}
	/* Tastaturfokus: gestrichelt und dicker, damit er sich vom gewählten Bezirk (durchgezogen) unterscheidet */
	.ring.ring-focus {
		stroke-width: 4.5;
		stroke-dasharray: 6 4;
	}
	/* Auswahl: Rahmen blendet ein, das Infofeld gleitet leicht von unten ein */
	@keyframes ring-in {
		from {
			opacity: 0;
		}
	}
	@keyframes info-in {
		from {
			opacity: 0;
			transform: translateY(0.5rem);
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.ring {
			animation: ring-in 0.25s ease-out;
		}
		.info-in {
			animation: info-in 0.3s ease-out;
		}
	}
	/* Aufbau: erst die übrigen Bezirke, die eigenen zuletzt */
	.bezirk.pre {
		opacity: 0;
	}
	.bezirk:not(.pre) {
		transition-delay: calc(var(--i) * 40ms);
	}
</style>
