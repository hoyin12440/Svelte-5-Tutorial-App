<script lang="ts">
	import { onMount } from 'svelte'

	let pokeDex = $state<any[]>([])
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

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50">
	<div class="max-w-7xl mx-auto p-6">
		<!-- Hero Section -->
		<div class="text-center mb-12 pt-8">
			<h1 class="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
				📚 Pokédex Explorer
			</h1>
			<p class="text-xl text-surface-700 max-w-3xl mx-auto">
				Discover and explore Pokemon with the PokeAPI. Each refresh loads a random set of 25 Pokemon!
			</p>
		</div>

		{#if loading}
			<!-- Loading State -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-16 text-center border border-surface-300/20 shadow-xl">
				<div class="text-8xl mb-6 animate-bounce">⚡</div>
				<p class="text-2xl font-semibold text-surface-900">Loading Pokemon...</p>
				<p class="text-surface-700 mt-2">Catching them all...</p>
			</div>
		{:else}
			<!-- Pokemon Grid -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
					{#each pokeDex as pokemon}
						<a 
							href={`/tutorial/pokemon/${pokemon.name}`} 
							class="bg-white/50 hover:bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-primary-300 group"
						>
							<p class="text-surface-900 font-semibold capitalize group-hover:text-primary-600 transition-colors text-lg">
								{pokemon.name}
							</p>
						</a>
					{/each}
				</div>
				
				<!-- Info Card -->
				<div class="mt-8 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-6 border-2 border-primary-300">
					<p class="text-surface-900 text-center">
						<span class="font-semibold">💡 Tip:</span> Refresh the page to load a different random set of Pokemon!
					</p>
				</div>
			</div>
		{/if}
	</div>
</div>