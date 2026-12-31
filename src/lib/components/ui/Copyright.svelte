<script lang="ts">
	import { browser } from '$app/env';
	import { portal } from '#lib/actions/portal.js';
	import { tick, onDestroy } from 'svelte';

	export let copyright:
		| {
				enabled: boolean;
				name: string | null | undefined;
				url: string | null | undefined;
				size: 'xs' | 'sm' | 'md' | '';
		  }[]
		| null
		| undefined = [];

	let open = false;
	let pinned = false;
	let closeTimer: ReturnType<typeof setTimeout> | null = null;
	export let rootEl: HTMLDivElement | null = null;
	let triggerEl: HTMLButtonElement | null = null;
	let tooltipEl: HTMLDivElement | null = null;

	let pos = { top: 0, left: 0, placement: 'top' as 'top' | 'bottom', arrowLeft: 0 };

	$: copyrightItem = copyright?.[0];
	$: show = Boolean(copyrightItem?.enabled);
	$: hasUrl = Boolean(
		copyrightItem?.url &&
		(copyrightItem.url.startsWith('https://') || copyrightItem.url.startsWith('http://'))
	);

	$: sizeCls =
		copyrightItem?.size === 'xs'
			? 'h-4 w-4 text-fib-13'
			: copyrightItem?.size === 'sm'
				? 'h-fib-21 w-fib-21 text-fib-13'
				: 'h-fib-21 w-fib-21 text-fib-13';

	// eindeutige ID pro Komponenten-Instanz
	const uid =
		typeof crypto !== 'undefined' && 'randomUUID' in crypto
			? crypto.randomUUID()
			: `tt-${Math.random().toString(36).slice(2)}`;

	const tooltipId = `copyright-tooltip-${uid}`;
	const titleId = `copyright-title-${uid}`;

	async function focusTooltip() {
		if (!browser || !tooltipEl) return;

		await tick();

		// bevorzugt: Link (wenn vorhanden)
		const first = tooltipEl.querySelector<HTMLElement>(
			'a, button, [tabindex]:not([tabindex="-1"])'
		);

		if (first) first.focus();
		else tooltipEl.focus(); // tooltip container (tabindex=-1)
	}

	function clearCloseTimer() {
		if (closeTimer) {
			clearTimeout(closeTimer);
			closeTimer = null;
		}
	}

	function openFromHover() {
		if (!browser) return;
		clearCloseTimer();
		if (pinned) return;
		open = true;
	}

	function scheduleCloseFromHover() {
		if (!browser) return;
		if (pinned) return;
		clearCloseTimer();
		closeTimer = setTimeout(() => {
			open = false;
		}, 250);
	}

	function openPinned() {
		if (!browser) return;
		clearCloseTimer();
		pinned = true;
		open = true;
		focusTooltip();
	}

	function closeAll({ restoreFocus = true } = {}) {
		clearCloseTimer();
		open = false;
		pinned = false;

		if (restoreFocus) {
			(triggerEl as HTMLElement | null)?.focus();
		}
	}

	function toggle(e: MouseEvent) {
		e.preventDefault();
		e.stopPropagation();

		if (!open || !pinned) {
			openPinned();
		} else {
			closeAll();
		}
	}

	function close() {
		closeAll();
	}

	async function updatePosition() {
		if (!browser || !triggerEl || !tooltipEl) return;

		const r = triggerEl.getBoundingClientRect();

		const tw = tooltipEl.offsetWidth;
		const th = tooltipEl.offsetHeight;

		const gap = 8;
		const pad = 8;

		const triggerCenterX = r.left + r.width / 2;

		// Tooltip horizontal zentriert auf Trigger
		let left = triggerCenterX - tw / 2;

		// Standard: oben
		let top = r.top - th - gap;
		let placement: 'top' | 'bottom' = 'top';

		// flip nach unten
		if (top < pad) {
			placement = 'bottom';
			top = r.bottom + gap;
		}

		// clamp im viewport
		const minLeft = pad;
		const maxLeft = window.innerWidth - tw - pad;

		const clampedLeft = Math.max(minLeft, Math.min(left, maxLeft));

		// arrow position relativ zur Tooltip-Box:
		// TriggerCenter - TooltipLeft (clamped), dann clamp innerhalb Tooltip
		let arrowLeft = triggerCenterX - clampedLeft;

		// Arrow nicht direkt am Rand kleben lassen
		const arrowPad = 12; // px Abstand links/rechts im Tooltip
		arrowLeft = Math.max(arrowPad, Math.min(arrowLeft, tw - arrowPad));

		// vertical clamp (Fallback)
		top = Math.max(pad, Math.min(top, window.innerHeight - th - pad));

		pos = { top, left: clampedLeft, placement, arrowLeft };
	}

	function onDocPointerDown(e: PointerEvent) {
		if (!open) return;
		const t = e.target as Node | null;
		if (rootEl && t && rootEl.contains(t)) return;
		if (tooltipEl && t && tooltipEl.contains(t)) return;
		close();
	}

	function onDocKeyDown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') close();
	}

	function onReflow() {
		if (!open) return;
		updatePosition();
	}

	$: if (browser) {
		if (open) {
			tick().then(updatePosition);

			document.addEventListener('pointerdown', onDocPointerDown, true);
			document.addEventListener('keydown', onDocKeyDown, true);

			window.addEventListener('scroll', onReflow, true);
			window.addEventListener('resize', onReflow);
		} else {
			document.removeEventListener('pointerdown', onDocPointerDown, true);
			document.removeEventListener('keydown', onDocKeyDown, true);
			window.removeEventListener('scroll', onReflow, true);
			window.removeEventListener('resize', onReflow);
		}
	}

	onDestroy(() => {
		clearCloseTimer();
		if (!browser) return;
		document.removeEventListener('pointerdown', onDocPointerDown, true);
		document.removeEventListener('keydown', onDocKeyDown, true);
		window.removeEventListener('scroll', onReflow, true);
		window.removeEventListener('resize', onReflow);
	});
