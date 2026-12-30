// Imports
import { apiBaseUrl } from '#lib/server/env.js';
import type { CalendarEvent, Post } from '#lib/api/models.js';

const site = 'https://jonaebert.de';

// Non dynamic pages
const pages_10 = [''];
const pages_08 = [
	'about',
	'braunschweig2035',
	'braunschweig2035/climate',
	'braunschweig2035/mobilitaet',
	'braunschweig2035/quartiere',
	'contact',
	'legal/imprint',
	'legal/privacy'
];

// Building sitemap
export async function GET() {
	// Posts bei jeder Anfrage laden (die URL kommt erst zur Laufzeit aus der Umgebung)
	let posts: Post[] = [];

	try {
		const postsRes = await fetch(`${apiBaseUrl()}/blog/posts/?limit=8`);

		if (postsRes.ok) {
			posts = await postsRes.json();
		} else {
			console.error('Error fetching posts:', postsRes.statusText);
		}
	} catch (error) {
		console.error('Error fetching posts:', error);
	}

	let events: CalendarEvent[] = [];

	try {
		const eventsRes = await fetch(`${apiBaseUrl()}/calendar/events/?limit=50`);

		if (eventsRes.ok) {
			events = await eventsRes.json();
		} else {
			console.error('Error fetching events:', eventsRes.statusText);
		}
	} catch (error) {
		console.error('Error fetching events:', error);
	}

	const body = sitemap(pages_10, pages_08, posts, events);
	const response = new Response(body);
	response.headers.set('Cache-Control', 'max-age=0, s-maxage=3600');
	response.headers.set('Content-Type', 'application/xml');
	return response;
}
const sitemap = (
	pages_10: string[],
	pages_08: string[],
	posts: Post[],
	events: CalendarEvent[]
) => `<?xml version="1.0" encoding="UTF-8" ?>
<urlset
    xmlns="https://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:news="https://www.google.com/schemas/sitemap-news/0.9"
    xmlns:xhtml="https://www.w3.org/1999/xhtml"
    xmlns:mobile="https://www.google.com/schemas/sitemap-mobile/1.0"
    xmlns:image="https://www.google.com/schemas/sitemap-image/1.1"
    xmlns:video="https://www.google.com/schemas/sitemap-video/1.1"
>
    ${pages_10
			.map(
				(page) => `
                <url>
                    <loc>${site}/${page}</loc>
                    <changefreq>daily</changefreq>
                    <priority>1.00</priority>
                </url>
            `
			)
			.join('')}
    ${pages_08
			.map(
				(page) => `
                <url>
                    <loc>${site}/${page}</loc>
                    <changefreq>daily</changefreq>
                    <priority>0.80</priority>
                </url>
            `
			)
			.join('')}
    ${posts
			.map(
				(post) => `
                <url>
                    <loc>${site}/blog/${post.documentId}</loc>
                    <changefreq>weekly</changefreq>
                    <lastmod>${post.updatedAt}</lastmod>
                    <priority>0.50</priority>
                </url>
            `
			)
			.join('')}
    ${events
			.map(
				(event) => `
                <url>
                    <loc>${site}/calendar/${event.documentId}</loc>
                    <changefreq>weekly</changefreq>
                    <lastmod>${event.updatedAt}</lastmod>
                    <priority>0.50</priority>
                </url>
            `
			)
			.join('')}
</urlset>`;
