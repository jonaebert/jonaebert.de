<!--
  Gemeinsamer Abschluss der Braunschweig-2035-Seiten.
  Grund Tanne, Text Sand, ein Grashalm-Slogan; in beiden Farbmodi gleich, damit die Kontraste stimmen.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<section class="rounded-fib-21 bg-tanne px-fib-13 py-fib-55 text-sand sm:px-fib-21 lg:px-fib-34">
	<div class="text-center">
		<h2 class="mb-fib-21 text-fib-34 font-bold md:text-fib-55 text-grashalm">Mach's Grün</h2>
		<p class="mx-auto mb-fib-34 max-w-2xl text-fib-16 sm:text-fib-21 text-sand">
			Lassen Sie uns gemeinsam Braunschweig zukunftsfähig gestalten – sozial, klimagerecht und
			lebenswert für alle.
		</p>
		<div class="flex flex-wrap justify-center gap-fib-13">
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
