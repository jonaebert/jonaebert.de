<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { je_cms_base_url } from '#lib/store.js';
	import type { Media } from '#lib/api/models.js';
	import Image from '#lib/components/ui/Image.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import { coverSrcset } from '#lib/util/cover.js';

	export let files: Media[];

	// Helper to get the correct media URL (handling SVGs and different formats)
	function getMediaURL(media: Media) {
		if ((media.ext === '.svg' || media.ext === '.avif') && media.url) {
			return je_cms_base_url + media?.url;
		} else if (media?.formats?.large?.url) {
			return je_cms_base_url + media?.formats?.large?.url;
		}
	}

	// Auto slide
	const intervalSlide = 5000;
	let slideTimer: ReturnType<typeof setTimeout> | null = null;

	function scheduleNextSlide() {
		slideTimer = setTimeout(() => {
			nextImage();
			scheduleNextSlide();
		}, intervalSlide);
	}

	// Slider functionality
	let currentImage: number = 0;
	function previousImage() {
		currentImage = (currentImage - 1 + files.length) % files.length;
	}
	function nextImage() {
		currentImage = (currentImage + 1) % files.length;
	}

	// Slider touch
	let startX: number | null = null;
	function handleTouchStart(event: TouchEvent | PointerEvent) {
		startX = 'touches' in event ? event.touches[0].clientX : (event as PointerEvent).clientX;
	}
	function handleTouchEnd(event: TouchEvent | PointerEvent) {
		if (startX === null) return;
		const endX =
			'changedTouches' in event ? event.changedTouches[0].clientX : (event as PointerEvent).clientX;
		const diffX = startX - endX;

		if (Math.abs(diffX) > 50) {
			if (diffX > 0) {
				nextImage();
			} else {
				previousImage();
			}
		}
		startX = null; // Reset startX after handling
	}

	onMount(() => {
		scheduleNextSlide();
	});

	onDestroy(() => {
		if (slideTimer !== null) clearTimeout(slideTimer);
	});
</script>

<div class="prose max-w-none mb-fib-21">
	{#if files?.length > 0}
		<div
			class="relative max-w-lg overflow-hidden rounded-fib-13 aspect-3/2"
			role="region"
			aria-roledescription="carousel"
			aria-label="Bildergalerie"
		>
			<!-- Interactions-Layer: Swipe + Keyboard -->
			<div
				class="absolute inset-0 z-10"
				role="button"
				tabindex="0"
				aria-label="Bildergalerie steuern (Links/Rechts oder Wischen)"
				on:keydown={(e) => {
					if (e.key === 'ArrowLeft') previousImage();
					if (e.key === 'ArrowRight') nextImage();
				}}
				on:touchstart={handleTouchStart}
				on:touchend={handleTouchEnd}
				on:pointerdown={handleTouchStart}
				on:pointerup={handleTouchEnd}
			></div>

			<!-- Wrapper für die verschiebbaren Slides -->
			<div
				class="flex transition-transform duration-1000 ease-in-out w-full h-full"
				style:transform={`translateX(-${currentImage * 100}%)`}
			>
				{#each files as img, i (i)}
					<div class="shrink-0 w-full h-full overflow-hidden">
						<Image
							src={getMediaURL(img) ?? ''}
							srcset={coverSrcset(img?.url ? je_cms_base_url + img.url : undefined)}
							sizes="(min-width: 512px) 512px, 100vw"
							alt={img?.alternativeText}
							classNames="h-full w-full object-cover"
							loading={i === 0 ? undefined : 'lazy'}
							copyright={[{ enabled: false, name: '', url: '', size: '' }]}
						/>
					</div>
				{/each}
			</div>

			<!-- Steuerung -->
			<button
				on:click={previousImage}
				class="absolute left-fib-13 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white p-fib-5 sm:p-fib-8 rounded-full hover:bg-black/70 transition-all duration-500 ease-in-out hover:scale-110"
				aria-label="Vorheriges Bild"
			>
				<Icon name="arrow-left" classes="w-fib-21 h-fib-21" />
			</button>

			<button
				on:click={nextImage}
				class="absolute right-fib-13 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white p-fib-5 sm:p-fib-8 rounded-full hover:bg-black/70 transition-all duration-500 ease-in-out hover:scale-110"
				aria-label="Nächstes Bild"
			>
				<Icon name="arrow-right" classes="w-fib-21 h-fib-21" />
			</button>

			<div class="absolute bottom-fib-13 left-1/2 -translate-x-1/2 z-20 flex gap-fib-8">
				{#each [...files.keys()] as index (index)}
					<button
						class={`w-fib-8 h-fib-8 sm:w-fib-13 sm:h-fib-13 rounded-full transition-all duration-500 ${
							index === currentImage ? 'bg-white/90 scale-110' : 'bg-white/40 hover:bg-white/70'
						}`}
						aria-label={`Bild ${index + 1}`}
						on:click={() => (currentImage = index)}
					></button>
				{/each}
			</div>
		</div>
	{:else}
		<div class="my-fib-13">
			<div
				class="flex items-center gap-fib-13 rounded-fib-21 border border-zinc-200/70 bg-zinc-50/80 px-fib-13 py-fib-13 text-fib-16 text-zinc-700 backdrop-blur-sm dark:border-zinc-800/70 dark:bg-zinc-900/50 dark:text-zinc-300"
			>
				<!-- Icon -->
				<svg
					class="h-fib-21 w-fib-21 shrink-0 text-zinc-400 dark:text-zinc-500"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<rect x="3" y="5" width="18" height="14" rx="2" />
					<circle cx="8.5" cy="10.5" r="1.5" />
					<path d="M21 15l-5-5L5 21" />
				</svg>

				<p>Aktuell sind hier keine Bilder hinterlegt.</p>
			</div>
		</div>
	{/if}
</div>
