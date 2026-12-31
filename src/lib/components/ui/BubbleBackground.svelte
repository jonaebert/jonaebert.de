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
	/** Kreise driften sehr langsam (nur Hero). Aus bei „Bewegung reduzieren“. */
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
			class="absolute inset-0 h-full w-full text-white/15"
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

	/* Langsames Driften: nur Verschiebung (transform), liegt neben dem translate der Position */
	@keyframes drift {
		from {
			transform: translate(0, 0);
		}
		to {
			transform: translate(var(--dx), var(--dy));
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.bubbles-drift .bubble {
			animation: drift 26s ease-in-out infinite alternate;
		}
		.bubbles-drift .bubble-highlight {
			--dx: -1.2cqmin;
			--dy: 1.6cqmin;
			animation-duration: 22s;
		}
		.bubbles-drift .bubble-accent {
			--dx: -2cqmin;
			--dy: -1.5cqmin;
			animation-duration: 30s;
		}
		.bubbles-drift .bubble-dark {
			--dx: 1.8cqmin;
			--dy: -2cqmin;
			animation-duration: 26s;
		}
	}

	/* Schmale Rahmen: unter 240px nur der große Kreis, unter 160px keiner */
	@container (max-width: 239.98px) or (max-height: 239.98px) {
		.bubble-highlight,
		.bubble-dark {
			display: none;
		}
	}
	@container (max-width: 159.98px) or (max-height: 159.98px) {
		.bubble-accent {
			display: none;
		}
	}
</style>
