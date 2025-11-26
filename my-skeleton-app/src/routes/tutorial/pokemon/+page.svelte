<script lang="ts">
	import { onMount } from 'svelte'

	let pokeDex: any[] = []
	let loading = $state(true)

	onMount(async () => {
		// Use a safer random offset (max 800 to ensure we get valid Pokemon)
		const randomPokemonID = Math.floor(Math.random() * 800)
		const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${randomPokemonID}&limit=25`)
		const data = await res.json()
		pokeDex = data.results
		loading = false
	})
</script>

<main class="max-w-7xl mx-auto p-6">
	<h1 class="text-4xl font-bold mb-8 text-center">
		Pokédex 📚
	</h1>
	
	{#if loading}
		<div class="text-center py-20">
			<div class="text-6xl mb-4">⚡</div>
			<p class="text-xl text-surface-600">Loading Pokemon...</p>
		</div>
	{:else}
		<div class="flex flex-wrap justify-center gap-4">
			{#each pokeDex as pokemon}
				<a 
					href={`/tutorial/pokemon/${pokemon.name}`} 
					class="btn variant-ghost-primary capitalize hover:variant-filled-primary transition-all !text-primary-700 hover:!text-white"
				>
					{pokemon.name}
				</a>
			{/each}
		</div>
	{/if}
</main>