</script>

<div class="relative block w-full h-full" bind:this={rootEl}>
	{#if show}
		<div
			class="absolute right-fib-5 bottom-fib-5 z-20 pointer-coarse:right-fib-21 pointer-coarse:bottom-fib-21"
		>
			<button
				bind:this={triggerEl}
				type="button"
				class={`relative grid place-items-center pointer-coarse:after:absolute pointer-coarse:after:-inset-[14px] pointer-coarse:after:content-[''] ${sizeCls} rounded-full bg-white/95 text-black border border-zinc-200/70 cursor-pointer hover:bg-white
				        focus:outline-none focus:ring-2 focus:ring-accent/40 leading-none`}
				aria-haspopup="dialog"
				aria-expanded={open}
				aria-controls={tooltipId}
				aria-describedby={open ? tooltipId : undefined}
				aria-label={`Copyright anzeigen: ${copyrightItem?.name}`}
				on:pointerdown|stopPropagation|preventDefault
				on:click={toggle}
				on:pointerenter|stopPropagation={() => openFromHover()}
				on:pointerleave|stopPropagation={() => scheduleCloseFromHover()}
				on:focus={() => openFromHover()}
				on:blur={() => scheduleCloseFromHover()}
			>
				<svg viewBox="0 0 24 24" aria-hidden="true" class="block" width="1em" height="1em">
					<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"></circle>

					<path
						d="M14.8 9.3a4 4 0 1 0 0 5.4"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
					></path>
				</svg>
			</button>
		</div>

		{#if open}
			<div
				bind:this={tooltipEl}
				use:portal
				class="fixed z-9999"
				style={`top:${pos.top}px; left:${pos.left}px;`}
				id={tooltipId}
				tabindex="-1"
				role="dialog"
				aria-labelledby={titleId}
				on:pointerdown|stopPropagation
				on:pointerenter|stopPropagation={() => openFromHover()}
				on:pointerleave|stopPropagation={() => scheduleCloseFromHover()}
			>
				<div
					class="rounded-fib-13 border border-zinc-200/70 dark:border-zinc-800/70
					       bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100
					       px-fib-13 py-fib-8 text-fib-13 leading-snug
					       w-fit max-w-[min(22rem,calc(100vw-2rem))]"
				>
					<div class="font-medium">Copyright</div>
					<div class="mt-fib-5 wrap-break-word">
						{#if hasUrl}
							<a
								href={copyrightItem?.url}
								target="_blank"
								rel="noopener noreferrer external"
								class="link cursor-pointer"
								on:click|stopPropagation
							>
								© {copyrightItem?.name}
								<!-- Link icon -->
								<svg
									viewBox="0 0 24 24"
									class="ml-fib-5 inline-block h-fib-13 w-fib-13 align-text-bottom"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
									aria-hidden="true"
								>
									<path d="M10 13a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13"></path>

									<path d="M14 11a5 5 0 0 1 0 7L12.5 19.5a5 5 0 0 1-7-7L7 11"></path>
								</svg>
							</a>
						{:else}
							<span>© {copyrightItem?.name}</span>
						{/if}
					</div>
					<div class="mt-fib-8 flex justify-end">
						<button
							type="button"
							class="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
							on:click|stopPropagation={() => close()}
						>
							Schließen
						</button>
					</div>
				</div>

				{#if pos.placement === 'top'}
					<div
						class="absolute top-full w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-t-6 border-t-white dark:border-t-zinc-950"
						style={`left:${pos.arrowLeft}px; transform:translateX(-50%);`}
					></div>
					<div
						class="absolute top-full -mt-px w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-t-6 border-t-zinc-200/70 dark:border-t-zinc-800/70"
						style={`left:${pos.arrowLeft}px; transform:translateX(-50%);`}
					></div>
				{:else}
					<div
						class="absolute bottom-full w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-b-6 border-b-white dark:border-b-zinc-950"
						style={`left:${pos.arrowLeft}px; transform:translateX(-50%);`}
					></div>
					<div
						class="absolute bottom-full -mb-px w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-b-6 border-b-zinc-200/70 dark:border-b-zinc-800/70"
						style={`left:${pos.arrowLeft}px; transform:translateX(-50%);`}
					></div>
				{/if}
			</div>
		{/if}
	{/if}
</div>
