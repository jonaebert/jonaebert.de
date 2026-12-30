<script lang="ts">
	import { je_cms_base_url } from '#lib/store.js';
	import type { Media } from '#lib/api/models.js';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';

	export let file: Media;

	function getMediaURL(media: Media) {
		if ((media.ext === '.svg' || media.ext === '.avif') && media.url) {
			return je_cms_base_url + media?.url;
		} else if (media?.formats?.large?.url) {
			return je_cms_base_url + media?.formats?.large?.url;
		}
	}
</script>

<div class="prose max-w-none mb-6">
	<div class="relative h-auto max-w-lg overflow-hidden rounded-xl">
		<Image
			src={getMediaURL(file) ?? ''}
			srcset={coverSrcset(file?.url ? je_cms_base_url + file.url : undefined)}
			sizes="(min-width: 512px) 512px, 100vw"
			loading="lazy"
			decoding="async"
			alt={file?.alternativeText}
			classNames="h-auto max-w-lg rounded-xl object-cover"
			copyright={[]}
		/>
	</div>
</div>
