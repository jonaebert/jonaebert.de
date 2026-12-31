<script lang="ts">
	import { resolve } from '$app/paths';
	import ThemeToggle from '#lib/components/theme/ThemeToggle.svelte';
	import { name, pronouns } from '#lib/store.js';
	import { onMount } from 'svelte';

	const navItems = [
		{ href: '/', label: 'Home' },
		{ href: '/about', label: 'Über mich' }
	] as const;

	let mobileOpen = false;

	function toggleMobile() {
		mobileOpen = !mobileOpen;
	}
	function closeMobile() {
		mobileOpen = false;
	}

	onMount(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') closeMobile();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

<header
	class="site-header sticky top-0 z-50 border-b border-zinc-200/70 dark:border-zinc-800/70 backdrop-blur
		{mobileOpen
		? 'menu-glass max-lg:bg-sand/85 max-lg:dark:bg-zinc-950/85 max-lg:backdrop-blur-xl'
		: 'bg-sand/70 dark:bg-zinc-950/60'} lg:bg-sand/70 lg:dark:bg-zinc-950/60"
>
	<div class="mx-auto max-w-6xl px-fib-21 lg:px-fib-34">
		<!-- Top row -->
		<div class="min-h-fib-55 flex items-center justify-between gap-fib-13">
			<a
				href={resolve('/')}
				class="group tap-y flex items-center gap-fib-8 min-w-0"
				on:click={closeMobile}
			>
				<img
					src="/logo/favicon/favicon-96x96.png"
					width="36"
					height="36"
					alt=""
					class="h-fib-34 w-fib-34 shrink-0"
				/>

				<!-- Title block -->
				<div class="min-w-0 leading-tight">
					<div class="truncate font-semibold tracking-tight text-fib-16">
						{name}
						<span class="hidden sm:inline text-zinc-600 dark:text-zinc-400 font-medium">
							({pronouns})
						</span>
					</div>
				</div>
			</a>

			<!-- Right controls -->
			<div class="flex items-center gap-fib-8 shrink-0">
				<!-- Theme toggle (auf xs leicht kleiner) -->
				<div class="scale-[0.9] sm:scale-100 origin-right">
					<ThemeToggle />
				</div>

				<!-- Desktop nav -->
				<nav aria-label="Hauptnavigation" class="hidden lg:flex items-center gap-fib-5">
					{#each navItems as item, idx (idx)}
						<a
							href={resolve(item.href)}
							class="px-fib-13 py-fib-8 rounded-fib-13 text-fib-16 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100/70 dark:hover:bg-zinc-900/60 transition"
						>
							{item.label}
						</a>
					{/each}
				</nav>

				<!-- Mach's Grün -->
				<a
					href={resolve('/braunschweig2035')}
					class="btn btn-secondary hidden lg:inline-flex py-fib-8"
				>
					Braunschweig 2035
				</a>

				<!-- Desktop contact -->
				<a href={resolve('/contact')} class="btn btn-primary hidden lg:inline-flex py-fib-8">
					Kontakt
				</a>

				<!-- Mobile menu button -->
				<button
					type="button"
					class="lg:hidden inline-flex items-center justify-center h-fib-34 w-fib-34 pointer-coarse:size-11 rounded-fib-13 border border-zinc-200/70 dark:border-zinc-800/70 bg-white/60 dark:bg-zinc-950/40 hover:bg-zinc-100/70 dark:hover:bg-zinc-900/60 transition"
					aria-label="Menü öffnen"
					aria-expanded={mobileOpen}
					aria-controls="mobile-nav"
					on:click={toggleMobile}
				>
					<!-- Hamburger / X -->
					{#if mobileOpen}
						<svg
							viewBox="0 0 24 24"
							class="h-fib-21 w-fib-21"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
						>
							<path d="M6 6l12 12" />
							<path d="M18 6L6 18" />
						</svg>
					{:else}
						<svg
							viewBox="0 0 24 24"
							class="h-fib-21 w-fib-21"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
						>
							<path d="M4 7h16" />
							<path d="M4 12h16" />
							<path d="M4 17h16" />
						</svg>
					{/if}
				</button>
			</div>
		</div>

		<!-- Mobile dropdown -->
		<div
			id="mobile-nav"
			class="lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out
				{mobileOpen ? 'max-h-96 opacity-100 pb-fib-21' : 'max-h-0 opacity-0 pb-0'}"
		>
			<div class="pt-fib-8">
				<div class="grid gap-fib-5">
					{#each navItems as item, idx (idx)}
						<a
							href={resolve(item.href)}
							on:click={closeMobile}
							class="px-fib-13 py-fib-13 rounded-fib-13 text-fib-16 font-medium text-zinc-700 dark:text-zinc-200 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100/70 dark:hover:bg-zinc-900/60 transition"
						>
							{item.label}
						</a>
					{/each}

					<a
						href={resolve('/braunschweig2035')}
						on:click={closeMobile}
						class="btn btn-secondary mt-fib-5 py-fib-13"
					>
						Braunschweig 2035
					</a>

					<a
						href={resolve('/contact')}
						on:click={closeMobile}
						class="btn btn-primary mt-fib-5 py-fib-13"
					>
						Kontakt
					</a>
				</div>
			</div>
		</div>
	</div>
</header>
