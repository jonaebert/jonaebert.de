<!--
  Badge, für welches Gremium ein Thema gilt: Rat der Stadt, Stadtbezirksrat 322 oder beide.
-->
<script lang="ts">
	export let zustaendigkeit: string;
</script>

{#if zustaendigkeit === 'beides'}
	<span
		class="flex justify-center px-fib-8 py-fib-5 text-fib-13 font-medium bg-tanne text-white rounded-full"
	>
		Rat & Stadtbezirksrat
	</span>
{:else if zustaendigkeit === 'rat'}
	<span
		class="flex justify-center px-fib-8 py-fib-5 text-fib-13 font-medium bg-klee text-white rounded-full"
	>
		Rat der Stadt
	</span>
{:else if zustaendigkeit === 'stadtbezirksrat'}
	<span
		class="flex justify-center px-fib-8 py-fib-5 text-fib-13 font-medium bg-grashalm text-tanne rounded-full"
	>
		Stadtbezirksrat 322
	</span>
{/if}
