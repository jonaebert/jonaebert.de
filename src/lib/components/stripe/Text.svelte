<script lang="ts">
	// Rich-Text-Knoten aus dem CMS (Strapi-Blocks)
	type RichNode = {
		type?: string;
		text?: string;
		url?: string;
		target?: string;
		bold?: boolean;
		italic?: boolean;
		underline?: boolean;
		strikethrough?: boolean;
		level?: number;
		format?: string;
		children?: RichNode[];
	};

	export let body: RichNode[];

	function escapeHtml(html: string): string {
		return html
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#039;');
	}

	// Nur unkritische Link-Ziele zulassen. Schema-Prüfung über den URL-Parser, damit Tricks
	// wie eingestreute Steuerzeichen oder Großschreibung ("JaVaScript:") nicht durchkommen.
	const ALLOWED_PROTOCOLS = ['https:', 'http:', 'mailto:', 'tel:'];

	function safeUrl(url: unknown): string | null {
		// Erst trimmen, dann prüfen: Geprüft werden muss genau der Wert, der ausgegeben wird.
		const href = typeof url === 'string' ? url.trim() : '';
		if (!href) return null;
		try {
			// Die Basis dient nur dazu, relative Links (/kontakt, #anker) parsen zu können.
			const { protocol } = new URL(href, 'https://jonaebert.de');
			return ALLOWED_PROTOCOLS.includes(protocol) ? href : null;
		} catch {
			return null;
		}
	}

	// Alle Werte aus dem CMS werden maskiert, das Ergebnis geht in {@html}.
	function childrenToHtml(item: RichNode): string {
		return (item.children ?? [])
			.map((child) => {
				// Formatierungen anwenden
				const classes: string[] = [];
				if (child.bold) classes.push('font-bold');
				if (child.italic) classes.push('italic');
				if (child.underline) classes.push('underline');
				if (child.strikethrough) classes.push('line-through');

				if (child.type === 'text') {
					// Zeilenumbrüche (\n) in <br> umwandeln
					const text = String(child.text ?? '')
						.split('\n')
						.map(escapeHtml)
						.join('<br>');

					return `<span class="${classes.join(' ')}">${text}</span>`;
				} else if (child.type === 'link') {
					const innerHtml = childrenToHtml(child);
					const href = safeUrl(child.url);
					if (!href) return innerHtml;

					const classAttr = classes.length ? ` class="${classes.join(' ')}"` : '';
					const target = child.target === '_self' ? '_self' : '_blank';

					return `<a target="${target}" rel="noopener noreferrer" href="${escapeHtml(href)}"${classAttr}>${innerHtml} 🔗</a>`;
				}

				return '';
			})
			.join('');
	}

	function getHeadingClass(level: number | undefined): string {
		const classes: Record<number, string> = {
			1: 'text-fib-34 sm:text-fib-34 font-semibold tracking-tight text-zinc-950 dark:text-zinc-50',
			2: 'text-fib-21 sm:text-fib-21 font-semibold tracking-tight text-zinc-950 dark:text-zinc-50',
			3: 'text-fib-21 sm:text-fib-21 font-semibold tracking-tight text-zinc-950 dark:text-zinc-50',
			4: 'text-fib-21 font-semibold text-zinc-900 dark:text-zinc-100',
			5: 'text-fib-16 font-semibold text-zinc-900 dark:text-zinc-100',
			6: 'text-fib-16 font-medium text-zinc-900 dark:text-zinc-100'
		};
		return classes[level ?? 0] || '';
	}
</script>

