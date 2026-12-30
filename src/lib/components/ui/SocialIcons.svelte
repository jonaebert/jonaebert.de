<script lang="ts">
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

	type SocialLink = {
		href: string;
		icon?: any;
		/** Offizielles Logo als Bild, wo es keine Schriftsymbol-Variante gibt. */
		image?: string;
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
			image: '/logo/wsocial.png',
			label: 'W Social'
		},
		{ href: 'https://www.youtube.com/@jonaebertbs', icon: faYoutube, label: 'YouTube' },
		{ href: 'https://www.tiktok.com/@jonaebertbs', icon: faTiktok, label: 'TikTok' },
		{ href: 'https://www.linkedin.com/in/jonaebert', icon: faLinkedinIn, label: 'LinkedIn' },
		{ href: 'https://github.com/jonaebert', icon: faGithub, label: 'GitHub' },
		{ href: '/rss.xml', icon: faRss, label: 'RSS Feed' }
	];
</script>

<div class="grid grid-cols-6 gap-2 sm:gap-3">
	{#each socialLinks as { href, icon, image, label }}
		<a
			{href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={label}
			title={label}
			class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 {onTanne
				? 'bg-white/10 text-sand ring-1 ring-sand/40 hover:bg-white/20 focus-visible:ring-sand focus-visible:ring-offset-tanne'
				: 'bg-accent text-on-accent hover:bg-accent-hover focus-visible:ring-accent'}"
		>
			{#if image}
				<img src={image} alt="" class="h-full w-full rounded-full" draggable="false" />
			{:else}
				<Fa {icon} size="lg" />
			{/if}
		</a>
	{/each}
</div>
