<!--
  Gemeinsamer Abschluss der Braunschweig-2035-Seiten.
  Grund Tanne, Text Sand, ein Grashalm-Slogan; in beiden Farbmodi gleich, damit die Kontraste stimmen.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<section class="rounded-2xl bg-tanne px-4 py-16 text-sand sm:px-6 lg:px-8">
	<div class="text-center">
		<h2 class="mb-6 text-4xl font-bold md:text-5xl text-grashalm">Mach's Grün</h2>
		<p class="mx-auto mb-8 max-w-2xl text-lg text-sand">
			Lassen Sie uns gemeinsam Braunschweig zukunftsfähig gestalten – sozial, klimagerecht und
			lebenswert für alle.
		</p>
		<div class="flex flex-wrap justify-center gap-4">
			<a
				href="https://gruenebs.de/"
				target="_blank"
				rel="noopener noreferrer"
				class="btn btn-lg bg-grashalm text-tanne-deep hover:bg-grashalm/85"
			>
				GRÜNE Braunschweig
			</a>
			<a
				href={resolve('/#events')}
				target="_self"
				class="btn btn-lg text-sand ring-1 ring-sand/50 ring-inset hover:bg-white/10"
			>
				Veranstaltungen
			</a>
		</div>
	</div>
</section>
