import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import type { CopyrightEntry, Post, PostWithCopyright } from '#lib/api/models.js';
import { getCopyright } from '#lib/util/copyright.js';

function toTs(v: unknown): number {
	const d = typeof v === 'string' ? new Date(v) : v instanceof Date ? v : null;
	const t = d ? d.getTime() : NaN;
	return Number.isFinite(t) ? t : 0;
}

export const load: PageServerLoad = async ({ fetch, params }) => {
	const client = api(fetch);

	// 1) aktuellen Post laden
	const postSource: Post = await client.get('/blog/post/{post_id}', {
		params: { post_id: params.blogslug }
	});

	// 1.1) Copyright laden (wenn cover vorhanden)
	let postCopyright: CopyrightEntry | null = null;
	if (postSource?.cover?.documentId) {
		try {
			postCopyright = await getCopyright(postSource?.cover?.documentId, fetch);
		} catch {
			// Copyright ist optional; ohne bleibt es null
		}
	}

	// 1.2) Post mit Copyright anreichern (postCopyright ist null, wenn kein cover oder kein Copyright vorhanden)
	const post: PostWithCopyright = {
		...postSource,
		copyright: postCopyright
	};

	// 2) alle Posts
	const posts = await client.get('/blog/posts/');

	// 3) Sortierung: neu -> alt (publishedAt fallback createdAt), dann title
	const sorted = [...posts].sort((a, b) => {
		const at = toTs(a.createdAt);
		const bt = toTs(b.createdAt);
		if (at !== bt) return bt - at;
		return String(a.title ?? '').localeCompare(String(b.title ?? ''));
	});

	// 4) Index + prev/next (in der Liste neu->alt)
	const currentId = String(post.documentId ?? params.blogslug);
	const idx = sorted.findIndex((p) => String(p.documentId) === currentId);

	// "previous" = neuerer Beitrag, "next" = älterer Beitrag (weil Liste neu->alt)
	const previousPostSource = idx > 0 ? sorted[idx - 1] : null;
	const nextPostSource = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null;

	// 5) prev/next mit Copyright anreichern (wenn cover vorhanden)
	// 5.1) previous
	let previousPostCopyright: CopyrightEntry | null = null;
	if (previousPostSource?.id !== undefined && previousPostSource?.cover?.documentId) {
		try {
			previousPostCopyright = await getCopyright(previousPostSource?.cover?.documentId, fetch);
		} catch {
			// Copyright ist optional; ohne bleibt es null
		}
	}
	const previousPost: PostWithCopyright = {
		...previousPostSource,
		copyright: previousPostCopyright
	};

	// 5.2) next
	let nextPostCopyright: CopyrightEntry | null = null;
	if (nextPostSource?.id !== undefined && nextPostSource?.cover?.documentId) {
		try {
			nextPostCopyright = await getCopyright(nextPostSource?.cover?.documentId, fetch);
		} catch {
			// Copyright ist optional; ohne bleibt es null
		}
	}
	const nextPost: PostWithCopyright = {
		...nextPostSource,
		copyright: nextPostCopyright
	};

	return { post, previousPost, nextPost };
};
