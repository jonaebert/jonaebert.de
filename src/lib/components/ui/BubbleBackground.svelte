<script lang="ts" module>
	export type BubblePreset = 'hero' | 'section' | 'cta' | 'subtle';
</script>

<script lang="ts">
	/*
	  Eck-Kreise – das gemeinsame Markenzeichen von Website, Social Media und Print
	  (Designregeln „Jona Ebert“, Stand 8. Dezember 2026):

	  - Drei Kreise, jeder mittig auf einer Ecke seines Rahmens, zur Hälfte abgeschnitten.
	    Oben rechts klein (bubble-highlight), unten rechts groß (bubble-accent),
	    unten links mittel (bubble-dark, auf Tanne-Grund stattdessen klee). Oben links bleibt frei.
	  - Durchmesser sind Anteile der kürzeren Rahmenseite (Container-Einheit cqmin):
	    normaler Satz 12 / 64 / 38 %, großer Satz 12 / 88 / 52 %. Der kleine Kreis bleibt zwischen 24 und 120px.
	  - Unter 240px kürzerer Seite bleibt nur der große Kreis, unter 160px keiner.
	  - Deckkraft auf der Website immer 80 %. Nicht auf Fotos verwenden.

	  Das Elternelement braucht `position: relative` und `overflow: hidden`.
	*/
	/** Veraltet: hero = großer Satz, alle anderen = normaler Satz. Lieber `size` nutzen. */
	export let preset: BubblePreset = 'section';
	/** md = normaler Satz, lg = großer Satz (Startseiten-Hero, Plakate). */
	export let size: 'md' | 'lg' | undefined = undefined;
	/** tanne = auf Tanne-Grund: der Kreis unten links wird Klee. */
	export let ground: 'default' | 'tanne' = 'default';
	export let className = '';
	export let ariaHidden = true;
	/** Höhenlinien atmen sehr langsam (nur Hero, nur auf Tanne). Aus bei „Bewegung reduzieren“. */
	export let drift = false;

	$: large = size ? size === 'lg' : preset === 'hero';
</script>

<div
	class={`bubbles pointer-events-none absolute inset-0 overflow-hidden opacity-80 ${className}`}
	class:bubbles-lg={large}
	class:bubbles-on-tanne={ground === 'tanne'}
	class:bubbles-drift={drift}
	aria-hidden={ariaHidden}
>
	{#if ground === 'tanne'}
		<!-- Höhenlinien: Signatur auf allen Tanne-Flächen, laufen hinter Text und Kreisen -->
		<svg
			class="contours absolute inset-0 h-full w-full text-white/15"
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
	{/if}
	<div class="bubble bubble-highlight"></div>
	<div class="bubble bubble-accent"></div>
	<div class="bubble bubble-dark"></div>
</div>

<style>
	.bubbles {
		container-type: size;
		--bubble-highlight-size: clamp(24px, 12cqmin, 120px);
		--bubble-accent-size: 64cqmin;
		--bubble-dark-size: 38cqmin;
	}
	.bubbles-lg {
		--bubble-accent-size: 88cqmin;
		--bubble-dark-size: 52cqmin;
	}

	.bubble {
		position: absolute;
		border-radius: 9999px;
		translate: 50% -50%;
	}
	.bubble-highlight {
		top: 0;
		right: 0;
		width: var(--bubble-highlight-size);
		height: var(--bubble-highlight-size);
		background: var(--bubble-highlight);
	}
	.bubble-accent {
		bottom: 0;
		right: 0;
		translate: 50% 50%;
		width: var(--bubble-accent-size);
		height: var(--bubble-accent-size);
		background: var(--bubble-accent);
	}
	.bubble-dark {
		bottom: 0;
		left: 0;
		translate: -50% 50%;
		width: var(--bubble-dark-size);
		height: var(--bubble-dark-size);
		background: var(--bubble-dark);
	}
	.bubbles-on-tanne .bubble-dark {
		background: var(--klee);
	}

	/* Höhenlinien „atmen“: jeder Ring wächst und schrumpft leicht, versetzt zum Nachbarn, dadurch
	   wandern Wellen durch die Linien. Nur transform, liegt hinter dem Text. */
	@keyframes contour {
		from {
			transform: translate(-1.5%, 1%) scale(0.93);
		}
		to {
			transform: translate(1.5%, -1%) scale(1.09);
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.bubbles-drift .contours ellipse {
			transform-box: fill-box;
			transform-origin: center;
			animation: contour 9s ease-in-out infinite alternate;
		}
		.bubbles-drift .contours ellipse:nth-child(2) {
			animation-delay: -1.1s;
		}
		.bubbles-drift .contours ellipse:nth-child(3) {
			animation-delay: -2.2s;
		}
		.bubbles-drift .contours ellipse:nth-child(4) {
			animation-delay: -3.3s;
		}
		.bubbles-drift .contours ellipse:nth-child(5) {
			animation-delay: -4.4s;
		}
		.bubbles-drift .contours ellipse:nth-child(n + 6) {
			animation-duration: 11s;
		}
		.bubbles-drift .contours ellipse:nth-child(7) {
			animation-delay: -3s;
		}
		.bubbles-drift .contours ellipse:nth-child(8) {
			animation-delay: -6s;
		}
	}
	@container (max-width: 159.98px) or (max-height: 159.98px) {
		.bubble-accent {
			display: none;
		}
	}
</style>
