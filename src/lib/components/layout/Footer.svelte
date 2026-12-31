<script lang="ts">
	import { resolve } from '$app/paths';
	import { name, pronouns, tagline } from '#lib/store.js';
	import SocialIcons from '#lib/components/ui/SocialIcons.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';

	const legalLinks = [
		{ href: '/legal/imprint', label: 'Impressum' },
		{ href: '/legal/privacy', label: 'Datenschutzerklärung' },
		{ href: '/legal/accessibility', label: 'Barrierefreiheit' },
		{ href: '/contact?barrier=true', label: 'Barriere melden' }
	] as const;

	const recLinks = [
		{ href: 'https://gruenebs.de/', label: 'GRÜNE Braunschweig' },
		{
			href: 'https://gruene-braunschweig-ratsfraktion.de/',
			label: 'Ratsgruppe BÜNDNIS 90/DIE GRÜNEN – Volt – Die PARTEI'
		},
		{ href: 'https://gj-braunschweig.de/', label: 'GRÜNE JUGEND Braunschweig' }
	];

	const yearFrom = 2023;
	const currentYear = new Date().getFullYear();
	const version = __APP_VERSION__;
</script>

<footer class="relative overflow-hidden bg-tanne text-sand">
	<BubbleBackground className="z-0 hidden sm:block" ground="tanne" />

	<div
		class="relative z-10 mx-auto max-w-6xl px-fib-13 py-fib-21 sm:px-fib-21 sm:py-fib-55 lg:px-fib-34"
	>
		<div class="rounded-fib-21 border border-white/15 bg-white/5 p-fib-13 sm:p-fib-21 lg:p-fib-34">
			<div class="grid gap-fib-21 sm:gap-fib-34 lg:grid-cols-12 lg:gap-fib-55">
				<div class="lg:col-span-5">
					<div class="eyebrow-on-image hidden scale-105 sm:inline-flex">
						<span class="eyebrow-dot"></span>
						<span>{tagline}</span>
					</div>

					<div class="sm:mt-fib-13">
						<h2
							class="text-fib-21 sm:mt-fib-13 font-semibold tracking-tight text-white sm:text-fib-34"
						>
							<span class="font-bold text-grashalm">{name}</span>
							<span class="ml-fib-8 text-sand/80">({pronouns})</span>
						</h2>
					</div>

					<div class="mt-fib-13 grid grid-cols-2 gap-fib-13 sm:mt-fib-21 sm:flex sm:flex-wrap">
						<a
							href={resolve('/about')}
							class="btn bg-grashalm text-tanne-deep hover:bg-grashalm/85 sm:w-auto"
						>
							Über mich
						</a>

						<a
							href={resolve('/contact')}
							class="btn text-sand ring-1 ring-sand/50 ring-inset hover:bg-white/10 sm:w-auto"
						>
							Kontakt
						</a>
					</div>
				</div>

				<div class="lg:col-span-7">
					<div class="grid gap-fib-13 sm:grid-cols-2 sm:gap-fib-21">
						<div class="sm:rounded-fib-21 sm:border sm:border-white/15 sm:bg-white/5 sm:p-fib-21">
							<div class="inline-flex items-center gap-fib-8 text-fib-16 font-semibold text-white">
								<Icon name="scale" classes="h-4 w-4 text-grashalm" />
								<span>Rechtliches</span>
							</div>

							<nav aria-label="Rechtliches" class="mt-fib-13 flex flex-col">
								{#each legalLinks as item, idx (idx)}
									<a
										class="tap-y flex items-center py-fib-5 text-fib-16 text-sand/80 transition hover:text-white hover:underline underline-offset-4"
										href={resolve(item.href)}
									>
										{item.label}
									</a>
								{/each}
							</nav>
						</div>

						<div class="sm:rounded-fib-21 sm:border sm:border-white/15 sm:bg-white/5 sm:p-fib-21">
							<div class="inline-flex items-center gap-fib-8 text-fib-16 font-semibold text-white">
								<Icon name="compass" classes="h-4 w-4 text-grashalm" />
								<span>Empfehlungen</span>
							</div>

							<nav aria-label="Empfehlungen" class="mt-fib-13 flex flex-col">
								{#each recLinks as item, idx (idx)}
									<a
										class="tap-y flex items-center py-fib-5 text-fib-16 text-sand/80 transition hover:text-white hover:underline underline-offset-4"
										href={item.href}
										target="_blank"
										rel="noopener noreferrer"
									>
										{item.label}
									</a>
								{/each}
							</nav>
						</div>
					</div>
				</div>
			</div>

			<div class="mt-fib-21 border-t border-white/15 pt-fib-13 sm:mt-fib-34 sm:pt-fib-21">
				<div class="flex flex-col gap-fib-13 lg:flex-row lg:items-end lg:justify-between">
					<div class="space-y-fib-8">
						<p class="text-fib-16 text-sand/80">
							&copy; {yearFrom}{yearFrom !== currentYear ? `–${currentYear}` : ''}
							{name}. Alle Rechte vorbehalten.
						</p>

						<p class="text-fib-13 leading-relaxed text-sand/80">
							Entwickelt mit
							<a
								href="https://kit.svelte.dev/"
								target="_blank"
								rel="noopener noreferrer"
								class="transition hover:text-white hover:underline"
							>
								SvelteKit
							</a>
							und
							<a
								href="https://tailwindcss.com/"
								target="_blank"
								rel="noopener noreferrer"
								class="transition hover:text-white hover:underline"
							>
								Tailwind CSS
							</a>. Server-Betrieb bei
							<a
								href="https://www.hetzner.com/de/"
								target="_blank"
								rel="noopener noreferrer"
								class="transition hover:text-white hover:underline"
							>
								Hetzner
							</a>
							mit
							<a
								href="https://coolify.io/"
								target="_blank"
								rel="noopener noreferrer"
								class="transition hover:text-white hover:underline"
							>
								Coolify
							</a>.
						</p>

						<p class="text-fib-13 text-sand/80">Version {version}</p>
					</div>

					<div class="w-fit">
						<SocialIcons onTanne />
					</div>
				</div>
			</div>
		</div>
	</div>
</footer>