<div class="prose max-w-none mb-fib-21 text-zinc-800 dark:text-zinc-300">
	{#each body as item, idx (idx)}
		{#if item.type === 'paragraph'}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- Werte aus dem CMS werden vorher maskiert (childrenToHtml) -->
			{@html (() => {
				const html = childrenToHtml(item);
				return `<p class="my-fib-13 leading-relaxed">${html}</p>`;
			})()}
		{:else if item.type === 'heading'}
			<svelte:element this={`h${item.level}`} class={getHeadingClass(item.level)}>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- Werte aus dem CMS werden vorher maskiert (childrenToHtml) -->
				{@html (() => {
					const html = childrenToHtml(item);
					return `<p class="my-fib-13 leading-relaxed">${html}</p>`;
				})()}
			</svelte:element>
		{:else if item.type === 'list'}
			<svelte:element
				this={item.format === 'ordered' ? 'ol' : 'ul'}
				class={item.format === 'ordered'
					? 'mb-fib-21 my-fib-13 list-decimal list-inside pl-fib-21'
					: 'mb-fib-21 my-fib-13 list-disc list-inside pl-fib-21'}
			>
				{#each item.children as child, idx (idx)}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- Werte aus dem CMS werden vorher maskiert (childrenToHtml) -->
					{@html (() => {
						const html = childrenToHtml(child);
						return `<li class="my-fib-13 leading-relaxed">${html}</li>`;
					})()}
				{/each}
			</svelte:element>
		{:else if item.type === 'code'}
			<div
				class="my-fib-13 relative bg-zinc-100 dark:bg-zinc-900 rounded-fib-13 p-fib-21 h-auto max-w-4xl overflow-auto"
			>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- Werte aus dem CMS werden vorher maskiert (childrenToHtml) -->
				<pre>{@html (() => {
						const html = childrenToHtml(item);
						return `<code class="leading-relaxed text-fib-16 text-zinc-800 dark:text-zinc-200 whitespace-pre">${html}</code>`;
					})()}</pre>
			</div>
		{:else if item.type === 'image'}
			<div class="my-fib-21">
				<div
					class="flex items-start gap-fib-13 rounded-fib-21 border border-amber-200/70 bg-amber-50/80 px-fib-21 py-fib-13 text-fib-16 text-amber-900 backdrop-blur-sm dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200"
				>
					<svg
						class="mt-fib-2 h-fib-21 w-fib-21 shrink-0 text-amber-500 dark:text-amber-400"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 9v4" />
						<path d="M12 17h.01" />
						<path
							d="M10.29 3.86l-7.4 12.8A2 2 0 004.6 20h14.8a2 2 0 001.71-3.34l-7.4-12.8a2 2 0 00-3.42 0z"
						/>
					</svg>

					<div>
						<p class="font-medium">Falsche Verwendung</p>
						<p class="text-fib-13 opacity-80">
							Bitte die <span class="font-mono">Image</span>-Komponente nutzen.
						</p>
					</div>
				</div>
			</div>
		{:else if item.type === 'quote'}
			<div class="my-fib-21">
				<div
					class="flex items-start gap-fib-13 rounded-fib-21 border border-amber-200/70 bg-amber-50/80 px-fib-21 py-fib-13 text-fib-16 text-amber-900 backdrop-blur-sm dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200"
				>
					<svg
						class="mt-fib-2 h-fib-21 w-fib-21 shrink-0 text-amber-500 dark:text-amber-400"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 9v4" />
						<path d="M12 17h.01" />
						<path
							d="M10.29 3.86l-7.4 12.8A2 2 0 004.6 20h14.8a2 2 0 001.71-3.34l-7.4-12.8a2 2 0 00-3.42 0z"
						/>
					</svg>

					<div>
						<p class="font-medium">Falsche Verwendung</p>
						<p class="text-fib-13 opacity-80">
							Bitte die <span class="font-mono">Quote</span>-Komponente nutzen.
						</p>
					</div>
				</div>
			</div>
		{:else}
			<div class="my-fib-21">
				<div
					class="flex items-start gap-fib-13 rounded-fib-21 border border-rose-200/70 bg-rose-50/80 px-fib-21 py-fib-13 text-fib-16 text-rose-900 backdrop-blur-sm dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-200"
				>
					<svg
						class="mt-fib-2 h-fib-21 w-fib-21 shrink-0 text-rose-500 dark:text-rose-400"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<line x1="12" y1="8" x2="12" y2="12" />
						<circle cx="12" cy="16" r="1" />
					</svg>

					<div>
						<p class="font-medium">Unbekannter Typ</p>
						<p class="text-fib-13 opacity-80">
							<span class="font-mono">{item.type}</span>
						</p>
					</div>
				</div>
			</div>
		{/if}
	{/each}
</div>
