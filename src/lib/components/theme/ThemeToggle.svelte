<script lang="ts">
	import { onMount } from 'svelte';
	import type { Theme } from '#lib/util/theme.js';
	import { applyTheme, getStoredTheme, storeTheme } from '#lib/util/theme.js';
	import Icon from '#lib/components/icons/Icon.svelte';

	let theme: Theme = 'system';

	onMount(() => {
		theme = getStoredTheme();
		applyTheme(theme);
	});

	function setTheme(t: Theme) {
		theme = t;
		storeTheme(t);
		applyTheme(t);
	}

	$: idx = theme === 'light' ? 0 : theme === 'system' ? 1 : 2;
</script>

<div
	class="relative inline-flex [--step:34px] pointer-coarse:[--step:44px] pointer-coarse:border-transparent rounded-fib-13 border border-zinc-200/70 bg-white/70 p-fib-5
		dark:border-zinc-800/70 dark:bg-zinc-900/70"
	role="group"
	aria-label="Darstellungsmodus wählen"
>
	<div
		class="pointer-events-none absolute left-fib-5 top-fib-5 size-(--step) rounded-fib-13
			bg-zinc-100 dark:bg-zinc-800/90
			transition-transform duration-200 motion-reduce:transition-none ease-[cubic-bezier(.4,0,.2,1)]"
		style="transform: translateX(calc({idx} * var(--step)));"
	></div>

	<button
		type="button"
		class="relative z-10 flex size-(--step) shrink-0 items-center justify-center rounded-fib-13
			text-zinc-500 transition-colors duration-200 motion-reduce:transition-none
			hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100
			focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300/80
			dark:focus-visible:ring-zinc-700/80"
		class:text-zinc-900={theme === 'light'}
		class:dark:text-zinc-100={theme === 'light'}
		on:click={() => setTheme('light')}
		aria-label="Hellmodus"
		aria-pressed={theme === 'light'}
	>
		<Icon name="sun" classes="h-4 w-4 sm:h-fib-13 sm:w-fib-13 stroke-[1.8] sm:stroke-[1.3]" />
	</button>

	<button
		type="button"
		class="relative z-10 flex size-(--step) shrink-0 items-center justify-center rounded-fib-13
			text-zinc-500 transition-colors duration-200 motion-reduce:transition-none
			hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100
			focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300/80
			dark:focus-visible:ring-zinc-700/80"
		class:text-zinc-900={theme === 'system'}
		class:dark:text-zinc-100={theme === 'system'}
		on:click={() => setTheme('system')}
		aria-label="Systemmodus"
		aria-pressed={theme === 'system'}
	>
		<Icon name="monitor" classes="h-4 w-4 sm:h-fib-13 sm:w-fib-13 stroke-[1.8] sm:stroke-[1.3]" />
	</button>

	<button
		type="button"
		class="relative z-10 flex size-(--step) shrink-0 items-center justify-center rounded-fib-13
			text-zinc-500 transition-colors duration-200 motion-reduce:transition-none
			hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100
			focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300/80
			dark:focus-visible:ring-zinc-700/80"
		class:text-zinc-900={theme === 'dark'}
		class:dark:text-zinc-100={theme === 'dark'}
		on:click={() => setTheme('dark')}
		aria-label="Dunkelmodus"
		aria-pressed={theme === 'dark'}
	>
		<Icon name="moon" classes="h-4 w-4 sm:h-fib-13 sm:w-fib-13 stroke-[1.8] sm:stroke-[1.3]" />
	</button>
</div>
