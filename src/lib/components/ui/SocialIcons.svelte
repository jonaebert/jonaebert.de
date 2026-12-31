<script lang="ts">
	import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';
	import Fa from 'svelte-fa';
	import {
		faInstagram,
		faThreads,
		faYoutube,
		faTiktok,
		faLinkedinIn,
		faMastodon,
		faBluesky,
		faFacebookF,
		faGithub
	} from '@fortawesome/free-brands-svg-icons'; // For new Icons: https://fontawesome.com/search
	import { faRss } from '@fortawesome/free-solid-svg-icons';

	/** Auf Tanne-Grund (z. B. Footer): helle, zurückhaltende Kreise statt Akzentfarbe. */
	export let onTanne = false;

	// Zeichen von W Social, einfarbig aus dem offiziellen Logo (wsocial.eu) übernommen.
	const wSocialGlyph =
		'M25.34 12.87H15.9L29.96 45.83L35.04 37.19L25.34 12.87Z M32.26 21.26L35.16 16.66C36.28 14.88 38.97 15.24 39.59 17.25L42.77 27.62L47.06 12.87H56.19L42.78 45.92L32.27 21.26H32.26Z M35.31 28.32L37.6 24.69C38.73 22.9 41.43 23.27 42.05 25.28L42.77 27.62L48.56 7.6H58.33L42.76 45.91L35.3 28.31L35.31 28.32Z';

	type SocialLink = {
		href: string;
		icon?: IconDefinition;
		/** Einfarbiges Zeichen als SVG-Pfad (viewBox 15 7 46 40), wo Font Awesome kein Symbol hat. */
		glyph?: string;
		label: string;
	};

	const socialLinks: SocialLink[] = [
		{ href: 'https://www.instagram.com/jonaebertbs', icon: faInstagram, label: 'Instagram' },
		{ href: 'https://www.threads.net/@jonaebertbs', icon: faThreads, label: 'Threads' },
		{
			href: 'https://www.facebook.com/profile.php?id=61585717786862',
			icon: faFacebookF,
			label: 'Facebook'
		},
		{ href: 'https://mastodon.social/@jonaebertbs', icon: faMastodon, label: 'Mastodon' },
		{ href: 'https://bsky.app/profile/jonaebertbs.bsky.social', icon: faBluesky, label: 'Bluesky' },
		{
			href: 'https://wsocial.eu/profile/jonaebertbs.wsocial.eu',
			glyph: wSocialGlyph,
			label: 'W Social'
		},
		{ href: 'https://www.youtube.com/@jonaebertbs', icon: faYoutube, label: 'YouTube' },
		{ href: 'https://www.tiktok.com/@jonaebertbs', icon: faTiktok, label: 'TikTok' },
		{ href: 'https://www.linkedin.com/in/jonaebert', icon: faLinkedinIn, label: 'LinkedIn' },
		{ href: 'https://github.com/jonaebert', icon: faGithub, label: 'GitHub' },
		{ href: '/rss.xml', icon: faRss, label: 'RSS Feed' }
	];
</script>

<div
	class="flex w-full max-w-[calc(6*44px+5*8px)] flex-wrap gap-fib-8 pointer-fine:max-w-[calc(6*34px+5*13px)] sm:gap-fib-13"
>
	{#each socialLinks as { href, icon, glyph, label }, idx (idx)}
		<a
			{href}
			target="_blank"
			rel="noopener noreferrer external"
			aria-label={label}
			title={label}
			class="inline-flex h-fib-34 w-fib-34 pointer-coarse:size-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 {onTanne
				? 'bg-white/10 text-sand ring-1 ring-sand/40 hover:bg-white/20 focus-visible:ring-sand focus-visible:ring-offset-tanne'
				: 'bg-accent text-on-accent hover:bg-accent-hover focus-visible:ring-accent'}"
		>
			{#if glyph}
				<svg viewBox="15 7 46 40" class="h-[1.4rem]" fill="currentColor" aria-hidden="true">
					<path d={glyph} />
				</svg>
			{:else}
				<Fa icon={icon!} size="lg" />
			{/if}
		</a>
	{/each}
</div>
