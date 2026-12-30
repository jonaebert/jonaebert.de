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

	$: large = size ? size === 'lg' : preset === 'hero';
</script>

<div
	class={`bubbles pointer-events-none absolute inset-0 overflow-hidden opacity-80 ${className}`}
	class:bubbles-lg={large}
	class:bubbles-on-tanne={ground === 'tanne'}
	aria-hidden={ariaHidden}
>
	{#if ground === 'tanne'}
		<!-- Höhenlinien: Ringe um die Mittelpunkte der Eck-Kreise, laufen durch die ganze Fläche -->
		<div class="ring ring-accent rg-1"></div>
		<div class="ring ring-accent rg-2"></div>
		<div class="ring ring-accent rg-3"></div>
		<div class="ring ring-accent rg-4"></div>
		<div class="ring ring-highlight rg-1"></div>
		<div class="ring ring-highlight rg-2"></div>
		<div class="ring ring-highlight rg-3"></div>
		<div class="ring ring-dark rg-1"></div>
		<div class="ring ring-dark rg-2"></div>
		<div class="ring ring-dark rg-3"></div>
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

	/* Höhenlinien (nur auf Tanne): dünne Ringe in Weiß, konzentrisch um die Eck-Kreise */
	.ring {
		position: absolute;
		border-radius: 9999px;
		border: 1px solid rgb(255 255 255 / 0.13);
		--ring-step: 14cqmin;
	}
	.ring-accent {
		bottom: 0;
		right: 0;
		translate: 50% 50%;
	}
	.ring-highlight {
		top: 0;
		right: 0;
		translate: 50% -50%;
	}
	.ring-dark {
		bottom: 0;
		left: 0;
		translate: -50% 50%;
	}
	.ring-accent.rg-1 {
		width: calc(var(--bubble-accent-size) + var(--ring-step) * 1.2);
		height: calc(var(--bubble-accent-size) + var(--ring-step) * 1.2);
	}
	.ring-accent.rg-2 {
		width: calc(var(--bubble-accent-size) + var(--ring-step) * 2.6);
		height: calc(var(--bubble-accent-size) + var(--ring-step) * 2.6);
	}
	.ring-accent.rg-3 {
		width: calc(var(--bubble-accent-size) + var(--ring-step) * 4.4);
		height: calc(var(--bubble-accent-size) + var(--ring-step) * 4.4);
	}
	.ring-accent.rg-4 {
		width: calc(var(--bubble-accent-size) + var(--ring-step) * 6.6);
		height: calc(var(--bubble-accent-size) + var(--ring-step) * 6.6);
	}
	.ring-highlight.rg-1 {
		width: calc(var(--bubble-highlight-size) + var(--ring-step) * 0.9);
		height: calc(var(--bubble-highlight-size) + var(--ring-step) * 0.9);
	}
	.ring-highlight.rg-2 {
		width: calc(var(--bubble-highlight-size) + var(--ring-step) * 2);
		height: calc(var(--bubble-highlight-size) + var(--ring-step) * 2);
	}
	.ring-highlight.rg-3 {
		width: calc(var(--bubble-highlight-size) + var(--ring-step) * 3.4);
		height: calc(var(--bubble-highlight-size) + var(--ring-step) * 3.4);
	}
	.ring-dark.rg-1 {
		width: calc(var(--bubble-dark-size) + var(--ring-step) * 1);
		height: calc(var(--bubble-dark-size) + var(--ring-step) * 1);
	}
	.ring-dark.rg-2 {
		width: calc(var(--bubble-dark-size) + var(--ring-step) * 2.2);
		height: calc(var(--bubble-dark-size) + var(--ring-step) * 2.2);
	}
	.ring-dark.rg-3 {
		width: calc(var(--bubble-dark-size) + var(--ring-step) * 3.6);
		height: calc(var(--bubble-dark-size) + var(--ring-step) * 3.6);
	}

	/* Schmale Rahmen: unter 240px nur der große Kreis, unter 160px keiner */
	@container (max-width: 239.98px) or (max-height: 239.98px) {
		.bubble-highlight,
		.bubble-dark,
		.ring-highlight,
		.ring-dark {
			display: none;
		}
	}
	@container (max-width: 159.98px) or (max-height: 159.98px) {
		.bubble-accent,
		.ring-accent {
			display: none;
		}
	}
</style>
